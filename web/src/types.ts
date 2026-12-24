/** Mã giai đoạn. Là union nên `phase: 7` bị báo lỗi ngay khi gõ. */
export type PhaseId = 1 | 2 | 3 | 4 | 5;

export interface Phase {
  id: PhaseId;
  name: string;
  sub: string;
  /** [tuần đầu, tuần cuối] của giai đoạn, tính cả hai đầu. */
  weeks: readonly [number, number];
  project: string;
  criteria: readonly string[];
}

export interface Week {
  /** Số tuần, từ 1 đến 52. */
  w: number;
  t: string;
  d: string;
  /** Tuần tùy chọn: có thể bỏ qua nếu bị chậm lịch. */
  opt?: boolean;
}

export interface Roadmap {
  /** Ngày bắt đầu mặc định của tuần 1, dạng YYYY-MM-DD. */
  start: string;
  phases: readonly Phase[];
  weeks: readonly Week[];
}

export interface KnowTopic {
  /** Tên chủ đề. */
  n: string;
  /** Các khái niệm cần nắm. */
  c: string;
  /** Câu tự kiểm tra. */
  q: string;
}

export interface KnowGroup {
  topics: readonly KnowTopic[];
  skills: readonly string[];
}

/** Khóa là giai đoạn, hoặc "x" cho nhóm kỹ năng xuyên suốt mọi giai đoạn. */
export type Know = Record<PhaseId | 'x', KnowGroup>;

export type ResourceKind = 'repo' | 'course' | 'video' | 'doc' | 'book';

export interface Resource {
  kind: ResourceKind;
  t: string;
  /** Đường dẫn. Chuỗi rỗng nghĩa là chỉ hiện tên để tự tìm. */
  u: string;
  n: string;
  /** Các giai đoạn dùng tài nguyên này. */
  p: readonly PhaseId[];
}

/** Khối lệnh hoặc đoạn code kèm nút chép. */
export interface StepCmd {
  /** Nhãn ngắn, ví dụ "macOS / Linux" hoặc "main.py". */
  label?: string;
  /** Nội dung chép nguyên văn; nhiều dòng thì cách nhau bằng `\n`. */
  code: string;
}

export interface StepLink {
  t: string;
  /** Phải là URL https đầy đủ. */
  u: string;
}

/** Bước đầy đủ: lời hướng dẫn, lệnh, link tài liệu và lưu ý. */
export interface StepDetail {
  text: string;
  cmds?: readonly StepCmd[];
  links?: readonly StepLink[];
  /** Lưu ý hoặc cách xử lý lỗi thường gặp. */
  note?: string;
}

/** Chuỗi thuần là bước ngắn, không kèm lệnh hay link. */
export type Step = string | StepDetail;

export interface WeekDetail {
  goal: string;
  learn: readonly { t: string; b: string }[];
  /** Mã chủ đề trong KNOW, dạng `k<giai đoạn>-<chỉ số>`. */
  refs: readonly string[];
  steps: readonly Step[];
  out: string;
}

export interface VideoChapter {
  t: string;
  /** Mốc bắt đầu, tính bằng giây. */
  s: number;
}

export interface WeekVideo {
  /** `v:<id video>` hoặc `l:<id playlist>`. */
  spec: string;
  title: string;
  chapters: readonly VideoChapter[];
}
