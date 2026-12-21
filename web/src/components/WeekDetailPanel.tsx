import { KNOW } from "../data/know";
import { WEEK_DETAILS } from "../data/weekDetails";
import { isDone, type Progress } from "../lib/progress";
import type { PhaseId } from "../types";
import { MiniCheck } from "./MiniCheck";
import { RichText } from "./RichText";
import { VideoSection } from "./VideoSection";

interface WeekDetailPanelProps {
  week: number;
  phase: PhaseId;
  progress: Progress;
  open: boolean;
  onSetDone: (id: string, value: boolean) => void;
  onSetVideo: (week: number, spec: string | null) => void;
}

const REF = /^k([1-5])-(\d+)$/;

export function WeekDetailPanel({
  week,
  phase,
  progress,
  open,
  onSetDone,
  onSetVideo,
}: WeekDetailPanelProps) {
  const detail = WEEK_DETAILS[week];
  const video = (
    <VideoSection
      week={week}
      phase={phase}
      customSpec={progress.vid[String(week)]}
      open={open}
      onSave={(spec) => {
        onSetVideo(week, spec);
      }}
      onRemove={() => {
        onSetVideo(week, null);
      }}
    />
  );
  if (!detail) return <div className="detail">{video}</div>;

  const refs = detail.refs.flatMap((id) => {
    const m = REF.exec(id);
    const group = m?.[1] ? KNOW[Number(m[1]) as PhaseId] : undefined;
    const topic = group?.topics[Number(m?.[2])];
    return topic ? [{ id, topic }] : [];
  });

  return (
    <div className="detail">
      <div className="d-sec">
        <h3>Mục tiêu</h3>
        <p>
          <RichText text={detail.goal} />
        </p>
      </div>
      <div className="d-sec">
        <h3>Kiến thức cần nắm</h3>
        {detail.learn.map((x) => (
          <div className="learn" key={x.t}>
            <b>{x.t}</b>
            <p>
              <RichText text={x.b} />
            </p>
          </div>
        ))}
        {refs.length > 0 ? (
          <>
            <div className="d-sub">Tick khi bạn trả lời được câu tự kiểm tra:</div>
            {refs.map(({ id, topic }) => (
              <MiniCheck
                key={id}
                id={id}
                phase={phase}
                title={topic.n}
                question={topic.q}
                done={isDone(progress, id)}
                onToggle={onSetDone}
              />
            ))}
          </>
        ) : null}
      </div>
      <div className="d-sec">
        <h3>Các bước thực hiện</h3>
        <ol className="steps">
          {detail.steps.map((s) => (
            <li key={s}>
              <RichText text={s} />
            </li>
          ))}
        </ol>
      </div>
      <div className="d-sec">
        <h3>Kết quả cần có</h3>
        <p>
          <RichText text={detail.out} />
        </p>
      </div>
      {video}
    </div>
  );
}
