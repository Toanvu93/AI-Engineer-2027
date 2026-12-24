import { ROADMAP } from '../../data/roadmap';
import type { Progress } from '../../lib/progress';
import { phaseStyle } from '../../lib/ui';
import { WeekStrip } from '../WeekStrip';

interface WeekMapCardProps {
  progress: Progress;
  next: number;
  onOpenWeek: (week: number) => void;
}

/** Bản đồ 52 tuần kèm chú thích màu theo giai đoạn. */
export function WeekMapCard({ progress, next, onOpenWeek }: WeekMapCardProps) {
  return (
    <section className="card weeks">
      <h2>52 tuần</h2>
      <p className="sub">
        Mỗi ô là một tuần, màu theo giai đoạn ở chú thích bên dưới. Ô tô đặc là đã xong, ô có viền
        đậm là tuần tiếp theo. Chạm vào ô để mở tuần đó.
      </p>
      <WeekStrip progress={progress} next={next} onGoto={onOpenWeek} />
      <div className="legend">
        {ROADMAP.phases.map((p) => (
          <span key={p.id} style={phaseStyle(p.id)}>
            <i />
            {p.id}. {p.name}
          </span>
        ))}
      </div>
    </section>
  );
}
