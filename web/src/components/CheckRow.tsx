import type { ReactNode } from 'react';
import { phaseStyle } from '../lib/ui';
import type { PhaseId } from '../types';
import { Checkbox } from './ui/Checkbox';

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
    <div className={`row${done ? ' done' : ''}`} id={id} style={phaseStyle(phase)}>
      <Checkbox
        checked={done}
        label="Đánh dấu xong"
        onChange={(value) => {
          onToggle(id, value);
        }}
      />
      <div className="row-body">{children}</div>
    </div>
  );
}
