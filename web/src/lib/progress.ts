export interface Progress {
  /** Các mã đã tick: `w<tuần>`, `k<gđ>-<i>`, `s<gđ>-<i>`, `c<gđ>-<i>`. */
  done: Record<string, 1>;
  /** Ngày bắt đầu tuần 1, YYYY-MM-DD. */
  start: string;
  /** Mốc sửa cuối (ms). Dùng để chọn bản mới hơn khi đồng bộ. */
  ts: number;
  /** Video riêng theo tuần: số tuần thành spec. */
  vid: Record<string, string>;
}

export const STORAGE_KEY = 'lotrinh-ai-data-v1';
const SPEC = /^[vl]:[A-Za-z0-9_-]+$/;

export function freshProgress(start: string): Progress {
  return { done: {}, start, ts: 0, vid: {} };
}

const isRecord = (x: unknown): x is Record<string, unknown> =>
  typeof x === 'object' && x !== null && !Array.isArray(x);

/** Đọc từ chuỗi JSON trong localStorage. Hỏng hoặc sai dạng thì trả về trạng thái mới. */
export function loadProgress(raw: string | null, start: string): Progress {
  if (!raw) {
    return freshProgress(start);
  }
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return freshProgress(start);
  }
  if (!isRecord(data) || !isRecord(data.done)) {
    return freshProgress(start);
  }
  const done: Record<string, 1> = {};
  for (const [k, v] of Object.entries(data.done)) {
    if (v) {
      done[k] = 1;
    }
  }
  const vid: Record<string, string> = {};
  if (isRecord(data.vid)) {
    for (const [k, v] of Object.entries(data.vid)) {
      if (typeof v === 'string' && SPEC.test(v)) {
        vid[k] = v;
      }
    }
  }
  return {
    done,
    vid,
    start: typeof data.start === 'string' && data.start ? data.start : start,
    ts: typeof data.ts === 'number' ? data.ts : 0,
  };
}

/** Mã của tuần `n` trong `Progress.done` (cũng là id của thẻ tuần trên trang). */
export const weekId = (n: number): string => `w${String(n)}`;

export const isDone = (p: Progress, id: string): boolean => id in p.done;

/** Tuần chưa xong đầu tiên; 0 nếu đã xong hết. Mã lạ trong `done` bị bỏ qua. */
export function nextWeek(p: Progress, total: number): number {
  for (let n = 1; n <= total; n++) {
    if (!isDone(p, weekId(n))) {
      return n;
    }
  }
  return 0;
}

export function countWeeks(p: Progress, range: readonly [number, number]): number {
  let c = 0;
  for (let n = range[0]; n <= range[1]; n++) {
    if (isDone(p, weekId(n))) {
      c++;
    }
  }
  return c;
}

export function parseDate(s: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
  if (!m) {
    return null;
  }
  return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
}

export type ScheduleInfo =
  { kind: 'pre'; days: number; start: Date } | { kind: 'on'; cur: number; diff: number };

/** So tiến độ với lịch 52 tuần. `diff > 0` là chậm, `< 0` là trước lịch. */
export function scheduleInfo(
  p: Progress,
  now: Date,
  total: number,
  next: number
): ScheduleInfo | null {
  const start = parseDate(p.start);
  if (!start) {
    return null;
  }
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const days = Math.round((today.getTime() - start.getTime()) / 86400000);
  if (days < 0) {
    return { kind: 'pre', days: -days, start };
  }
  const cur = Math.min(total, Math.floor(days / 7) + 1);
  return { kind: 'on', cur, diff: next ? cur - next : 0 };
}
