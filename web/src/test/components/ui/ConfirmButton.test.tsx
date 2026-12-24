import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ConfirmButton } from '../../../components/ui/ConfirmButton';

function setup() {
  const onConfirm = vi.fn();
  render(
    <ConfirmButton
      label="Xóa"
      confirmLabel="Bấm lần nữa để xóa"
      cancelLabel="Giữ lại"
      onConfirm={onConfirm}
    />
  );
  return onConfirm;
}

describe('ConfirmButton', () => {
  it('bấm lần một chỉ hỏi lại, chưa thực hiện', () => {
    const onConfirm = setup();
    fireEvent.click(screen.getByRole('button', { name: 'Xóa' }));
    expect(onConfirm).not.toHaveBeenCalled();
    expect(screen.getByRole('button', { name: 'Bấm lần nữa để xóa' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Xóa' })).not.toBeInTheDocument();
  });

  it('bấm lần hai thì thực hiện một lần rồi quay về nút ban đầu', () => {
    const onConfirm = setup();
    fireEvent.click(screen.getByRole('button', { name: 'Xóa' }));
    fireEvent.click(screen.getByRole('button', { name: 'Bấm lần nữa để xóa' }));
    expect(onConfirm).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('button', { name: 'Xóa' })).toBeInTheDocument();
  });

  it('hủy thì không thực hiện và quay về nút ban đầu', () => {
    const onConfirm = setup();
    fireEvent.click(screen.getByRole('button', { name: 'Xóa' }));
    fireEvent.click(screen.getByRole('button', { name: 'Giữ lại' }));
    expect(onConfirm).not.toHaveBeenCalled();
    expect(screen.getByRole('button', { name: 'Xóa' })).toBeInTheDocument();
  });
});
