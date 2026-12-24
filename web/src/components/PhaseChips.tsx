import { ROADMAP } from '../data/roadmap';
import type { PhaseId } from '../types';
import { ChipGroup, type ChipOption } from './ui/ChipGroup';

interface PhaseChipsProps {
  value: PhaseId | 'x';
  onChange: (value: PhaseId | 'x') => void;
  /** Thêm chip "Chung" (nhóm kỹ năng xuyên suốt). */
  withCommon?: boolean;
}

const PHASE_OPTIONS: ChipOption<PhaseId | 'x'>[] = ROADMAP.phases.map((p) => ({
  value: p.id,
  label: `Giai đoạn ${String(p.id)}`,
}));
const OPTIONS_WITH_COMMON: ChipOption<PhaseId | 'x'>[] = [
  ...PHASE_OPTIONS,
  { value: 'x', label: 'Chung' },
];

export function PhaseChips({ value, onChange, withCommon = false }: PhaseChipsProps) {
  return (
    <ChipGroup
      label="Chọn giai đoạn"
      options={withCommon ? OPTIONS_WITH_COMMON : PHASE_OPTIONS}
      value={value}
      onChange={onChange}
    />
  );
}
