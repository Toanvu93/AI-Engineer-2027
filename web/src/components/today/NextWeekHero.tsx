import { WEEK_DETAILS } from '@/data/weekDetails';
import { TOTAL_WEEKS } from '@/lib/roadmap';
import type { ScheduleInfo } from '@/lib/progress';
import { phaseStyle } from '@/lib/ui';
import type { Phase, Week } from '@/types';
import { Ring } from '@/components/Ring';
import { StepList } from '@/components/StepList';
import { Button } from '@/components/ui/Button';
import { ScheduleStatus } from './ScheduleStatus';

const PREVIEW_STEPS = 4;

interface NextWeekHeroProps {
  week: Week;
  phase: Phase;
  percent: number;
  info: ScheduleInfo | null;
  onDone: () => void;
  onOpenWeek: () => void;
}

/** Thẻ lớn đầu trang Hôm nay: tuần tiếp theo, vài bước đầu, trạng thái lịch và nút hành động. */
export function NextWeekHero({
  week,
  phase,
  percent,
  info,
  onDone,
  onOpenWeek,
}: NextWeekHeroProps) {
  const detail = WEEK_DETAILS[week.w];
  const hidden = detail ? detail.steps.length - PREVIEW_STEPS : 0;

  return (
    <section className="card hero" style={phaseStyle(phase.id)}>
      <Ring percent={percent} />
      <div className="eyebrow">Tuần tiếp theo</div>
      <div className="big num">
        Tuần {week.w}
        <span>/ {TOTAL_WEEKS}</span>
      </div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <span className="tag">
          <i />
          Giai đoạn {phase.id} · {phase.name}
        </span>
        {week.opt ? <span className="tag opt">Tùy chọn</span> : null}
        <span className="tag opt">khoảng 2 giờ</span>
      </div>
      <h2>{week.t}</h2>
      <p>{week.d}</p>
      {detail ? (
        <div className="d-sec now">
          <h3>Việc cần làm tuần này</h3>
          <StepList steps={detail.steps.slice(0, PREVIEW_STEPS)} />
          {hidden > 0 ? <p className="sub">và {hidden} bước nữa trong phần hướng dẫn.</p> : null}
        </div>
      ) : null}
      {info ? (
        <div className="status">
          <span>
            <ScheduleStatus info={info} />
          </span>
        </div>
      ) : null}
      <div className="row-actions" style={{ marginTop: 4 }}>
        <Button onClick={onDone}>Đánh dấu xong tuần này</Button>
        {detail ? (
          <Button variant="ghost" onClick={onOpenWeek}>
            Xem hướng dẫn
          </Button>
        ) : null}
      </div>
    </section>
  );
}

/** Thẻ hiện khi đã xong cả lộ trình. */
export function CompletedHero() {
  return (
    <section className="card hero" style={phaseStyle(5)}>
      <div className="eyebrow">Hoàn thành</div>
      <div className="big num">
        {TOTAL_WEEKS}
        <span>/ {TOTAL_WEEKS} tuần</span>
      </div>
      <h2>Bạn đã đi hết lộ trình</h2>
      <p>Việc tiếp theo: hoàn thiện portfolio và luyện các câu hỏi system design về AI và data.</p>
    </section>
  );
}
