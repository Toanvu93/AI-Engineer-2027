interface ProgressBarProps {
  label: string;
  value: number;
  max: number;
}

/** Thanh tiến độ có role `progressbar`; chiều rộng tính theo phần trăm của `value / max`. */
export function ProgressBar({ label, value, max }: ProgressBarProps) {
  const percent = max > 0 ? Math.round((value / max) * 100) : 0;
  return (
    <div
      className="bar"
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
    >
      <div style={{ width: `${String(percent)}%` }} />
    </div>
  );
}
