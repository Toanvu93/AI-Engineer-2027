// Chuyển từ data.js / weeks-p*.js. Chỉ đổi định dạng, không sửa nội dung.
import type { WeekVideo } from "../types";

export const VIDEO_CHAPTERS: Readonly<Record<number, WeekVideo>> = {
  "1": {
    spec: "v:nLRL_NcnK-4",
    title: "CS50P: khóa đầy đủ (freeCodeCamp)",
    chapters: [
      {
        t: "Giới thiệu",
        s: 0,
      },
      {
        t: "Lecture 0 · Hàm, biến",
        s: 288,
      },
    ],
  },
  "2": {
    spec: "v:nLRL_NcnK-4",
    title: "CS50P: khóa đầy đủ (freeCodeCamp)",
    chapters: [
      {
        t: "Lecture 1 · Điều kiện",
        s: 6624,
      },
      {
        t: "Lecture 2 · Vòng lặp",
        s: 9983,
      },
    ],
  },
  "3": {
    spec: "v:nLRL_NcnK-4",
    title: "CS50P: khóa đầy đủ (freeCodeCamp)",
    chapters: [
      {
        t: "Lecture 3 · Exception",
        s: 14830,
      },
      {
        t: "Lecture 4 · Thư viện",
        s: 17505,
      },
    ],
  },
  "4": {
    spec: "v:nLRL_NcnK-4",
    title: "CS50P: khóa đầy đủ (freeCodeCamp)",
    chapters: [
      {
        t: "Lecture 5 · Unit test",
        s: 22155,
      },
      {
        t: "Lecture 6 · File I/O",
        s: 25222,
      },
    ],
  },
  "6": {
    spec: "v:nLRL_NcnK-4",
    title: "CS50P: khóa đầy đủ (freeCodeCamp)",
    chapters: [
      {
        t: "Lecture 9 · Et Cetera (có type hints)",
        s: 48527,
      },
    ],
  },
};
