# Lộ trình AI và Data

Web app theo dõi lộ trình học 52 tuần (AI Engineer, hướng Data Engineering): tick từng tuần, chủ đề và kỹ năng, xem hướng dẫn chi tiết, video và tài nguyên theo giai đoạn. Viết bằng Vite, React và TypeScript. Tiến độ lưu trong trình duyệt (localStorage) và đồng bộ qua Supabase khi đăng nhập.

Trang chạy tại https://toanvu93.github.io/AI-Engineer-2027/

## Chạy trên máy

Cần Node 20 trở lên.

```bash
cd web
npm install
npm run dev        # http://localhost:5173/AI-Engineer-2027/
```

Các lệnh khác (trong `web/`): `npm test`, `npm run lint`, `npm run typecheck`, `npm run format`, `npm run build`.

Đăng nhập khi chạy trên máy: thêm `http://localhost:5173/AI-Engineer-2027/` vào Authentication, URL Configuration, Redirect URLs của dự án Supabase.

## Cấu trúc

- `web/src/types.ts`: kiểu dữ liệu dùng chung.
- `web/src/data/`: nội dung lộ trình (giai đoạn, 52 tuần, chi tiết từng tuần, kiến thức, tài nguyên, mốc video).
- `web/src/lib/`: logic thuần có test (tiến độ, link YouTube, mã hóa đồng bộ, gộp dữ liệu đám mây).
- `web/src/hooks/`: state (`useProgress`, `useSupabaseSync`, `useHashTab`, `useCollapsed`).
- `web/src/components/`, `web/src/views/`: giao diện.
- `supabase/schema.sql`: bảng `roadmap_progress` và chính sách bảo mật theo từng người dùng (chạy một lần trong SQL Editor của Supabase).
- `legacy/`: bản cũ viết bằng HTML/CSS/JS thuần, giữ lại để đối chiếu. Chạy bằng `python3 -m http.server 8000` trong thư mục `legacy/`.
- `docs/superpowers/`: thiết kế và kế hoạch chuyển sang React và TypeScript.

## Triển khai

Push vào `main` thì GitHub Actions (`.github/workflows/pages.yml`) chạy lint, typecheck, test, build rồi đưa `web/dist` lên GitHub Pages. Nguồn Pages trong Settings phải là **GitHub Actions**.
