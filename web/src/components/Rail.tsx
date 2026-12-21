import { ROADMAP } from "../data/roadmap";
import { isDone, type Progress } from "../lib/progress";
import { phaseStyle } from "../lib/ui";
import type { Phase } from "../types";

interface RailProps {
  phase: Phase;
  progress: Progress;
  onGoto: (week: number) => void;
}

/** Mục lục các tuần của giai đoạn, nằm bên phải (chỉ hiện trên màn hình rộng). */
export function Rail({ phase, progress, onGoto }: RailProps) {
  const items = ROADMAP.weeks.filter((w) => w.w >= phase.weeks[0] && w.w <= phase.weeks[1]);
  return (
    <aside className="rail" aria-label="Mục lục các tuần">
      <div className="rail-t">Trong giai đoạn này</div>
      {items.map((w) => (
        <button
          key={w.w}
          type="button"
          className={`rail-i${isDone(progress, `w${String(w.w)}`) ? " done" : ""}`}
          style={phaseStyle(phase.id)}
          onClick={() => {
            onGoto(w.w);
          }}
        >
          <i />
          <span>
            {w.w}. {w.t}
          </span>
        </button>
      ))}
    </aside>
  );
}
