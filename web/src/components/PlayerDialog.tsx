import { embedUrl } from '../lib/youtube';
import { Button } from './ui/Button';
import { ModalDialog } from './ui/ModalDialog';

interface PlayerDialogProps {
  /** Video đang xem; null là đóng. */
  video: { spec: string; title: string } | null;
  onClose: () => void;
}

/** Hộp thoại xem video YouTube (dùng thẻ <dialog> gốc của trình duyệt). */
export function PlayerDialog({ video, onClose }: PlayerDialogProps) {
  return (
    <ModalDialog
      open={video !== null}
      onClose={onClose}
      className="player"
      aria-label="Trình phát video"
    >
      {video ? (
        <div className="dlg player-in">
          <div className="player-h">
            <h2>{video.title}</h2>
            <Button variant="ghost" size="sm" onClick={onClose}>
              Đóng
            </Button>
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
    </ModalDialog>
  );
}
