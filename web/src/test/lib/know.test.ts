import { describe, expect, it } from 'vitest';
import { KNOW } from '../../data/know';
import { resolveKnowRefs } from '../../lib/know';
import { weekId } from '../../lib/progress';

describe('resolveKnowRefs', () => {
  it('đổi mã k<giai đoạn>-<chỉ số> thành đúng chủ đề', () => {
    const [ref] = resolveKnowRefs(['k1-0']);
    expect(ref?.id).toBe('k1-0');
    expect(ref?.topic).toBe(KNOW[1].topics[0]);
  });

  it('giữ nguyên thứ tự và bỏ qua mã sai dạng hoặc không tồn tại', () => {
    const ids = ['k2-1', 'x9-0', 'k1-9999', 'k1-0', 'k6-0', ''];
    expect(resolveKnowRefs(ids).map((r) => r.id)).toEqual(['k2-1', 'k1-0']);
  });

  it('danh sách rỗng cho kết quả rỗng', () => {
    expect(resolveKnowRefs([])).toEqual([]);
  });
});

describe('weekId', () => {
  it('ghép mã tuần theo quy ước w<số>', () => {
    expect(weekId(1)).toBe('w1');
    expect(weekId(52)).toBe('w52');
  });
});
