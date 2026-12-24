import { fireEvent, render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ModalDialog } from '../../../components/ui/ModalDialog';

function dialogOf(container: HTMLElement): HTMLDialogElement {
  const d = container.querySelector('dialog');
  if (!d) {
    throw new Error('không có <dialog>');
  }
  return d;
}

describe('ModalDialog', () => {
  it('mở và đóng theo prop open', () => {
    const { container, rerender } = render(
      <ModalDialog open={false} onClose={() => undefined}>
        nội dung
      </ModalDialog>
    );
    expect(dialogOf(container).open).toBe(false);

    rerender(
      <ModalDialog open onClose={() => undefined}>
        nội dung
      </ModalDialog>
    );
    expect(dialogOf(container).open).toBe(true);

    rerender(
      <ModalDialog open={false} onClose={() => undefined}>
        nội dung
      </ModalDialog>
    );
    expect(dialogOf(container).open).toBe(false);
  });

  it('bấm nền mờ thì đóng và gọi onClose; bấm vào nội dung thì không', () => {
    const onClose = vi.fn();
    const { container, getByText } = render(
      <ModalDialog open onClose={onClose}>
        <p>nội dung</p>
      </ModalDialog>
    );
    fireEvent.click(getByText('nội dung'));
    expect(onClose).not.toHaveBeenCalled();
    expect(dialogOf(container).open).toBe(true);

    fireEvent.click(dialogOf(container));
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(dialogOf(container).open).toBe(false);
  });

  it('truyền class và thuộc tính aria', () => {
    const { container } = render(
      <ModalDialog open={false} onClose={() => undefined} className="player" aria-label="Video">
        x
      </ModalDialog>
    );
    const d = dialogOf(container);
    expect(d).toHaveClass('player');
    expect(d).toHaveAttribute('aria-label', 'Video');
  });
});
