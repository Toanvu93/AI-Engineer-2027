import { act, fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import App from '../App';
import { STORAGE_KEY } from '../lib/progress';

// Không gọi mạng thật: thay Supabase bằng bản giả luôn ở trạng thái chưa đăng nhập.
vi.mock('../lib/supabase', () => ({
  TABLE: 'roadmap_progress',
  supabase: {
    auth: {
      onAuthStateChange: (cb: (event: string, session: null) => void) => {
        cb('INITIAL_SESSION', null);
        return { data: { subscription: { unsubscribe: () => undefined } } };
      },
      signInWithOtp: vi.fn(),
      signInWithOAuth: vi.fn(),
      signOut: vi.fn(),
    },
    from: vi.fn(),
  },
}));

beforeEach(() => {
  window.location.hash = '';
});

describe('App', () => {
  it('mở ở tab Hôm nay với Tuần 1', () => {
    render(<App />);
    expect(document.querySelector('.big')).toHaveTextContent('Tuần 1');
    expect(screen.getByText('Chưa đăng nhập')).toBeInTheDocument();
  });

  it('đánh dấu xong tuần: sang Tuần 2, số liệu và localStorage cập nhật', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Đánh dấu xong tuần này' }));
    expect(document.querySelector('.big')).toHaveTextContent('Tuần 2');
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}') as {
      done: Record<string, number>;
    };
    expect(saved.done.w1).toBe(1);
  });

  it('chuyển tab bằng sidebar và hash', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Lộ trình' }));
    expect(window.location.hash).toBe('#roadmap');
    expect(document.querySelectorAll('.wk-card').length).toBe(12);
    fireEvent.click(screen.getByRole('button', { name: 'Tài nguyên' }));
    expect(document.querySelectorAll('.res').length).toBeGreaterThan(0);
  });

  it("'Xem hướng dẫn' chuyển sang Lộ trình và mở đúng tuần", () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Xem hướng dẫn' }));
    expect(window.location.hash).toBe('#roadmap');
    expect(document.querySelector('#w1 .wk-toggle')).toHaveAttribute('aria-expanded', 'true');
  });

  it('tiến độ bản cũ trong localStorage vẫn dùng được và vào đúng giai đoạn', () => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        done: Object.fromEntries(Array.from({ length: 12 }, (_, i) => [`w${String(i + 1)}`, 1])),
        start: '2027-01-04',
        ts: 5,
      })
    );
    window.location.hash = '#roadmap';
    render(<App />);
    expect(document.querySelector('.phase-head h2')).toHaveTextContent('Giai đoạn 2');
    expect(document.querySelector('#w13 .wk-toggle')).toHaveAttribute('aria-expanded', 'true');
  });

  it('thu gọn sidebar gắn class lên body và nhớ lựa chọn', () => {
    const { unmount } = render(<App />);
    act(() => {
      fireEvent.click(screen.getByRole('button', { name: 'Thu gọn thanh bên' }));
    });
    expect(document.body).toHaveClass('side-collapsed');
    expect(localStorage.getItem('lotrinh-side')).toBe('1');
    unmount();
    document.body.className = '';
    render(<App />);
    expect(document.body).toHaveClass('side-collapsed');
  });

  it('bấm Đăng nhập ở sidebar mở hộp thoại đăng nhập', () => {
    render(<App />);
    const [btn] = screen.getAllByRole('button', { name: 'Đăng nhập' });
    if (!btn) {
      throw new Error('không có nút Đăng nhập');
    }
    fireEvent.click(btn);
    expect(screen.getByRole('heading', { name: 'Đăng nhập để đồng bộ' })).toBeInTheDocument();
  });
});
