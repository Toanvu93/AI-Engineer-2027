import type { Progress } from "./progress";

const VIDEO_ENTRY = /^v(\d+)=(.*)$/;
const SPEC = /^[vl]:[A-Za-z0-9_-]+$/;

/**
 * Cột `done` trên Supabase là mảng chuỗi. Video riêng được gộp vào đó dạng
 * `v<tuần>=<spec>` để không phải đổi schema.
 */
export function encodeDone(p: Pick<Progress, "done" | "vid">): string[] {
  return [
    ...Object.keys(p.done),
    ...Object.entries(p.vid).map(([week, spec]) => `v${week}=${spec}`),
  ];
}

export function decodeDone(list: readonly string[]): Pick<Progress, "done" | "vid"> {
  const done: Record<string, 1> = {};
  const vid: Record<string, string> = {};
  for (const item of list) {
    const m = VIDEO_ENTRY.exec(item);
    if (!m) {
      done[item] = 1;
    } else if (m[1] && m[2] && SPEC.test(m[2])) {
      vid[m[1]] = m[2];
    }
  }
  return { done, vid };
}
