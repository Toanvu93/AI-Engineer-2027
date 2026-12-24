import { useState } from 'react';
import { Button } from './Button';

interface ConfirmButtonProps {
  label: string;
  confirmLabel: string;
  cancelLabel: string;
  onConfirm: () => void;
}

/** Nút hai bước cho thao tác nguy hiểm: bấm lần một để hỏi lại, lần hai mới thực hiện. */
export function ConfirmButton({ label, confirmLabel, cancelLabel, onConfirm }: ConfirmButtonProps) {
  const [asking, setAsking] = useState(false);

  if (!asking) {
    return (
      <Button
        variant="ghost"
        onClick={() => {
          setAsking(true);
        }}
      >
        {label}
      </Button>
    );
  }
  return (
    <>
      <Button
        variant="warn"
        onClick={() => {
          onConfirm();
          setAsking(false);
        }}
      >
        {confirmLabel}
      </Button>
      <Button
        variant="ghost"
        onClick={() => {
          setAsking(false);
        }}
      >
        {cancelLabel}
      </Button>
    </>
  );
}
