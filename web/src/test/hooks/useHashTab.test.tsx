import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { useHashTab } from '../../hooks/useHashTab';

describe('useHashTab', () => {
  it('đọc tab từ hash', () => {
    window.location.hash = '#roadmap';
    const { result } = renderHook(() => useHashTab());
    expect(result.current[0]).toBe('roadmap');
  });
  it('hash lạ hoặc rỗng thì về today', () => {
    window.location.hash = '#khong-co';
    expect(renderHook(() => useHashTab()).result.current[0]).toBe('today');
  });
  it('setTab đổi tab và ghi vào hash', () => {
    const { result } = renderHook(() => useHashTab());
    act(() => {
      result.current[1]('knowledge');
    });
    expect(result.current[0]).toBe('knowledge');
    expect(window.location.hash).toBe('#knowledge');
  });
});
