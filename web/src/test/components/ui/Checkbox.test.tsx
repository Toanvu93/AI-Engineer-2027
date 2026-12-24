import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Checkbox } from '../../../components/ui/Checkbox';

describe('Checkbox', () => {
  it('hiện trạng thái và có nhãn cho trình đọc màn hình', () => {
    render(<Checkbox checked label="Đã xong" onChange={() => undefined} />);
    expect(screen.getByRole('checkbox', { name: 'Đã xong' })).toBeChecked();
  });

  it('báo giá trị mới (true/false) khi bấm', () => {
    const onChange = vi.fn();
    const { rerender } = render(<Checkbox checked={false} label="Xong" onChange={onChange} />);
    fireEvent.click(screen.getByRole('checkbox', { name: 'Xong' }));
    expect(onChange).toHaveBeenLastCalledWith(true);

    rerender(<Checkbox checked label="Xong" onChange={onChange} />);
    fireEvent.click(screen.getByRole('checkbox', { name: 'Xong' }));
    expect(onChange).toHaveBeenLastCalledWith(false);
  });
});
