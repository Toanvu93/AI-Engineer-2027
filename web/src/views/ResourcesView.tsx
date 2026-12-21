import { useState } from "react";
import { RESOURCES } from "../data/resources";
import { ROADMAP } from "../data/roadmap";
import { parseYT } from "../lib/youtube";
import type { PhaseId, ResourceKind } from "../types";

const KINDS: [ResourceKind | "all", string][] = [
  ["all", "Tất cả"],
  ["repo", "Repo"],
  ["course", "Khóa học"],
  ["video", "Video"],
  ["doc", "Tài liệu"],
  ["book", "Sách"],
];
const KIND_LABEL: Record<ResourceKind, string> = {
  repo: "Repo",
  course: "Khóa học",
  video: "Video",
  doc: "Tài liệu",
  book: "Sách",
};

interface ResourcesViewProps {
  onWatch: (spec: string, title: string) => void;
}

export function ResourcesView({ onWatch }: ResourcesViewProps) {
  const [kind, setKind] = useState<ResourceKind | "all">("all");
  const [phase, setPhase] = useState<PhaseId | 0>(0);
  const items = RESOURCES.filter(
    (r) => (kind === "all" || r.kind === kind) && (phase === 0 || r.p.includes(phase)),
  );

  return (
    <>
      <div className="chips" role="group" aria-label="Loại tài nguyên">
        {KINDS.map(([k, label]) => (
          <button
            key={k}
            type="button"
            className="chip"
            aria-pressed={kind === k}
            onClick={() => {
              setKind(k);
            }}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="chips" role="group" aria-label="Giai đoạn">
        <button
          type="button"
          className="chip"
          aria-pressed={phase === 0}
          onClick={() => {
            setPhase(0);
          }}
        >
          Mọi giai đoạn
        </button>
        {ROADMAP.phases.map((p) => (
          <button
            key={p.id}
            type="button"
            className="chip"
            aria-pressed={phase === p.id}
            onClick={() => {
              setPhase(p.id);
            }}
          >
            Giai đoạn {p.id}
          </button>
        ))}
      </div>
      {items.length === 0 ? (
        <p className="empty">Chưa có tài nguyên cho bộ lọc này.</p>
      ) : (
        <div className="list">
          {items.map((r) => {
            const body = (
              <>
                <div className="res-t">{r.t}</div>
                <div className="res-n">{r.n}</div>
                <div className="res-m">
                  <span className="tag">{KIND_LABEL[r.kind]}</span>
                  {r.p.map((id) => (
                    <span key={id} className="tag opt">
                      Giai đoạn {id}
                    </span>
                  ))}
                </div>
              </>
            );
            const yt = r.kind === "video" ? parseYT(r.u) : null;
            if (yt) {
              return (
                <div key={r.t} className="res">
                  {body}
                  <div className="row-actions" style={{ marginTop: 12 }}>
                    <button
                      type="button"
                      className="btn sm"
                      onClick={() => {
                        onWatch(yt, r.t);
                      }}
                    >
                      Xem ngay
                    </button>
                    <a
                      className="btn ghost sm"
                      style={{ display: "inline-flex", alignItems: "center" }}
                      href={r.u}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Mở trên YouTube
                    </a>
                  </div>
                </div>
              );
            }
            return r.u.startsWith("https://") ? (
              <a key={r.t} className="res" href={r.u} target="_blank" rel="noopener noreferrer">
                {body}
              </a>
            ) : (
              <div key={r.t} className="res">
                {body}
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}
