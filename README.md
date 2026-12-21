# Lộ trình AI và Data

Web app theo dõi lộ trình học 52 tuần (AI Engineer, hướng Data Engineering). HTML, CSS và JavaScript thuần, không cần build.

## Chạy trên máy

1. Mở thư mục này bằng VS Code.
2. Cài extension Live Server, bấm chuột phải `index.html` và chọn "Open with Live Server".
   Hoặc chạy `python3 -m http.server 8000` trong thư mục này rồi mở http://localhost:8000.

Khi chạy ngoài Claude, tiến độ chỉ lưu trong trình duyệt (localStorage); phần đồng bộ theo tài khoản chỉ hoạt động trong bản trên claude.ai.

## Cấu trúc

- `index.html`: khung trang và thanh tab dưới.
- `styles.css`: giao diện, màu theo giai đoạn, chế độ sáng/tối.
- `data.js`: toàn bộ nội dung (52 tuần, kiến thức, kỹ năng, tài nguyên). Sửa nội dung ở đây.
- `app.js`: logic, trạng thái, lưu tiến độ.
