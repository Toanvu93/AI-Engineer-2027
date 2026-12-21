import { ROADMAP } from "../data/roadmap";
import type { PhaseId } from "../types";

interface PhaseChipsProps {
  value: PhaseId | "x";
  onChange: (value: PhaseId | "x") => void;
  /** Thêm chip "Chung" (nhóm kỹ năng xuyên suốt). */
  withCommon?: boolean;
}

export function PhaseChips({ value, onChange, withCommon = false }: PhaseChipsProps) {
  return (
    <div className="chips" role="group" aria-label="Chọn giai đoạn">
      {ROADMAP.phases.map((p) => (
        <button
          key={p.id}
          type="button"
          className="chip"
          aria-pressed={value === p.id}
          onClick={() => {
            onChange(p.id);
          }}
        >
          Giai đoạn {p.id}
        </button>
      ))}
      {withCommon ? (
        <button
          type="button"
          className="chip"
          aria-pressed={value === "x"}
          onClick={() => {
            onChange("x");
          }}
        >
          Chung
        </button>
      ) : null}
    </div>
  );
}
