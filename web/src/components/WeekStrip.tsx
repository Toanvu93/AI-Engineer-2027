import { ROADMAP } from '../data/roadmap';
import { isDone, weekId, type Progress } from '../lib/progress';
import { phaseIdOfWeek } from '../lib/roadmap';
import { phaseStyle } from '../lib/ui';

interface WeekStripProps {
  progress: Progress;
  /** Tuần tiếp theo (0 nếu đã xong hết). */
  next: number;
  onGoto: (week: number) => void;
}

/** Dải 52 ô, mỗi ô một tuần, màu theo giai đoạn. Ô đặc là đã xong. */
export function WeekStrip({ progress, next, onGoto }: WeekStripProps) {
  return (
    <div className="strip">
      {ROADMAP.weeks.map((wk) => {
        const on = isDone(progress, weekId(wk.w));
        return (
          <button
            key={wk.w}
            type="button"
            className={`cell${on ? ' on' : ''}${wk.w === next ? ' next' : ''}`}
            style={phaseStyle(phaseIdOfWeek(wk.w))}
            aria-label={`Tuần ${String(wk.w)}, ${wk.t}, ${on ? 'đã xong' : 'chưa xong'}`}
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
