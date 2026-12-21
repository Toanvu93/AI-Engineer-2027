import { CheckRow } from "../components/CheckRow";
import { PhaseChips } from "../components/PhaseChips";
import { KNOW } from "../data/know";
import { ROADMAP } from "../data/roadmap";
import { isDone, type Progress } from "../lib/progress";
import { phaseStyle } from "../lib/ui";
import type { PhaseId } from "../types";

interface KnowledgeViewProps {
  progress: Progress;
  setDone: (id: string, value: boolean) => void;
  group: PhaseId | "x";
  onGroup: (group: PhaseId | "x") => void;
}

export function KnowledgeView({ progress, setDone, group, onGroup }: KnowledgeViewProps) {
  const data = KNOW[group];
  const phase = group === "x" ? undefined : ROADMAP.phases.find((p) => p.id === group);
  const color: PhaseId = group === "x" ? 5 : group;
  const title = phase
    ? `Giai đoạn ${String(phase.id)}: ${phase.name}`
    : "Kỹ năng xuyên suốt mọi giai đoạn";
  const sub = phase ? phase.sub : "Rèn song song từ tuần 1 đến tuần 52.";

  return (
    <>
      <PhaseChips value={group} onChange={onGroup} withCommon />
      <section className="card phase-head" style={phaseStyle(color)}>
        <h2>{title}</h2>
        <p className="sub">{sub}</p>
        <p className="sub" style={{ marginTop: 8 }}>
          Trả lời được câu tự kiểm tra bằng lời của mình mà không cần tra tài liệu thì tick là đã
          nắm.
        </p>
      </section>
      {data.topics.length > 0 ? (
        <>
          <div className="section-t">Khái niệm cần nắm</div>
          <div className="list">
            {data.topics.map((tp, i) => {
              const id = `k${String(group)}-${String(i)}`;
              return (
                <CheckRow
                  key={id}
                  id={id}
                  phase={color}
                  done={isDone(progress, id)}
                  onToggle={setDone}
                >
                  <div className="row-t">{tp.n}</div>
                  <div className="row-c">{tp.c}</div>
                  <div className="row-q">
                    <b>Tự kiểm tra:</b> {tp.q}
                  </div>
                </CheckRow>
              );
            })}
          </div>
        </>
      ) : null}
      <div className="section-t">Kỹ năng cần có</div>
      <div className="list">
        {data.skills.map((s, i) => {
          const id = `s${String(group)}-${String(i)}`;
          return (
            <CheckRow key={id} id={id} phase={color} done={isDone(progress, id)} onToggle={setDone}>
              <div className="row-t">{s}</div>
            </CheckRow>
          );
        })}
      </div>
    </>
  );
}
