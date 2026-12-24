import { buttonClass } from '../lib/ui';
import { parseYT } from '../lib/youtube';
import type { Resource, ResourceKind } from '../types';
import { Button } from './ui/Button';

const KIND_LABEL: Record<ResourceKind, string> = {
  repo: 'Repo',
  course: 'Khóa học',
  video: 'Video',
  doc: 'Tài liệu',
  book: 'Sách',
};

interface ResourceCardProps {
  resource: Resource;
  onWatch: (spec: string, title: string) => void;
}

/** Một tài nguyên: video YouTube có nút xem ngay, link https là thẻ bấm được, còn lại chỉ để đọc. */
export function ResourceCard({ resource: r, onWatch }: ResourceCardProps) {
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

  const yt = r.kind === 'video' ? parseYT(r.u) : null;
  if (yt) {
    return (
      <div className="res">
        {body}
        <div className="row-actions" style={{ marginTop: 12 }}>
          <Button
            size="sm"
            onClick={() => {
              onWatch(yt, r.t);
            }}
          >
            Xem ngay
          </Button>
          <a
            className={buttonClass('ghost', 'sm')}
            style={{ display: 'inline-flex', alignItems: 'center' }}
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
  return r.u.startsWith('https://') ? (
    <a className="res" href={r.u} target="_blank" rel="noopener noreferrer">
      {body}
    </a>
  ) : (
    <div className="res">{body}</div>
  );
}
