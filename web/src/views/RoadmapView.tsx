import { PhaseChips } from "../components/PhaseChips";
import { Rail } from "../components/Rail";
import { CheckRow } from "../components/CheckRow";
import { WeekCard } from "../components/WeekCard";
import { WeekDetailPanel } from "../components/WeekDetailPanel";
import { ROADMAP } from "../data/roadmap";
import { WEEK_DETAILS } from "../data/weekDetails";
import { countWeeks, isDone, type Progress } from "../lib/progress";
import { phaseStyle } from "../lib/ui";
import type { PhaseId } from "../types";

interface RoadmapViewProps {
  progress: Progress;
  phase: PhaseId;
  onPhase: (phase: PhaseId) => void;
  openWeeks: ReadonlySet<number>;
  setOpenWeeks: (weeks: ReadonlySet<number>) => void;
  flashWeek: number | null;
  setDone: (id: string, value: boolean) => void;
  setVideo: (week: number, spec: string | null) => void;
  onGoto: (week: number) => void;
}

export function RoadmapView({
  progress,
  phase: phaseId,
  onPhase,
  openWeeks,
  setOpenWeeks,
  flashWeek,
  setDone,
  setVideo,
  onGoto,
}: RoadmapViewProps) {
  const phase = ROADMAP.phases.find((p) => p.id === phaseId) ?? ROADMAP.phases[0];
  if (!phase) return null;
  const weeks = ROADMAP.weeks.filter((w) => w.w >= phase.weeks[0] && w.w <= phase.weeks[1]);
  const total = phase.weeks[1] - phase.weeks[0] + 1;

  const toggleOpen = (n: number): void => {
    const next = new Set(openWeeks);
    if (next.has(n)) next.delete(n);
    else next.add(n);
    setOpenWeeks(next);
  };

  return (
    <>
      <div className="rm-main">
        <PhaseChips
          value={phase.id}
          onChange={(p) => {
            if (p !== "x") onPhase(p);
          }}
        />
        <section className="card phase-head" style={phaseStyle(phase.id)}>
          <div className="phase-meta num">
            Tuần {phase.weeks[0]}–{phase.weeks[1]} · {countWeeks(progress, phase.weeks)}/{total}{" "}
            xong
          </div>
          <h2>
            Giai đoạn {phase.id}: {phase.name}
          </h2>
          <p className="sub">{phase.sub}</p>
          <p className="project">
            <b>Dự án</b>
            {phase.project}
          </p>
        </section>

        <div className="acc-bar">
          <span className="section-t">Các tuần</span>
          <span>
            <button
              type="button"
              className="link"
              onClick={() => {
                setOpenWeeks(new Set(weeks.map((w) => w.w)));
              }}
            >
              Mở tất cả
            </button>
            <button
              type="button"
              className="link"
              onClick={() => {
                setOpenWeeks(new Set());
              }}
            >
              Thu gọn
            </button>
          </span>
        </div>
        <div className="list acc">
          {weeks.map((wk) => {
            const open = openWeeks.has(wk.w);
            return (
              <WeekCard
                key={wk.w}
                week={wk}
                phase={phase.id}
                done={isDone(progress, `w${String(wk.w)}`)}
                open={open}
                flash={flashWeek === wk.w}
                steps={WEEK_DETAILS[wk.w]?.steps.length}
                onToggleOpen={() => {
                  toggleOpen(wk.w);
                }}
                onToggleDone={(v) => {
                  setDone(`w${String(wk.w)}`, v);
                }}
              >
                <WeekDetailPanel
                  week={wk.w}
                  phase={phase.id}
                  progress={progress}
                  open={open}
                  onSetDone={setDone}
                  onSetVideo={setVideo}
                />
              </WeekCard>
            );
          })}
        </div>

        <div className="section-t">Xong giai đoạn khi</div>
        <div className="list">
          {phase.criteria.map((c, i) => {
            const id = `c${String(phase.id)}-${String(i)}`;
            return (
              <CheckRow
                key={id}
                id={id}
                phase={phase.id}
                done={isDone(progress, id)}
                onToggle={setDone}
              >
                <div className="row-t">{c}</div>
              </CheckRow>
            );
          })}
        </div>
      </div>
      <Rail phase={phase} progress={progress} onGoto={onGoto} />
    </>
  );
}
