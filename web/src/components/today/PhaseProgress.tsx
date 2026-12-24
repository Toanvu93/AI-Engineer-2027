import { ROADMAP } from '../../data/roadmap';
import { countWeeks, type Progress } from '../../lib/progress';
import { phaseStyle } from '../../lib/ui';
import { ProgressBar } from '../ui/ProgressBar';

/** Tiến độ từng giai đoạn dưới dạng thanh ngang. */
export function PhaseProgress({ progress }: { progress: Progress }) {
  return (
    <section className="card phases">
      <h2>Tiến độ theo giai đoạn</h2>
      <div className="bars">
        {ROADMAP.phases.map((p) => {
          const done = countWeeks(progress, p.weeks);
          const total = p.weeks[1] - p.weeks[0] + 1;
          return (
            <div key={p.id} style={phaseStyle(p.id)}>
              <div className="bar-head">
                <span>
                  {p.id}. {p.name}
                </span>
                <span className="num">
                  {done}/{total} tuần
                </span>
              </div>
              <ProgressBar label={`Giai đoạn ${String(p.id)}`} value={done} max={total} />
            </div>
          );
        })}
      </div>
    </section>
  );
}
