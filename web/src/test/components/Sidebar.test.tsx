import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Sidebar } from '../../components/Sidebar';

const base = { tab: 'roadmap', onTab: vi.fn(), collapsed: false, onToggle: vi.fn(), account: null };

describe('Sidebar', () => {
  it('có nút thu gọn với aria-expanded=true, bấm thì gọi onToggle', () => {
    const onToggle = vi.fn();
    render(<Sidebar {...base} tab="roadmap" onToggle={onToggle} />);
    const btn = screen.getByRole('button', { name: 'Thu gọn thanh bên' });
    expect(btn).toHaveAttribute('aria-expanded', 'true');
    fireEvent.click(btn);
    expect(onToggle).toHaveBeenCalledOnce();
  });
  it("khi thu gọn thì nhãn là 'Mở rộng thanh bên'", () => {
    render(<Sidebar {...base} tab="today" collapsed />);
    expect(screen.getByRole('button', { name: 'Mở rộng thanh bên' })).toHaveAttribute(
      'aria-expanded',
      'false'
    );
  });
  it('đánh dấu tab hiện tại bằng aria-current=page', () => {
    render(<Sidebar {...base} tab="roadmap" />);
    expect(screen.getByRole('button', { name: 'Lộ trình' })).toHaveAttribute(
      'aria-current',
      'page'
    );
    expect(screen.getByRole('button', { name: 'Hôm nay' })).not.toHaveAttribute('aria-current');
  });
  it('bấm một tab gọi onTab với đúng tab', () => {
    const onTab = vi.fn();
    render(<Sidebar {...base} tab="today" onTab={onTab} />);
    fireEvent.click(screen.getByRole('button', { name: 'Kiến thức' }));
    expect(onTab).toHaveBeenCalledWith('knowledge');
  });
});
