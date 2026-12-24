import { describe, expect, it } from 'vitest';
import { decodeDone, encodeDone } from '../../lib/syncCodec';

describe('syncCodec', () => {
  it('giải mã tick và video', () => {
    expect(decodeDone(['w1', 'k1-0', 'v3=v:nLRL_NcnK-4'])).toEqual({
      done: { w1: 1, 'k1-0': 1 },
      vid: { '3': 'v:nLRL_NcnK-4' },
    });
  });
  it('mã hóa rồi giải mã cho lại đúng dữ liệu (round-trip)', () => {
    const p = { done: { w1: 1 as const, 's2-1': 1 as const }, vid: { '6': 'l:PLabcdefghij' } };
    expect(decodeDone(encodeDone(p))).toEqual(p);
  });
  it('bỏ qua mục video sai spec, không văng lỗi', () => {
    expect(decodeDone(['v3=khong-hop-le', 'w2'])).toEqual({ done: { w2: 1 }, vid: {} });
  });
});
