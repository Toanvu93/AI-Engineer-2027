import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ScheduleSettings } from '../../../components/today/ScheduleSettings';
import { ScheduleStatus } from '../../../components/today/ScheduleStatus';
import { StatsRow } from '../../../components/today/StatsRow';
import { CompletedHero } from '../../../components/today/NextWeekHero';
import type { ScheduleInfo } from '../../../lib/progress';

describe('ScheduleStatus', () => {
  const on = (diff: number): ScheduleInfo => ({ kind: 'on', cur: 5, diff });
  it('chậm lịch', () => {
    render(<ScheduleStatus info={on(2)} />);
    expect(screen.getByText('chậm 2 tuần')).toBeInTheDocument();
  });
  it('trước lịch', () => {
    render(<ScheduleStatus info={on(-1)} />);
    expect(screen.getByText('trước lịch 1 tuần')).toBeInTheDocument();
  });
  it('đúng lịch', () => {
    render(<ScheduleStatus info={on(0)} />);
    expect(screen.getByText('đúng lịch')).toBeInTheDocument();
  });
});

describe('StatsRow', () => {
  it('hiện ba số liệu dạng xong/tổng', () => {
    render(
      <StatsRow
        weeks={{ done: 3, total: 52 }}
        topics={{ done: 4, total: 40 }}
        skills={{ done: 1, total: 10 }}
      />
    );
    expect(screen.getByText('Tuần xong')).toBeInTheDocument();
    expect(screen.getByText('Chủ đề nắm')).toBeInTheDocument();
    expect(screen.getByText('Kỹ năng')).toBeInTheDocument();
    expect(screen.getByText('/52')).toBeInTheDocument();
  });
});

describe('CompletedHero', () => {
  it('thông báo đã đi hết lộ trình', () => {
    render(<CompletedHero />);
    expect(screen.getByText('Bạn đã đi hết lộ trình')).toBeInTheDocument();
  });
});

describe('ScheduleSettings', () => {
  it('đổi ngày hợp lệ gọi onStartChange, bỏ qua giá trị rỗng', () => {
    const onStartChange = vi.fn();
    render(<ScheduleSettings start="2026-01-05" onStartChange={onStartChange} onReset={vi.fn()} />);
    const input = screen.getByLabelText('Ngày bắt đầu tuần 1');
    fireEvent.change(input, { target: { value: '2026-02-02' } });
    expect(onStartChange).toHaveBeenCalledWith('2026-02-02');
    fireEvent.change(input, { target: { value: '' } });
    expect(onStartChange).toHaveBeenCalledTimes(1);
  });

  it('xóa tiến độ phải bấm hai lần', () => {
    const onReset = vi.fn();
    render(<ScheduleSettings start="2026-01-05" onStartChange={vi.fn()} onReset={onReset} />);
    fireEvent.click(screen.getByRole('button', { name: 'Xóa tiến độ' }));
    expect(onReset).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole('button', { name: /Bấm lần nữa/ }));
    expect(onReset).toHaveBeenCalledTimes(1);
  });
});
