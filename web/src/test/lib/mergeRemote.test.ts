import { describe, expect, it } from 'vitest';
import { mergeRemote, toRemoteRow } from '../../lib/mergeRemote';
import { freshProgress, type Progress } from '../../lib/progress';

const local = (ts: number, ids: string[] = []): Progress => ({
  ...freshProgress('2027-01-04'),
  done: Object.fromEntries(ids.map((i) => [i, 1 as const])),
  ts,
});

describe('mergeRemote', () => {
  it('chưa có bản trên đám mây mà máy có dữ liệu: đẩy lên', () => {
    expect(mergeRemote(local(100, ['w1']), null)).toEqual({ action: 'push-local' });
  });
  it('chưa có bản trên đám mây và máy cũng rỗng: không làm gì', () => {
    expect(mergeRemote(local(0), null)).toEqual({ action: 'none' });
  });
  it('bản đám mây mới hơn: dùng bản đó, giải mã cả video', () => {
    const r = mergeRemote(local(100, ['w1']), {
      done: ['w1', 'w2', 'v3=v:nLRL_NcnK-4'],
      start_date: '2027-02-01',
      ts: 200,
    });
    expect(r).toEqual({
      action: 'adopt-remote',
      next: {
        done: { w1: 1, w2: 1 },
        vid: { '3': 'v:nLRL_NcnK-4' },
        start: '2027-02-01',
        ts: 200,
      },
    });
  });
  it('bản đám mây cũ hơn: không ghi đè dữ liệu mới trên máy (Trọng tâm 4)', () => {
    expect(
      mergeRemote(local(300, ['w1', 'w2']), { done: ['w1'], start_date: '', ts: 200 })
    ).toEqual({
      action: 'push-local',
    });
  });
  it('bằng nhau: không làm gì', () => {
    expect(mergeRemote(local(200), { done: [], start_date: '', ts: 200 })).toEqual({
      action: 'none',
    });
  });
  it('start_date rỗng trên đám mây thì giữ ngày bắt đầu của máy', () => {
    const r = mergeRemote(local(1), { done: [], start_date: '', ts: 9 });
    expect(r).toMatchObject({ action: 'adopt-remote', next: { start: '2027-01-04' } });
  });
});

describe('toRemoteRow', () => {
  it('chuẩn hóa dữ liệu lạ thay vì văng lỗi', () => {
    expect(toRemoteRow(null)).toBeNull();
    expect(toRemoteRow({ done: 'sai', start_date: 5, ts: 'x' })).toEqual({
      done: [],
      start_date: '',
      ts: 0,
    });
    expect(toRemoteRow({ done: ['w1', 2], start_date: '2027-01-04', ts: 7 })).toEqual({
      done: ['w1'],
      start_date: '2027-01-04',
      ts: 7,
    });
  });
});
