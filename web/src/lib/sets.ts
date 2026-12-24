/** Trả về bản sao của `set` với `value` được bật nếu đang tắt, hoặc tắt nếu đang bật. */
export function toggleInSet<T>(set: ReadonlySet<T>, value: T): Set<T> {
  const next = new Set(set);
  if (next.has(value)) {
    next.delete(value);
  } else {
    next.add(value);
  }
  return next;
}
