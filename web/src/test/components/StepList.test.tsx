import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import type { Step } from '../../types';
import { StepList } from '../../components/StepList';

const steps: Step[] = [
  'Bước ngắn với `code` nội tuyến.',
  {
    text: 'Cài uv.',
    cmds: [{ label: 'Kiểm tra', code: 'uv --version' }],
    links: [{ t: 'Tài liệu uv', u: 'https://docs.astral.sh/uv/' }],
    note: 'Mở terminal mới sau khi cài.',
  },
];

describe('StepList', () => {
  it('hiện bước dạng chuỗi và bước đầy đủ', () => {
    render(<StepList steps={steps} />);
    expect(screen.getAllByRole('listitem').length).toBeGreaterThanOrEqual(2);
    expect(screen.getByText('Bước ngắn với', { exact: false })).toBeInTheDocument();
    expect(screen.getByText('uv --version')).toBeInTheDocument();
    expect(screen.getByText('Mở terminal mới sau khi cài.')).toBeInTheDocument();
  });

  it('link mở tab mới và có rel an toàn', () => {
    render(<StepList steps={steps} />);
    const a = screen.getByRole('link', { name: 'Tài liệu uv' });
    expect(a).toHaveAttribute('href', 'https://docs.astral.sh/uv/');
    expect(a).toHaveAttribute('target', '_blank');
    expect(a).toHaveAttribute('rel', expect.stringContaining('noopener'));
  });

  it('nút Chép đưa lệnh vào clipboard', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
    render(<StepList steps={steps} />);
    fireEvent.click(screen.getByRole('button', { name: /Chép: Kiểm tra/ }));
    expect(writeText).toHaveBeenCalledWith('uv --version');
    expect(await screen.findByText('Đã chép')).toBeInTheDocument();
  });
});
