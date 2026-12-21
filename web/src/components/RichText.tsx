/** Hiển thị chuỗi có đoạn `mã` giữa hai dấu huyền thành thẻ <code>. Không dùng innerHTML. */
export function RichText({ text }: { text: string }) {
  const parts = text.split(/`([^`]+)`/);
  return <>{parts.map((part, i) => (i % 2 === 1 ? <code key={i}>{part}</code> : part))}</>;
}
