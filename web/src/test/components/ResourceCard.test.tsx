import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ResourceCard } from '../../components/ResourceCard';
import type { Resource } from '../../types';

const base: Resource = {
  kind: 'doc',
  t: 'Tài liệu A',
  u: 'https://example.com/a',
  n: 'Ghi chú',
  p: [1, 2],
};

describe('ResourceCard', () => {
  it('link https hiện thành thẻ a mở tab mới, kèm nhãn loại và giai đoạn', () => {
    render(<ResourceCard resource={base} onWatch={vi.fn()} />);
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', 'https://example.com/a');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    expect(screen.getByText('Tài liệu')).toBeInTheDocument();
    expect(screen.getByText('Giai đoạn 1')).toBeInTheDocument();
    expect(screen.getByText('Giai đoạn 2')).toBeInTheDocument();
  });

  it('không có đường dẫn thì chỉ hiện chữ, không có link', () => {
    render(<ResourceCard resource={{ ...base, u: '' }} onWatch={vi.fn()} />);
    expect(screen.queryByRole('link')).toBeNull();
    expect(screen.getByText('Tài liệu A')).toBeInTheDocument();
  });

  it('video YouTube có nút Xem ngay gọi onWatch với spec và tiêu đề', () => {
    const onWatch = vi.fn();
    const video: Resource = {
      kind: 'video',
      t: 'Video B',
      u: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      n: '',
      p: [1],
    };
    render(<ResourceCard resource={video} onWatch={onWatch} />);
    fireEvent.click(screen.getByRole('button', { name: 'Xem ngay' }));
    expect(onWatch).toHaveBeenCalledWith('v:dQw4w9WgXcQ', 'Video B');
    expect(screen.getByRole('link', { name: 'Mở trên YouTube' })).toHaveAttribute('href', video.u);
  });
});
