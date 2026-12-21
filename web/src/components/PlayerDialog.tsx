import { useEffect, useRef } from "react";
import { embedUrl } from "../lib/youtube";

interface PlayerDialogProps {
  /** Video đang xem; null là đóng. */
  video: { spec: string; title: string } | null;
  onClose: () => void;
}

/** Hộp thoại xem video YouTube (dùng thẻ <dialog> gốc của trình duyệt). */
export function PlayerDialog({ video, onClose }: PlayerDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (video && !d.open) d.showModal();
    if (!video && d.open) d.close();
  }, [video]);

  return (
    <dialog
      ref={ref}
      className="player"
      aria-label="Trình phát video"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close(); // bấm nền mờ để đóng
      }}
    >
      {video ? (
        <div className="dlg player-in">
          <div className="player-h">
            <h2>{video.title}</h2>
            <button
              type="button"
              className="btn ghost sm"
              onClick={() => {
                ref.current?.close();
              }}
            >
              Đóng
            </button>
          </div>
          <div className="vid">
            <iframe
              src={embedUrl(video.spec, true)}
              title={video.title}
              allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
