import { useState } from "react";
import { VIDEO_CHAPTERS } from "../data/videoChapters";
import { defaultVideo } from "../lib/video";
import { embedUrl, fmtTime, parseYT } from "../lib/youtube";
import type { PhaseId } from "../types";

interface VideoSectionProps {
  week: number;
  phase: PhaseId;
  /** Video riêng người dùng đã lưu cho tuần này (nếu có). */
  customSpec: string | undefined;
  /** Thẻ tuần đang mở. Đóng thẻ thì video dừng. */
  open: boolean;
  onSave: (spec: string) => void;
  onRemove: () => void;
}

export function VideoSection({
  week,
  phase,
  customSpec,
  open,
  onSave,
  onRemove,
}: VideoSectionProps) {
  const [playing, setPlaying] = useState(false);
  const [start, setStart] = useState<number | null>(null);
  const [url, setUrl] = useState("");
  const [message, setMessage] = useState("");

  // Đóng thẻ thì dừng video (đặt lại state ngay trong lúc render, theo cách React khuyên).
  if (!open && playing) {
    setPlaying(false);
    setStart(null);
  }

  const chapterInfo = customSpec ? undefined : VIDEO_CHAPTERS[week];
  const fallback = defaultVideo(phase);
  const spec = customSpec ?? chapterInfo?.spec ?? fallback?.spec;
  const title = customSpec
    ? `Video của tuần ${String(week)}`
    : (chapterInfo?.title ?? fallback?.title ?? "");
  const firstStart = chapterInfo?.chapters[0]?.s ?? 0;

  function save(): void {
    const parsed = parseYT(url);
    if (!parsed) {
      setMessage("Link chưa đúng. Hãy dán link video hoặc playlist YouTube.");
      return;
    }
    onSave(parsed);
    setUrl("");
    setPlaying(false);
    setStart(null);
    setMessage("Đã lưu video.");
  }

  return (
    <div className="d-sec vid-sec">
      <h3>Video</h3>
      {spec ? (
        <>
          <div className="vid">
            {playing ? (
              <iframe
                src={embedUrl(spec, true, start ?? firstStart)}
                title={title}
                loading="lazy"
                allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            ) : (
              <button
                type="button"
                className="vid-poster"
                aria-label={`Phát video: ${title}`}
                style={
                  spec.startsWith("v:")
                    ? {
                        backgroundImage: `url(https://i.ytimg.com/vi/${spec.slice(2)}/hqdefault.jpg)`,
                      }
                    : undefined
                }
                onClick={() => {
                  setPlaying(true);
                }}
              >
                <span className="play">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
                <span className="vid-cap">{title}</span>
              </button>
            )}
          </div>
          {chapterInfo ? (
            <div className="chap" role="group" aria-label="Mốc trong video">
              {chapterInfo.chapters.map((c) => (
                <button
                  key={c.s}
                  type="button"
                  onClick={() => {
                    setStart(c.s);
                    setPlaying(true);
                  }}
                >
                  {c.t} <small className="num">{fmtTime(c.s)}</small>
                </button>
              ))}
            </div>
          ) : null}
          <p className="sub">
            {customSpec
              ? "Video bạn đã thêm cho tuần này."
              : `Playlist gợi ý cho giai đoạn này. Hãy chọn bài hợp với tuần ${String(week)}, hoặc dán link riêng bên dưới.`}
          </p>
        </>
      ) : (
        <p className="sub">
          Giai đoạn này chưa có playlist gợi ý. Dán link YouTube bạn muốn học theo.
        </p>
      )}
      <div className="vid-add">
        <input
          type="url"
          value={url}
          placeholder="Dán link YouTube"
          aria-label={`Link YouTube cho tuần ${String(week)}`}
          onChange={(e) => {
            setUrl(e.target.value);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              save();
            }
          }}
        />
        <button type="button" className="btn ghost sm" onClick={save}>
          Lưu
        </button>
        {customSpec ? (
          <button
            type="button"
            className="btn ghost sm"
            onClick={() => {
              onRemove();
              setPlaying(false);
              setMessage("");
            }}
          >
            Xóa
          </button>
        ) : null}
      </div>
      <p className="sub" role="status">
        {message}
      </p>
    </div>
  );
}
