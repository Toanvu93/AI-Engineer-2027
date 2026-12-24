import type { Progress } from './progress';
import { decodeDone } from './syncCodec';

export interface RemoteRow {
  done: string[];
  start_date: string;
  ts: number;
}

export type MergeDecision =
  { action: 'adopt-remote'; next: Progress } | { action: 'push-local' } | { action: 'none' };

/**
 * Quyết định khi so bản trên máy với bản trên đám mây: bản có `ts` mới hơn thắng.
 * Không bao giờ ghi đè dữ liệu mới hơn bằng dữ liệu cũ hơn.
 */
export function mergeRemote(local: Progress, remote: RemoteRow | null): MergeDecision {
  if (!remote) {
    return local.ts > 0 ? { action: 'push-local' } : { action: 'none' };
  }
  if (remote.ts > local.ts) {
    const { done, vid } = decodeDone(remote.done);
    return {
      action: 'adopt-remote',
      next: { done, vid, start: remote.start_date || local.start, ts: remote.ts },
    };
  }
  return remote.ts < local.ts ? { action: 'push-local' } : { action: 'none' };
}

/** Chuyển dòng trả về từ Supabase (kiểu chưa biết) thành RemoteRow, hoặc null nếu không hợp lệ. */
export function toRemoteRow(data: unknown): RemoteRow | null {
  if (typeof data !== 'object' || data === null) {
    return null;
  }
  const r = data as Record<string, unknown>;
  return {
    done: Array.isArray(r.done) ? r.done.filter((x): x is string => typeof x === 'string') : [],
    start_date: typeof r.start_date === 'string' ? r.start_date : '',
    ts: typeof r.ts === 'number' ? r.ts : 0,
  };
}
