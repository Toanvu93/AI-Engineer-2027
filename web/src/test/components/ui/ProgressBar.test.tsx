import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ProgressBar } from '../../../components/ui/ProgressBar';

describe('ProgressBar', () => {
  it('công bố giá trị cho trình đọc màn hình và đặt chiều rộng theo phần trăm', () => {
    render(<ProgressBar label="Giai đoạn 1" value={3} max={12} />);
    const bar = screen.getByRole('progressbar', { name: 'Giai đoạn 1' });
    expect(bar).toHaveAttribute('aria-valuenow', '3');
    expect(bar).toHaveAttribute('aria-valuemax', '12');
    expect(bar.firstElementChild).toHaveStyle({ width: '25%' });
  });

  it('max bằng 0 không gây chia cho 0', () => {
    render(<ProgressBar label="Trống" value={0} max={0} />);
    expect(screen.getByRole('progressbar').firstElementChild).toHaveStyle({ width: '0%' });
  });
});
