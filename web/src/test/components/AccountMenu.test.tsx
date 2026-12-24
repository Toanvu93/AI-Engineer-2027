import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import type { AccountUser } from '../../lib/account';
import { AccountMenu } from '../../components/AccountMenu';

const user: AccountUser = { id: 'u1', email: 'an@example.com', name: '' };

describe('AccountMenu (sidebar)', () => {
  it("chưa đăng nhập: hiện 'Đăng nhập' và gọi onOpenLogin", () => {
    const onOpenLogin = vi.fn();
    render(
      <AccountMenu variant="side" user={null} onOpenLogin={onOpenLogin} onSignOut={vi.fn()} />
    );
    fireEvent.click(screen.getByRole('button', { name: 'Đăng nhập' }));
    expect(onOpenLogin).toHaveBeenCalledOnce();
  });

  it('đã đăng nhập: hiện tên (từ email nếu thiếu tên) và email; menu mở sau khi bấm', () => {
    render(<AccountMenu variant="side" user={user} onOpenLogin={vi.fn()} onSignOut={vi.fn()} />);
    expect(screen.getByText('an')).toBeInTheDocument();
    expect(screen.queryByRole('menu')).toBeNull();
    fireEvent.click(screen.getByRole('button', { expanded: false }));
    expect(screen.getByRole('menu')).toBeInTheDocument();
  });

  it('bấm Đăng xuất gọi onSignOut và đóng menu', () => {
    const onSignOut = vi.fn();
    render(<AccountMenu variant="side" user={user} onOpenLogin={vi.fn()} onSignOut={onSignOut} />);
    fireEvent.click(screen.getByRole('button', { expanded: false }));
    fireEvent.click(screen.getByRole('menuitem', { name: 'Đăng xuất' }));
    expect(onSignOut).toHaveBeenCalledOnce();
    expect(screen.queryByRole('menu')).toBeNull();
  });

  it('Escape và bấm ra ngoài đều đóng menu', () => {
    render(
      <div>
        <button type="button">ngoài</button>
        <AccountMenu variant="side" user={user} onOpenLogin={vi.fn()} onSignOut={vi.fn()} />
      </div>
    );
    fireEvent.click(screen.getByRole('button', { expanded: false }));
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('menu')).toBeNull();
    fireEvent.click(screen.getByRole('button', { expanded: false }));
    fireEvent.click(screen.getByRole('button', { name: 'ngoài' }));
    expect(screen.queryByRole('menu')).toBeNull();
  });
});

describe('AccountMenu (header)', () => {
  it('đã đăng nhập: chỉ hiện avatar chữ cái đầu', () => {
    render(<AccountMenu variant="top" user={user} onOpenLogin={vi.fn()} onSignOut={vi.fn()} />);
    expect(screen.getByRole('button', { name: /Tài khoản an@example.com/ })).toHaveTextContent('A');
  });
});
