interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  /** Nhãn cho trình đọc màn hình (ô tick không có chữ hiển thị). */
  label: string;
}

/** Ô tick tùy biến: input thật được ẩn bằng CSS, `span.box` là hình vẽ. */
export function Checkbox({ checked, onChange, label }: CheckboxProps) {
  return (
    <label className="chk">
      <input
        type="checkbox"
        checked={checked}
        aria-label={label}
        onChange={(e) => {
          onChange(e.target.checked);
        }}
      />
      <span className="box" />
    </label>
  );
}
