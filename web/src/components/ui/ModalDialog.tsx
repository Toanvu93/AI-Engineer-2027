import { useEffect, useRef, type ReactNode } from 'react';

interface ModalDialogProps {
  open: boolean;
  /** Gọi khi hộp thoại đóng (nút Esc, bấm nền mờ, hoặc `open` chuyển sang false). */
  onClose: () => void;
  className?: string;
  'aria-label'?: string;
  'aria-labelledby'?: string;
  children: ReactNode;
}

/** Hộp thoại modal dùng thẻ `<dialog>` gốc: `open` điều khiển showModal/close, bấm nền mờ để đóng. */
export function ModalDialog({ open, onClose, className, children, ...aria }: ModalDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) {
      return;
    }
    if (open && !d.open) {
      d.showModal();
    }
    if (!open && d.open) {
      d.close();
    }
  }, [open]);

  return (
    <dialog
      ref={ref}
      className={className}
      {...aria}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          e.currentTarget.close();
        }
      }}
    >
      {children}
    </dialog>
  );
}
