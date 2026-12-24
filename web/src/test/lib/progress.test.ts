import { describe, expect, it } from 'vitest';
import {
  countWeeks,
  freshProgress,
  loadProgress,
  nextWeek,
  scheduleInfo,
  type Progress,
} from '../../lib/progress';

const START = '2027-01-04';
const make = (ids: string[]): Progress => ({
  ...freshProgress(START),
  done: Object.fromEntries(ids.map((i) => [i, 1 as const])),
});

describe('loadProgress', () => {
  it('không có dữ liệu thì trả về trạng thái mới', () => {
    expect(loadProgress(null, START)).toEqual(freshProgress(START));
  });
  it('đọc được dữ liệu bản cũ thiếu vid', () => {
    const p = loadProgress('{"done":{"w1":1},"start":"2027-02-01","ts":5}', START);
    expect(p).toEqual({ done: { w1: 1 }, start: '2027-02-01', ts: 5, vid: {} });
  });
  it('JSON hỏng hoặc sai dạng thì rơi về trạng thái mới', () => {
    expect(loadProgress('{hong', START)).toEqual(freshProgress(START));
    expect(loadProgress('{"khac":1}', START)).toEqual(freshProgress(START));
    expect(loadProgress('{"done":[1,2]}', START)).toEqual(freshProgress(START));
    expect(loadProgress('123', START)).toEqual(freshProgress(START));
  });
  it('bỏ qua video có spec sai', () => {
    const p = loadProgress('{"done":{},"vid":{"3":"v:nLRL_NcnK-4","4":"rac"}}', START);
    expect(p.vid).toEqual({ '3': 'v:nLRL_NcnK-4' });
  });
});

describe('nextWeek / countWeeks', () => {
  it('tìm tuần chưa xong đầu tiên', () => {
    expect(nextWeek(make([]), 52)).toBe(1);
    expect(nextWeek(make(['w1', 'w2']), 52)).toBe(3);
  });
  it('trả về 0 khi xong hết', () => {
    const all = Array.from({ length: 52 }, (_, i) => `w${String(i + 1)}`);
    expect(nextWeek(make(all), 52)).toBe(0);
  });
  it('mã lạ trong done bị bỏ qua', () => {
    expect(nextWeek(make(['zzz']), 52)).toBe(1);
    expect(countWeeks(make(['zzz', 'w2']), [1, 12])).toBe(1);
  });
});

describe('scheduleInfo', () => {
  it('trước ngày bắt đầu', () => {
    const r = scheduleInfo(make([]), new Date(2027, 0, 1), 52, 1);
    expect(r).toMatchObject({ kind: 'pre', days: 3 });
  });
  it('đúng lịch, chậm và trước lịch', () => {
    const day = new Date(2027, 0, 4 + 7 * 2);
    expect(scheduleInfo(make([]), day, 52, 3)).toEqual({ kind: 'on', cur: 3, diff: 0 });
    expect(scheduleInfo(make([]), day, 52, 1)).toEqual({ kind: 'on', cur: 3, diff: 2 });
    expect(scheduleInfo(make([]), day, 52, 5)).toEqual({ kind: 'on', cur: 3, diff: -2 });
  });
  it('ngày bắt đầu không hợp lệ thì trả null', () => {
    expect(scheduleInfo({ ...make([]), start: 'abc' }, new Date(), 52, 1)).toBeNull();
  });
});
