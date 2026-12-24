import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { RESOURCES } from '../../data/resources';
import { ResourcesView } from '../../views/ResourcesView';

describe('ResourcesView', () => {
  it('hiện toàn bộ tài nguyên khi chưa lọc', () => {
    render(<ResourcesView onWatch={vi.fn()} />);
    expect(document.querySelectorAll('.res')).toHaveLength(RESOURCES.length);
  });

  it('lọc theo loại Video chỉ còn mục video', () => {
    render(<ResourcesView onWatch={vi.fn()} />);
    fireEvent.click(screen.getByRole('button', { name: 'Video' }));
    const videos = RESOURCES.filter((r) => r.kind === 'video').length;
    expect(document.querySelectorAll('.res')).toHaveLength(videos);
  });

  it('mục YouTube có nút Xem ngay gọi onWatch với spec và tên', () => {
    const onWatch = vi.fn();
    render(<ResourcesView onWatch={onWatch} />);
    fireEvent.click(screen.getByRole('button', { name: 'Video' }));
    const [first] = screen.getAllByRole('button', { name: 'Xem ngay' });
    if (!first) {
      throw new Error('không có nút Xem ngay');
    }
    fireEvent.click(first);
    expect(onWatch).toHaveBeenCalledOnce();
    expect(String(onWatch.mock.calls[0]?.[0])).toMatch(/^[vl]:/);
  });

  it('lọc theo giai đoạn 4 không còn video nào', () => {
    render(<ResourcesView onWatch={vi.fn()} />);
    fireEvent.click(screen.getByRole('button', { name: 'Video' }));
    fireEvent.click(screen.getByRole('button', { name: 'Giai đoạn 4' }));
    expect(screen.getByText('Chưa có tài nguyên cho bộ lọc này.')).toBeInTheDocument();
  });
});
