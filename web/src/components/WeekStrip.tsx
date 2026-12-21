import { ROADMAP } from "../data/roadmap";
import { isDone, type Progress } from "../lib/progress";
import { phaseStyle } from "../lib/ui";
import type { PhaseId } from "../types";

interface WeekStripProps {
  progress: Progress;
  /** Tuần tiếp theo (0 nếu đã xong hết). */
  next: number;
  onGoto: (week: number) => void;
}

function phaseOfWeek(w: number): PhaseId {
  return ROADMAP.phases.find((p) => w >= p.weeks[0] && w <= p.weeks[1])?.id ?? 1;
}

/** Dải 52 ô, mỗi ô một tuần, màu theo giai đoạn. Ô đặc là đã xong. */
export function WeekStrip({ progress, next, onGoto }: WeekStripProps) {
  return (
    <div className="strip">
      {ROADMAP.weeks.map((wk) => {
        const on = isDone(progress, `w${String(wk.w)}`);
        return (
          <button
            key={wk.w}
            type="button"
            className={`cell${on ? " on" : ""}${wk.w === next ? " next" : ""}`}
            style={phaseStyle(phaseOfWeek(wk.w))}
            aria-label={`Tuần ${String(wk.w)}, ${wk.t}, ${on ? "đã xong" : "chưa xong"}`}
            title={`Tuần ${String(wk.w)}`}
            onClick={() => {
              onGoto(wk.w);
            }}
          />
        );
      })}
    </div>
  );
}
