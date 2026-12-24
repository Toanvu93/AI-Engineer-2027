import { fireEvent, render, screen } from '@testing-library/react';
import { useRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { useDismiss } from '../../hooks/useDismiss';

function Harness({ open, onDismiss }: { open: boolean; onDismiss: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useDismiss(open, ref, onDismiss);
  return (
    <div>
      <div ref={ref}>
        <button type="button">trong</button>
      </div>
      <button type="button">ngoài</button>
    </div>
  );
}

describe('useDismiss', () => {
  it('đóng khi nhấn Escape', () => {
    const onDismiss = vi.fn();
    render(<Harness open onDismiss={onDismiss} />);
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });

  it('đóng khi bấm ra ngoài, không đóng khi bấm bên trong', () => {
    const onDismiss = vi.fn();
    render(<Harness open onDismiss={onDismiss} />);
    fireEvent.click(screen.getByText('trong'));
    expect(onDismiss).not.toHaveBeenCalled();
    fireEvent.click(screen.getByText('ngoài'));
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });

  it('không làm gì khi đang đóng', () => {
    const onDismiss = vi.fn();
    render(<Harness open={false} onDismiss={onDismiss} />);
    fireEvent.keyDown(document, { key: 'Escape' });
    fireEvent.click(screen.getByText('ngoài'));
    expect(onDismiss).not.toHaveBeenCalled();
  });
});
