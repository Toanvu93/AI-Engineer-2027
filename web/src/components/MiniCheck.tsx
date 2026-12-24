import { phaseStyle } from '../lib/ui';
import type { PhaseId } from '../types';
import { Checkbox } from './ui/Checkbox';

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
    <div className={`mini${done ? ' done' : ''}`} style={phaseStyle(phase)}>
      <Checkbox
        checked={done}
        label={`Đã nắm: ${title}`}
        onChange={(value) => {
          onToggle(id, value);
        }}
      />
      <div>
        <div className="row-t">{title}</div>
        <div className="row-q">
          <b>Tự kiểm tra:</b> {question}
        </div>
      </div>
    </div>
  );
}
