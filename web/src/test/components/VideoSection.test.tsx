import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { VideoSection } from '../../components/VideoSection';

const props = { week: 2, phase: 1 as const, customSpec: undefined, open: true };

function setup(extra: Partial<Parameters<typeof VideoSection>[0]> = {}) {
  const onSave = vi.fn();
  const onRemove = vi.fn();
  const view = render(<VideoSection {...props} onSave={onSave} onRemove={onRemove} {...extra} />);
  return { onSave, onRemove, ...view };
}

describe('VideoSection', () => {
  it('bấm poster thì nhúng video CS50P của tuần 2 từ mốc đầu tiên', () => {
    setup();
    fireEvent.click(screen.getByRole('button', { name: /Phát video/ }));
    const frame = document.querySelector('iframe');
    expect(frame?.getAttribute('src')).toContain('youtube-nocookie.com/embed/nLRL_NcnK-4');
    expect(frame?.getAttribute('src')).toContain('start=6624');
  });

  it('bấm mốc Lecture 2 thì nhảy tới 9983 giây', () => {
    setup();
    fireEvent.click(screen.getByRole('button', { name: /Lecture 2/ }));
    expect(document.querySelector('iframe')?.getAttribute('src')).toContain('start=9983');
  });

  it('link không phải YouTube: báo lỗi và không lưu (Trọng tâm 3)', () => {
    const { onSave } = setup();
    fireEvent.change(screen.getByLabelText(/Link YouTube cho tuần 2/), {
      target: { value: 'khong phai link' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Lưu' }));
    expect(screen.getByRole('status')).toHaveTextContent('Link chưa đúng');
    expect(onSave).not.toHaveBeenCalled();
  });

  it('link YouTube hợp lệ thì gọi onSave với spec', () => {
    const { onSave } = setup();
    fireEvent.change(screen.getByLabelText(/Link YouTube cho tuần 2/), {
      target: { value: 'https://youtu.be/nLRL_NcnK-4' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Lưu' }));
    expect(onSave).toHaveBeenCalledWith('v:nLRL_NcnK-4');
  });

  it('render lại với props mới (giả lập tick tuần) thì iframe không bị tạo lại', () => {
    const { rerender } = setup();
    fireEvent.click(screen.getByRole('button', { name: /Phát video/ }));
    const before = document.querySelector('iframe');
    rerender(<VideoSection {...props} onSave={vi.fn()} onRemove={vi.fn()} />);
    expect(document.querySelector('iframe')).toBe(before);
  });

  it('đóng thẻ thì dừng video', () => {
    const { rerender } = setup();
    fireEvent.click(screen.getByRole('button', { name: /Phát video/ }));
    rerender(<VideoSection {...props} open={false} onSave={vi.fn()} onRemove={vi.fn()} />);
    expect(document.querySelector('iframe')).toBeNull();
  });

  it('có video riêng thì dùng video đó và hiện nút Xóa', () => {
    const { onRemove } = setup({ customSpec: 'v:abcdefghijk' });
    fireEvent.click(screen.getByRole('button', { name: /Phát video/ }));
    expect(document.querySelector('iframe')?.getAttribute('src')).toContain('embed/abcdefghijk');
    fireEvent.click(screen.getByRole('button', { name: 'Xóa' }));
    expect(onRemove).toHaveBeenCalledOnce();
  });

  it('giai đoạn 4 chưa có playlist gợi ý thì chỉ hiện ô dán link', () => {
    setup({ week: 40, phase: 4 });
    expect(screen.queryByRole('button', { name: /Phát video/ })).toBeNull();
    expect(screen.getByText(/chưa có playlist gợi ý/)).toBeInTheDocument();
  });
});
