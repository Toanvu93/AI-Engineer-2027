import { ROADMAP } from '../data/roadmap';
import type { Phase, PhaseId, Week } from '../types';

/** Tổng số tuần của lộ trình. */
export const TOTAL_WEEKS = ROADMAP.weeks.length;

/** Giai đoạn chứa tuần `w`, hoặc `undefined` nếu `w` nằm ngoài lộ trình. */
export function phaseForWeek(w: number): Phase | undefined {
  return ROADMAP.phases.find((p) => w >= p.weeks[0] && w <= p.weeks[1]);
}

/** Mã giai đoạn của tuần `w`; tuần ngoài lộ trình thì coi như giai đoạn 1. */
export function phaseIdOfWeek(w: number): PhaseId {
  return phaseForWeek(w)?.id ?? 1;
}

/** Các tuần thuộc một giai đoạn, theo thứ tự. */
export function weeksOfPhase(phase: Phase): Week[] {
  return ROADMAP.weeks.filter((w) => w.w >= phase.weeks[0] && w.w <= phase.weeks[1]);
}

/** Số tuần của một giai đoạn (tính cả hai đầu). */
export function weekCount(phase: Phase): number {
  return phase.weeks[1] - phase.weeks[0] + 1;
}
