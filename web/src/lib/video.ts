import { RESOURCES } from '../data/resources';
import type { PhaseId } from '../types';
import { parseYT } from './youtube';

/** Video gợi ý của một giai đoạn: tài nguyên `video` đầu tiên là link YouTube hợp lệ. */
export function defaultVideo(phase: PhaseId): { spec: string; title: string } | null {
  for (const r of RESOURCES) {
    if (r.kind !== 'video' || !r.p.includes(phase)) {
      continue;
    }
    const spec = parseYT(r.u);
    if (spec) {
      return { spec, title: r.t };
    }
  }
  return null;
}
