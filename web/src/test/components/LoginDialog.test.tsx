import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { LoginDialog } from '../../components/LoginDialog';

const base = { open: true, onClose: vi.fn(), user: null, onGithub: vi.fn(), onSignOut: vi.fn() };

describe('LoginDialog', () => {
  it('email sai định dạng: báo lỗi và không gửi', () => {
    const onEmail = vi.fn();
    render(<LoginDialog {...base} onEmail={onEmail} />);
    fireEvent.change(screen.getByLabelText(/Email nhận link/), { target: { value: 'abc' } });
    fireEvent.click(screen.getByRole('button', { name: 'Gửi link đăng nhập' }));
    expect(screen.getByRole('status')).toHaveTextContent('Email chưa hợp lệ');
    expect(onEmail).not.toHaveBeenCalled();
  });

  it('email hợp lệ: gửi và báo đã gửi', async () => {
    const onEmail = vi.fn().mockResolvedValue(null);
    render(<LoginDialog {...base} onEmail={onEmail} />);
    fireEvent.change(screen.getByLabelText(/Email nhận link/), {
      target: { value: 'an@example.com' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Gửi link đăng nhập' }));
    await waitFor(() => {
      expect(screen.getByRole('status')).toHaveTextContent('Đã gửi link đăng nhập');
    });
    expect(onEmail).toHaveBeenCalledWith('an@example.com');
  });

  it('gửi lỗi: hiện thông báo lỗi từ máy chủ', async () => {
    const onEmail = vi.fn().mockResolvedValue('rate limit');
    render(<LoginDialog {...base} onEmail={onEmail} />);
    fireEvent.change(screen.getByLabelText(/Email nhận link/), {
      target: { value: 'an@example.com' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Gửi link đăng nhập' }));
    await waitFor(() => {
      expect(screen.getByRole('status')).toHaveTextContent('Không gửi được: rate limit');
    });
  });

  it('đã đăng nhập: hiện thông tin tài khoản và nút Đăng xuất', () => {
    const onSignOut = vi.fn();
    render(
      <LoginDialog
        {...base}
        user={{ id: 'u', email: 'an@example.com', name: 'An' }}
        onEmail={vi.fn()}
        onSignOut={onSignOut}
      />
    );
    expect(screen.getByText('An')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Đăng xuất' }));
    expect(onSignOut).toHaveBeenCalledOnce();
  });
});
