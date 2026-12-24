import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { countKnow } from '../../lib/know';
import { freshProgress, type Progress } from '../../lib/progress';
import { TodayView } from '../../views/TodayView';

const withDone = (ids: string[]): Progress => ({
  ...freshProgress('2027-01-04'),
  done: Object.fromEntries(ids.map((i) => [i, 1 as const])),
});
const NOW = new Date(2027, 0, 4);

function setup(progress: Progress, extra: Partial<Parameters<typeof TodayView>[0]> = {}) {
  const props = {
    setDone: vi.fn(),
    setStart: vi.fn(),
    reset: vi.fn(),
    onOpenWeek: vi.fn(),
    ...extra,
  };
  render(<TodayView progress={progress} now={NOW} {...props} />);
  return props;
}

describe('TodayView', () => {
  it('chưa xong tuần nào: hiện Tuần 1 và vòng 0%', () => {
    setup(withDone([]));
    expect(screen.getByRole('heading', { name: 'Chuẩn bị môi trường' })).toBeInTheDocument();
    expect(document.querySelector('.big')).toHaveTextContent('Tuần 1');
    expect(screen.getByRole('img', { name: /Hoàn thành 0 phần trăm/ })).toBeInTheDocument();
  });

  it('đã xong tuần 1 đến 3: hiện Tuần 4', () => {
    setup(withDone(['w1', 'w2', 'w3']));
    expect(document.querySelector('.big')).toHaveTextContent('Tuần 4');
  });

  it("bấm 'Đánh dấu xong tuần này' gọi setDone('w1', true)", () => {
    const { setDone } = setup(withDone([]));
    fireEvent.click(screen.getByRole('button', { name: 'Đánh dấu xong tuần này' }));
    expect(setDone).toHaveBeenCalledWith('w1', true);
  });

  it("'Xem hướng dẫn' mở tuần tiếp theo", () => {
    const { onOpenWeek } = setup(withDone(['w1']));
    fireEvent.click(screen.getByRole('button', { name: 'Xem hướng dẫn' }));
    expect(onOpenWeek).toHaveBeenCalledWith(2);
  });

  it('dải 52 ô: ô xong có class on, ô tiếp theo có class next', () => {
    setup(withDone(['w1', 'w2']));
    const cells = document.querySelectorAll('.cell');
    expect(cells).toHaveLength(52);
    expect(cells[0]).toHaveClass('on');
    expect(cells[2]).toHaveClass('next');
    expect(cells[3]).not.toHaveClass('on');
  });

  it('bấm một ô mở tuần đó', () => {
    const { onOpenWeek } = setup(withDone([]));
    fireEvent.click(screen.getByRole('button', { name: /^Tuần 10,/ }));
    expect(onOpenWeek).toHaveBeenCalledWith(10);
  });

  it('xóa tiến độ cần bấm hai lần', () => {
    const { reset } = setup(withDone(['w1']));
    fireEvent.click(screen.getByRole('button', { name: 'Xóa tiến độ' }));
    expect(reset).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole('button', { name: /Bấm lần nữa/ }));
    expect(reset).toHaveBeenCalledOnce();
  });

  it('xong cả 52 tuần: hiện màn hoàn thành, không văng lỗi', () => {
    const all = Array.from({ length: 52 }, (_, i) => `w${String(i + 1)}`);
    setup(withDone(all));
    expect(screen.getByText('Bạn đã đi hết lộ trình')).toBeInTheDocument();
  });

  it('trước ngày bắt đầu: hiện số ngày còn lại', () => {
    setup(withDone([]), { now: new Date(2026, 11, 21) });
    expect(screen.getByText(/Bắt đầu theo lịch sau/)).toHaveTextContent('14 ngày');
  });
});

describe('countKnow', () => {
  it('tổng 36 chủ đề và 30 kỹ năng (như bản cũ)', () => {
    const c = countKnow(withDone([]));
    expect(c).toEqual({ done: 0, total: 36, skillsDone: 0, skillsTotal: 30 });
  });
  it('đếm mã k và s đã tick, bỏ qua mã lạ', () => {
    const c = countKnow(withDone(['k1-0', 'k3-2', 's1-0', 'sx-1', 'zzz']));
    expect(c.done).toBe(2);
    expect(c.skillsDone).toBe(2);
  });
});
