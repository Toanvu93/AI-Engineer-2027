import type { ReactNode } from "react";
import { phaseStyle } from "../lib/ui";
import type { PhaseId, Week } from "../types";

interface WeekCardProps {
  week: Week;
  phase: PhaseId;
  done: boolean;
  open: boolean;
  flash?: boolean;
  /** Số bước thực hiện, hiện ở tiêu đề (bỏ qua nếu tuần chưa có chi tiết). */
  steps?: number;
  onToggleOpen: () => void;
  onToggleDone: (value: boolean) => void;
  children: ReactNode;
}

/** Thẻ tuần dạng accordion. Phần thân luôn có trong DOM, CSS ẩn/hiện bằng animation chiều cao. */
export function WeekCard({
  week,
  phase,
  done,
  open,
  flash = false,
  steps,
  onToggleOpen,
  onToggleDone,
  children,
}: WeekCardProps) {
  const n = week.w;
  const cls = ["wk-card", done && "done", open && "open", flash && "flash"]
    .filter(Boolean)
    .join(" ");
  return (
    <article className={cls} id={`w${String(n)}`} style={phaseStyle(phase)}>
      <div className="wk-head">
        <label className="chk">
          <input
            type="checkbox"
            checked={done}
            aria-label={`Đánh dấu xong tuần ${String(n)}`}
            onChange={(e) => {
              onToggleDone(e.target.checked);
            }}
          />
          <span className="box" />
        </label>
        <button
          type="button"
          className="wk-toggle"
          aria-expanded={open}
          aria-controls={`wb-${String(n)}`}
          onClick={onToggleOpen}
        >
          <span className="wk-num num">{n}</span>
          <span className="wk-main">
            <span className="wk-title">{week.t}</span>
            <span className="wk-sub">{week.d}</span>
          </span>
          <span className="wk-meta">
            {week.opt ? <span className="tag opt">Tùy chọn</span> : null}
            {steps ? <span className="meta-t">{steps} bước</span> : null}
          </span>
          <svg className="chev" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>
      </div>
      <div
        className="wk-panel"
        id={`wb-${String(n)}`}
        role="region"
        aria-label={`Chi tiết tuần ${String(n)}`}
      >
        <div className="wk-inner">{children}</div>
      </div>
    </article>
  );
}
