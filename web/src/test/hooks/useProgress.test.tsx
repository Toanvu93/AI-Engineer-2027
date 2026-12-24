import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { STORAGE_KEY } from '../../lib/progress';
import { useProgress } from '../../hooks/useProgress';

const START = '2027-01-04';

describe('useProgress', () => {
  it('setDone tick và bỏ tick, đặt ts', () => {
    const { result } = renderHook(() => useProgress(START));
    act(() => {
      result.current.setDone('w1', true);
    });
    expect(result.current.progress.done.w1).toBe(1);
    expect(result.current.progress.ts).toBeGreaterThan(0);
    act(() => {
      result.current.setDone('w1', false);
    });
    expect('w1' in result.current.progress.done).toBe(false);
  });

  it('ghi vào localStorage đúng key', () => {
    const { result } = renderHook(() => useProgress(START));
    act(() => {
      result.current.setDone('w1', true);
    });
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}') as {
      done: Record<string, number>;
    };
    expect(saved.done.w1).toBe(1);
  });

  it('đọc lại tiến độ bản cũ đã lưu sẵn', () => {
    localStorage.setItem(STORAGE_KEY, '{"done":{"w1":1,"w2":1},"start":"2027-02-01","ts":9}');
    const { result } = renderHook(() => useProgress(START));
    expect(Object.keys(result.current.progress.done)).toEqual(['w1', 'w2']);
    expect(result.current.progress.start).toBe('2027-02-01');
  });

  it('setVideo lưu rồi xóa video của tuần', () => {
    const { result } = renderHook(() => useProgress(START));
    act(() => {
      result.current.setVideo(3, 'v:nLRL_NcnK-4');
    });
    expect(result.current.progress.vid['3']).toBe('v:nLRL_NcnK-4');
    act(() => {
      result.current.setVideo(3, null);
    });
    expect('3' in result.current.progress.vid).toBe(false);
  });

  it('reset trả về trạng thái mới nhưng ts mới (để không bị bản đám mây cũ ghi đè)', () => {
    const { result } = renderHook(() => useProgress(START));
    act(() => {
      result.current.setDone('w1', true);
    });
    act(() => {
      result.current.reset();
    });
    expect(result.current.progress.done).toEqual({});
    expect(result.current.progress.ts).toBeGreaterThan(0);
  });
});
