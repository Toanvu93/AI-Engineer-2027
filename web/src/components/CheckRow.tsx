import type { ReactNode } from "react";
import { phaseStyle } from "../lib/ui";
import type { PhaseId } from "../types";

interface CheckRowProps {
  id: string;
  phase: PhaseId;
  done: boolean;
  onToggle: (id: string, value: boolean) => void;
  children: ReactNode;
}

/** Một hàng có ô tick (dùng cho tiêu chí giai đoạn, chủ đề kiến thức, kỹ năng). */
export function CheckRow({ id, phase, done, onToggle, children }: CheckRowProps) {
  return (
    <div className={`row${done ? " done" : ""}`} id={id} style={phaseStyle(phase)}>
      <label className="chk">
        <input
          type="checkbox"
          checked={done}
          aria-label="Đánh dấu xong"
          onChange={(e) => {
            onToggle(id, e.target.checked);
          }}
        />
        <span className="box" />
      </label>
      <div className="row-body">{children}</div>
    </div>
  );
}
