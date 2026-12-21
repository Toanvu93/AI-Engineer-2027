import { phaseStyle } from "../lib/ui";
import type { PhaseId } from "../types";

interface MiniCheckProps {
  id: string;
  phase: PhaseId;
  title: string;
  question: string;
  done: boolean;
  onToggle: (id: string, value: boolean) => void;
}

/** Ô tick nhỏ cho một chủ đề kiến thức, nằm trong chi tiết tuần. */
export function MiniCheck({ id, phase, title, question, done, onToggle }: MiniCheckProps) {
  return (
    <div className={`mini${done ? " done" : ""}`} style={phaseStyle(phase)}>
      <label className="chk">
        <input
          type="checkbox"
          checked={done}
          aria-label={`Đã nắm: ${title}`}
          onChange={(e) => {
            onToggle(id, e.target.checked);
          }}
        />
        <span className="box" />
      </label>
      <div>
        <div className="row-t">{title}</div>
        <div className="row-q">
          <b>Tự kiểm tra:</b> {question}
        </div>
      </div>
    </div>
  );
}
