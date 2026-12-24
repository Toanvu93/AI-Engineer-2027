import { describe, expect, it } from 'vitest';
import { ROADMAP } from '../../data/roadmap';
import {
  phaseForWeek,
  phaseIdOfWeek,
  TOTAL_WEEKS,
  weekCount,
  weeksOfPhase,
} from '../../lib/roadmap';

describe('roadmap helpers', () => {
  it('TOTAL_WEEKS khớp số tuần trong dữ liệu', () => {
    expect(TOTAL_WEEKS).toBe(ROADMAP.weeks.length);
    expect(TOTAL_WEEKS).toBe(52);
  });

  it('phaseForWeek trả đúng giai đoạn ở hai đầu mỗi khoảng', () => {
    for (const p of ROADMAP.phases) {
      expect(phaseForWeek(p.weeks[0])?.id).toBe(p.id);
      expect(phaseForWeek(p.weeks[1])?.id).toBe(p.id);
    }
  });

  it('tuần ngoài lộ trình: phaseForWeek là undefined, phaseIdOfWeek về giai đoạn 1', () => {
    expect(phaseForWeek(0)).toBeUndefined();
    expect(phaseForWeek(TOTAL_WEEKS + 1)).toBeUndefined();
    expect(phaseIdOfWeek(0)).toBe(1);
    expect(phaseIdOfWeek(999)).toBe(1);
  });

  it('weeksOfPhase và weekCount nhất quán và phủ đủ 52 tuần không trùng', () => {
    const all = ROADMAP.phases.flatMap((p) => weeksOfPhase(p).map((w) => w.w));
    expect(all).toEqual(Array.from({ length: TOTAL_WEEKS }, (_, i) => i + 1));
    for (const p of ROADMAP.phases) {
      expect(weeksOfPhase(p)).toHaveLength(weekCount(p));
    }
  });
});
