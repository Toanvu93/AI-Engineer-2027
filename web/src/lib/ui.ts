import type { CSSProperties } from 'react';
import type { PhaseId } from '../types';

/** Đặt biến CSS `--ph` (màu giai đoạn) cho một phần tử. */
export function phaseStyle(phase: PhaseId): CSSProperties {
  return { '--ph': `var(--p${String(phase)})` } as CSSProperties;
}

export type ButtonVariant = 'primary' | 'ghost' | 'warn';
export type ButtonSize = 'md' | 'sm';

/** Chuỗi class của nút (`btn`, `btn ghost sm`...). Dùng cho cả thẻ `<a>` trông như nút. */
export function buttonClass(variant: ButtonVariant = 'primary', size: ButtonSize = 'md'): string {
  return ['btn', variant !== 'primary' && variant, size === 'sm' && 'sm'].filter(Boolean).join(' ');
}
