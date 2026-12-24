import { describe, expect, it } from 'vitest';
import { toggleInSet } from '../../lib/sets';

describe('toggleInSet', () => {
  it('thêm phần tử chưa có và bỏ phần tử đã có', () => {
    expect([...toggleInSet(new Set([1, 2]), 3)]).toEqual([1, 2, 3]);
    expect([...toggleInSet(new Set([1, 2]), 2)]).toEqual([1]);
  });

  it('không sửa tập gốc', () => {
    const goc = new Set([1]);
    const moi = toggleInSet(goc, 2);
    expect([...goc]).toEqual([1]);
    expect(moi).not.toBe(goc);
  });
});
