import { useState } from 'react';
import { ResourceCard } from '../components/ResourceCard';
import { ChipGroup, type ChipOption } from '../components/ui/ChipGroup';
import { RESOURCES } from '../data/resources';
import { ROADMAP } from '../data/roadmap';
import type { PhaseId, ResourceKind } from '../types';

const KIND_OPTIONS: ChipOption<ResourceKind | 'all'>[] = [
  { value: 'all', label: 'Tất cả' },
  { value: 'repo', label: 'Repo' },
  { value: 'course', label: 'Khóa học' },
  { value: 'video', label: 'Video' },
  { value: 'doc', label: 'Tài liệu' },
  { value: 'book', label: 'Sách' },
];
const PHASE_OPTIONS: ChipOption<PhaseId | 0>[] = [
  { value: 0, label: 'Mọi giai đoạn' },
  ...ROADMAP.phases.map((p) => ({ value: p.id, label: `Giai đoạn ${String(p.id)}` })),
];

interface ResourcesViewProps {
  onWatch: (spec: string, title: string) => void;
}

export function ResourcesView({ onWatch }: ResourcesViewProps) {
  const [kind, setKind] = useState<ResourceKind | 'all'>('all');
  const [phase, setPhase] = useState<PhaseId | 0>(0);
  const items = RESOURCES.filter(
    (r) => (kind === 'all' || r.kind === kind) && (phase === 0 || r.p.includes(phase))
  );

  return (
    <>
      <ChipGroup label="Loại tài nguyên" options={KIND_OPTIONS} value={kind} onChange={setKind} />
      <ChipGroup label="Giai đoạn" options={PHASE_OPTIONS} value={phase} onChange={setPhase} />
      {items.length === 0 ? (
        <p className="empty">Chưa có tài nguyên cho bộ lọc này.</p>
      ) : (
        <div className="list">
          {items.map((r) => (
            <ResourceCard key={r.t} resource={r} onWatch={onWatch} />
          ))}
        </div>
      )}
    </>
  );
}
