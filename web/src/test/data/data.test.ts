import { describe, expect, it } from 'vitest';
import { KNOW } from '../../data/know';
import { ROADMAP } from '../../data/roadmap';
import { VIDEO_CHAPTERS } from '../../data/videoChapters';
import { WEEK_DETAILS } from '../../data/weekDetails';

const SPEC = /^[vl]:[A-Za-z0-9_-]+$/;
const REF = /^k([1-5])-(\d+)$/;

describe('ROADMAP', () => {
  it('có đúng 52 tuần, đánh số liên tục từ 1', () => {
    expect(ROADMAP.weeks).toHaveLength(52);
    ROADMAP.weeks.forEach((wk, i) => {
      expect(wk.w).toBe(i + 1);
    });
  });

  it('các giai đoạn phủ liền mạch tuần 1 đến 52, không hở, không chồng', () => {
    let expectedStart = 1;
    for (const p of ROADMAP.phases) {
      expect(p.weeks[0]).toBe(expectedStart);
      expect(p.weeks[1]).toBeGreaterThanOrEqual(p.weeks[0]);
      expectedStart = p.weeks[1] + 1;
    }
    expect(expectedStart).toBe(53);
  });
});

describe('WEEK_DETAILS', () => {
  it('mọi tuần 1 đến 52 đều có chi tiết đầy đủ', () => {
    for (let n = 1; n <= 52; n++) {
      const d = WEEK_DETAILS[n];
      expect(d, `thiếu chi tiết tuần ${String(n)}`).toBeDefined();
      expect(d?.goal.length).toBeGreaterThan(0);
      expect(d?.learn.length).toBeGreaterThan(0);
      expect(d?.steps.length).toBeGreaterThan(0);
      expect(d?.out.length).toBeGreaterThan(0);
    }
  });

  it('bước dạng đầy đủ có link https hợp lệ, lệnh không rỗng và không trùng văn bản', () => {
    for (const [week, d] of Object.entries(WEEK_DETAILS)) {
      const texts = d.steps.map((s) => (typeof s === 'string' ? s : s.text));
      expect(new Set(texts).size, `tuần ${week}: có hai bước trùng văn bản`).toBe(texts.length);
      for (const s of d.steps) {
        if (typeof s === 'string') {
          continue;
        }
        for (const l of s.links ?? []) {
          expect(l.u, `tuần ${week}: link "${l.t}"`).toMatch(/^https:\/\/\S+$/);
          expect(l.t.length).toBeGreaterThan(0);
        }
        for (const c of s.cmds ?? []) {
          expect(c.code.trim().length, `tuần ${week}: lệnh rỗng`).toBeGreaterThan(0);
        }
      }
    }
  });

  it('mọi tham chiếu chủ đề (refs) trỏ tới chủ đề có thật trong KNOW', () => {
    for (const [week, d] of Object.entries(WEEK_DETAILS)) {
      for (const ref of d.refs) {
        const m = REF.exec(ref);
        expect(m, `tuần ${week}: mã ${ref} sai dạng`).not.toBeNull();
        const phase = Number(m?.[1]) as 1 | 2 | 3 | 4 | 5;
        const index = Number(m?.[2]);
        expect(KNOW[phase].topics[index], `tuần ${week}: ${ref} không tồn tại`).toBeDefined();
      }
    }
  });
});

describe('VIDEO_CHAPTERS', () => {
  it('spec hợp lệ và mốc thời gian tăng dần', () => {
    for (const [week, v] of Object.entries(VIDEO_CHAPTERS)) {
      expect(v.spec, `tuần ${week}`).toMatch(SPEC);
      v.chapters.forEach((c, i) => {
        const prev = v.chapters[i - 1];
        if (prev) {
          expect(c.s, `tuần ${week}`).toBeGreaterThan(prev.s);
        }
      });
    }
  });
});
