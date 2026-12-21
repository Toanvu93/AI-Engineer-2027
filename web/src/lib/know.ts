import { KNOW } from "../data/know";
import { isDone, type Progress } from "./progress";

export interface KnowCounts {
  done: number;
  total: number;
  skillsDone: number;
  skillsTotal: number;
}

/** Đếm chủ đề (mã `k<nhóm>-<i>`) và kỹ năng (mã `s<nhóm>-<i>`) đã tick trên toàn bộ các nhóm. */
export function countKnow(p: Progress): KnowCounts {
  const c: KnowCounts = { done: 0, total: 0, skillsDone: 0, skillsTotal: 0 };
  for (const [group, g] of Object.entries(KNOW)) {
    g.topics.forEach((_, i) => {
      c.total++;
      if (isDone(p, `k${group}-${String(i)}`)) c.done++;
    });
    g.skills.forEach((_, i) => {
      c.skillsTotal++;
      if (isDone(p, `s${group}-${String(i)}`)) c.skillsDone++;
    });
  }
  return c;
}
