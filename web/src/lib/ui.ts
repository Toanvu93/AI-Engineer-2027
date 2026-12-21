import type { CSSProperties } from "react";
import type { PhaseId } from "../types";

/** Đặt biến CSS `--ph` (màu giai đoạn) cho một phần tử. */
export function phaseStyle(phase: PhaseId): CSSProperties {
  return { "--ph": `var(--p${String(phase)})` } as CSSProperties;
}
