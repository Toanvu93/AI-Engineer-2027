const ID = /^[A-Za-z0-9_-]{11}$/;
const LIST = /^[A-Za-z0-9_-]{10,60}$/;

/**
 * Đổi link YouTube thành "spec": `v:<id>` cho video, `l:<id>` cho playlist.
 * Trả về null nếu không phải link YouTube hợp lệ.
 */
export function parseYT(url: string): string | null {
  let u: URL;
  try {
    u = new URL(url.trim());
  } catch {
    return null;
  }
  const host = u.hostname.replace(/^www\.|^m\./, '');
  if (host === 'youtu.be') {
    const id = u.pathname.slice(1).split('/')[0] ?? '';
    return ID.test(id) ? `v:${id}` : null;
  }
  if (host !== 'youtube.com' && host !== 'youtube-nocookie.com') {
    return null;
  }
  const v = u.searchParams.get('v') ?? '';
  if (ID.test(v)) {
    return `v:${v}`;
  }
  const m = /^\/(?:embed|shorts|live)\/([A-Za-z0-9_-]{11})/.exec(u.pathname);
  if (m?.[1]) {
    return `v:${m[1]}`;
  }
  const list = u.searchParams.get('list') ?? '';
  if (LIST.test(list)) {
    return `l:${list}`;
  }
  return null;
}

/** Địa chỉ nhúng (iframe) cho một spec. `start` chỉ áp dụng cho video đơn. */
export function embedUrl(spec: string, autoplay = false, start = 0): string {
  const kind = spec.slice(0, 1);
  const id = encodeURIComponent(spec.slice(2));
  const ap = autoplay ? '&autoplay=1' : '';
  const st = start > 0 && kind === 'v' ? `&start=${String(Math.floor(start))}` : '';
  return kind === 'l'
    ? `https://www.youtube-nocookie.com/embed/videoseries?list=${id}&rel=0${ap}`
    : `https://www.youtube-nocookie.com/embed/${id}?rel=0${ap}${st}`;
}

/** Giây thành `m:ss` hoặc `h:mm:ss`. */
export function fmtTime(sec: number): string {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = Math.floor(sec % 60);
  const pad = (x: number): string => (x < 10 ? `0${String(x)}` : String(x));
  return h > 0 ? `${String(h)}:${pad(m)}:${pad(s)}` : `${String(m)}:${pad(s)}`;
}
