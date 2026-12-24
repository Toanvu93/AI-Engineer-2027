import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Button } from '../../../components/ui/Button';
import { buttonClass } from '../../../lib/ui';

describe('buttonClass', () => {
  it('ghép đúng class theo kiểu và kích cỡ', () => {
    expect(buttonClass()).toBe('btn');
    expect(buttonClass('ghost')).toBe('btn ghost');
    expect(buttonClass('warn')).toBe('btn warn');
    expect(buttonClass('primary', 'sm')).toBe('btn sm');
    expect(buttonClass('ghost', 'sm')).toBe('btn ghost sm');
  });
});

describe('Button', () => {
  it('mặc định type=button để không gửi form ngoài ý muốn', () => {
    render(<Button>Lưu</Button>);
    expect(screen.getByRole('button', { name: 'Lưu' })).toHaveAttribute('type', 'button');
  });

  it('áp dụng class và gọi onClick', () => {
    const onClick = vi.fn();
    render(
      <Button variant="ghost" size="sm" onClick={onClick}>
        Đóng
      </Button>
    );
    const btn = screen.getByRole('button', { name: 'Đóng' });
    expect(btn).toHaveClass('btn', 'ghost', 'sm');
    fireEvent.click(btn);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('truyền được thuộc tính HTML khác như disabled', () => {
    render(<Button disabled>Gửi</Button>);
    expect(screen.getByRole('button', { name: 'Gửi' })).toBeDisabled();
  });
});
