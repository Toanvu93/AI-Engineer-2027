import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ChipGroup } from '../../../components/ui/ChipGroup';

const OPTIONS = [
  { value: 0, label: 'Tất cả' },
  { value: 1, label: 'Một' },
  { value: 2, label: 'Hai' },
] as const;

describe('ChipGroup', () => {
  it('là một nhóm có nhãn và đánh dấu chip đang chọn bằng aria-pressed', () => {
    render(<ChipGroup label="Lọc" options={OPTIONS} value={1} onChange={() => undefined} />);
    expect(screen.getByRole('group', { name: 'Lọc' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Một' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: 'Hai' })).toHaveAttribute('aria-pressed', 'false');
  });

  it('gọi onChange với đúng giá trị (kể cả số 0) khi bấm', () => {
    const onChange = vi.fn();
    render(<ChipGroup label="Lọc" options={OPTIONS} value={2} onChange={onChange} />);
    fireEvent.click(screen.getByRole('button', { name: 'Tất cả' }));
    expect(onChange).toHaveBeenCalledWith(0);
  });

  it('hỗ trợ giá trị là chuỗi', () => {
    const onChange = vi.fn();
    render(
      <ChipGroup
        label="Loại"
        options={[
          { value: 'a', label: 'A' },
          { value: 'b', label: 'B' },
        ]}
        value="a"
        onChange={onChange}
      />
    );
    fireEvent.click(screen.getByRole('button', { name: 'B' }));
    expect(onChange).toHaveBeenCalledWith('b');
  });
});
