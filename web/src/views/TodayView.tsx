import { CompletedHero, NextWeekHero } from '../components/today/NextWeekHero';
import { PhaseProgress } from '../components/today/PhaseProgress';
import { ScheduleSettings } from '../components/today/ScheduleSettings';
import { StatsRow } from '../components/today/StatsRow';
import { WeekMapCard } from '../components/today/WeekMapCard';
import { ROADMAP } from '../data/roadmap';
import { countKnow } from '../lib/know';
import { nextWeek, scheduleInfo, weekId, type Progress } from '../lib/progress';
import { phaseForWeek, TOTAL_WEEKS } from '../lib/roadmap';

interface TodayViewProps {
  progress: Progress;
  setDone: (id: string, value: boolean) => void;
  setStart: (date: string) => void;
  reset: () => void;
  onOpenWeek: (week: number) => void;
  /** Thời điểm hiện tại; mặc định là bây giờ (cho phép test cố định ngày). */
  now?: Date;
}

export function TodayView({ progress, setDone, setStart, reset, onOpenWeek, now }: TodayViewProps) {
  const next = nextWeek(progress, TOTAL_WEEKS);
  const weeksDone = ROADMAP.weeks.filter((w) => weekId(w.w) in progress.done).length;
  const know = countKnow(progress);
  const info = scheduleInfo(progress, now ?? new Date(), TOTAL_WEEKS, next);
  const week = next ? ROADMAP.weeks[next - 1] : undefined;
  const phase = next ? phaseForWeek(next) : undefined;

  return (
    <>
      {next && week && phase ? (
        <NextWeekHero
          week={week}
          phase={phase}
          percent={Math.round((weeksDone / TOTAL_WEEKS) * 100)}
          info={info}
          onDone={() => {
            setDone(weekId(next), true);
          }}
          onOpenWeek={() => {
            onOpenWeek(next);
          }}
        />
      ) : (
        <CompletedHero />
      )}
      <WeekMapCard progress={progress} next={next} onOpenWeek={onOpenWeek} />
      <StatsRow
        weeks={{ done: weeksDone, total: TOTAL_WEEKS }}
        topics={{ done: know.done, total: know.total }}
        skills={{ done: know.skillsDone, total: know.skillsTotal }}
      />
      <PhaseProgress progress={progress} />
      <ScheduleSettings start={progress.start} onStartChange={setStart} onReset={reset} />
    </>
  );
}
