import { describe, expect, it } from 'vitest';
import { embedUrl, fmtTime, parseYT } from '../../lib/youtube';

describe('parseYT', () => {
  it('nhận link watch và link rút gọn', () => {
    expect(parseYT('https://www.youtube.com/watch?v=nLRL_NcnK-4')).toBe('v:nLRL_NcnK-4');
    expect(parseYT('https://youtu.be/nLRL_NcnK-4')).toBe('v:nLRL_NcnK-4');
    expect(parseYT('https://www.youtube.com/embed/nLRL_NcnK-4')).toBe('v:nLRL_NcnK-4');
  });
  it('nhận playlist', () => {
    expect(
      parseYT('https://www.youtube.com/playlist?list=PL3MmuxUbc_hJed7dXYoJw8DoCuVHhGEQb')
    ).toBe('l:PL3MmuxUbc_hJed7dXYoJw8DoCuVHhGEQb');
  });
  it('từ chối link không phải YouTube hoặc sai id', () => {
    expect(parseYT('https://example.com/watch?v=nLRL_NcnK-4')).toBeNull();
    expect(parseYT('khong phai link')).toBeNull();
    expect(parseYT('https://youtu.be/ngan')).toBeNull();
    expect(parseYT('')).toBeNull();
  });
});

describe('fmtTime', () => {
  it('định dạng m:ss và h:mm:ss', () => {
    expect(fmtTime(0)).toBe('0:00');
    expect(fmtTime(288)).toBe('4:48');
    expect(fmtTime(6624)).toBe('1:50:24');
  });
});

describe('embedUrl', () => {
  it('dùng youtube-nocookie, autoplay và start cho video', () => {
    const url = embedUrl('v:abc_DEF-123', true, 90);
    expect(url).toContain('youtube-nocookie.com/embed/abc_DEF-123');
    expect(url).toContain('autoplay=1');
    expect(url).toContain('start=90');
  });
  it('playlist dùng videoseries và bỏ qua start', () => {
    const url = embedUrl('l:PLabcdefghij', false, 90);
    expect(url).toContain('embed/videoseries?list=PLabcdefghij');
    expect(url).not.toContain('start=');
  });
});
