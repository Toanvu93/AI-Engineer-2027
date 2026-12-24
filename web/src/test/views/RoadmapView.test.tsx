import { fireEvent, render, screen, within } from '@testing-library/react';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { WeekDetailPanel } from '../../components/WeekDetailPanel';
import { freshProgress, type Progress } from '../../lib/progress';
import { RoadmapView } from '../../views/RoadmapView';

const withDone = (ids: string[]): Progress => ({
  ...freshProgress('2027-01-04'),
  done: Object.fromEntries(ids.map((i) => [i, 1 as const])),
});

function Harness({
  progress,
  setDone,
}: {
  progress: Progress;
  setDone: (id: string, v: boolean) => void;
}) {
  const [open, setOpen] = useState<ReadonlySet<number>>(new Set([1]));
  return (
    <RoadmapView
      progress={progress}
      phase={1}
      onPhase={vi.fn()}
      openWeeks={open}
      setOpenWeeks={setOpen}
      flashWeek={null}
      setDone={setDone}
      setVideo={vi.fn()}
      onGoto={vi.fn()}
    />
  );
}

const toggle = (n: number): HTMLElement => {
  const el = document.querySelector<HTMLElement>(`#w${String(n)} .wk-toggle`);
  if (!el) {
    throw new Error(`không thấy tuần ${String(n)}`);
  }
  return el;
};

describe('RoadmapView', () => {
  it('mở được nhiều thẻ cùng lúc', () => {
    render(<Harness progress={withDone([])} setDone={vi.fn()} />);
    expect(toggle(1)).toHaveAttribute('aria-expanded', 'true');
    expect(toggle(2)).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(toggle(2));
    expect(toggle(2)).toHaveAttribute('aria-expanded', 'true');
    expect(toggle(1)).toHaveAttribute('aria-expanded', 'true');
    fireEvent.click(toggle(1));
    expect(toggle(1)).toHaveAttribute('aria-expanded', 'false');
  });

  it('Mở tất cả và Thu gọn', () => {
    render(<Harness progress={withDone([])} setDone={vi.fn()} />);
    fireEvent.click(screen.getByRole('button', { name: 'Mở tất cả' }));
    expect(toggle(12)).toHaveAttribute('aria-expanded', 'true');
    fireEvent.click(screen.getByRole('button', { name: 'Thu gọn' }));
    expect(toggle(1)).toHaveAttribute('aria-expanded', 'false');
  });

  it("tick tuần 1 gọi setDone('w1', true)", () => {
    const setDone = vi.fn();
    render(<Harness progress={withDone([])} setDone={setDone} />);
    fireEvent.click(screen.getByLabelText('Đánh dấu xong tuần 1'));
    expect(setDone).toHaveBeenCalledWith('w1', true);
  });

  it('đếm tuần xong của giai đoạn; mã lạ trong done không làm sai (Trọng tâm 5)', () => {
    render(<Harness progress={withDone(['zzz', 'w1', 'w2'])} setDone={vi.fn()} />);
    expect(document.querySelector('.phase-meta')).toHaveTextContent('2/12 xong');
  });

  it('tuần xong có class done', () => {
    render(<Harness progress={withDone(['w3'])} setDone={vi.fn()} />);
    expect(document.querySelector('#w3')).toHaveClass('done');
    expect(document.querySelector('#w4')).not.toHaveClass('done');
  });

  it('hiện 12 tuần, 3 tiêu chí hoàn thành và mục lục bên phải', () => {
    render(<Harness progress={withDone([])} setDone={vi.fn()} />);
    expect(document.querySelectorAll('.wk-card')).toHaveLength(12);
    expect(document.querySelectorAll('.list:not(.acc) .row')).toHaveLength(3);
    expect(document.querySelectorAll('.rail-i')).toHaveLength(12);
  });

  it('tick chủ đề kiến thức trong chi tiết tuần gọi setDone với mã k1-0', () => {
    const setDone = vi.fn();
    render(<Harness progress={withDone([])} setDone={setDone} />);
    const week1 = document.querySelector<HTMLElement>('#w1');
    if (!week1) {
      throw new Error('không thấy tuần 1');
    }
    // Cùng một chủ đề có thể được nhắc ở nhiều tuần, nên tìm trong tuần 1.
    fireEvent.click(within(week1).getByLabelText('Đã nắm: Python cơ bản'));
    expect(setDone).toHaveBeenCalledWith('k1-0', true);
  });
});

describe('WeekDetailPanel', () => {
  it('tuần không có chi tiết vẫn render phần video, không văng lỗi (Trọng tâm 5)', () => {
    render(
      <WeekDetailPanel
        week={999}
        phase={1}
        progress={withDone([])}
        open
        onSetDone={vi.fn()}
        onSetVideo={vi.fn()}
      />
    );
    expect(screen.getByRole('heading', { name: 'Video' })).toBeInTheDocument();
  });
});
