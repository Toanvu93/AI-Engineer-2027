# Chuyển app lộ trình sang React + TypeScript: thiết kế

Ngày: 2026-12-21. Trạng thái: chờ duyệt.

## Mục đích

App theo dõi lộ trình 52 tuần (AI Engineer, hướng Data Engineering) hiện là HTML/CSS/JS thuần (~650 dòng `app.js`, dựng HTML bằng chuỗi, tự gọi `render()`). Chủ dự án muốn chuyển sang React + TypeScript vì hai lý do: (1) **học** React/TS bằng một dự án thật của chính mình, dùng làm portfolio cho mục tiêu AI Engineer 2027; (2) dễ bảo trì hơn, nhất là dữ liệu nhiều (52 tuần) và state (tiến độ, video, đồng bộ).

Chế độ làm việc là **vừa làm vừa học**: Claude chia nhỏ từng bước, giải thích, chủ dự án tự gõ phần cốt lõi, Claude làm phần máy móc (chuyển dữ liệu, cấu hình).

## Mục tiêu

- Tương đương tính năng với bản hiện tại (xem "Bảng đối chiếu tính năng" ở cuối).
- Toàn bộ dữ liệu và logic có kiểu TypeScript (`strict`), logic thuần có test.
- Tiến độ đã lưu của người dùng (localStorage và Supabase) dùng tiếp được, không mất.
- Triển khai tự động lên GitHub Pages bằng GitHub Actions.

## Không làm (non-goals)

- Không thêm tính năng mới trong lúc chuyển (làm sau khi đạt tương đương).
- Không đổi schema Supabase, không đổi giao diện (tái dùng `styles.css`).
- Không dùng Next.js, Redux, thư viện UI, router, thư viện CSS.
- Không làm bản React Native (để sau, có thể dùng lại logic và kiểu dữ liệu).

## Điều làm hỏng dự án dù "chạy được" (anti-goals)

- Mất tiến độ đã tick hoặc video đã lưu của người dùng hiện tại.
- Một bản không học được gì: Claude viết hết, chủ dự án không hiểu code.
- Trang Pages bị trắng sau khi chuyển (sai `base` path).

## Ràng buộc

- Node >= 20 (yêu cầu của Vite).
- Pages phục vụ tại `https://toanvu93.github.io/AI-Engineer-2027/`, nên Vite `base` là `/AI-Engineer-2027/`.
- localStorage key giữ nguyên: `lotrinh-ai-data-v1`. Dạng dữ liệu: `{ done, start, ts, vid }`.
- Supabase: bảng `roadmap_progress` giữ nguyên. Video lưu trong mảng `done` dưới dạng `v<tuần>=<spec>` (ví dụ `v3=v:nLRL_NcnK-4`).
- Chỉ dùng thêm: `react`, `react-dom`, `@supabase/supabase-js`; dev: `vite`, `typescript`, `vitest`, `@testing-library/react`, `jsdom`.

## Các hướng đã cân nhắc

| Hướng | Ưu | Nhược |
|---|---|---|
| A. Giữ JS thuần, chỉ thêm JSDoc/TS check | Không đổi build | Không học React; vẫn tự render bằng tay |
| B. Next.js (static export) | Phổ biến trong tuyển dụng | Nặng, nhiều khái niệm (routing, server) không cần cho app tĩnh |
| **C. Vite + React + TS (chọn)** | Nhẹ, ít khái niệm, đúng cho SPA tĩnh trên Pages, học React cốt lõi | Cần thêm workflow build |

Chọn C. Đây là lựa chọn của Claude, được chủ dự án đồng ý ở bước đề xuất.

## Kiến trúc

SPA một trang. Thư mục `web/` chứa dự án Vite. Dữ liệu tĩnh (`data/`), logic thuần (`lib/`), hook state (`hooks/`), component (`components/`, `views/`). Điều hướng bằng hash (`#today`, `#roadmap`, `#knowledge`, `#resources`) như hiện tại, nên không cần router và Pages không cần cấu hình rewrite.

Việc làm trên nhánh `react-migration`; trang hiện tại trên `main` chạy bình thường cho tới bước chuyển nguồn Pages sang GitHub Actions.

## Bảng đối chiếu tính năng cần đạt

Hôm nay (thẻ tuần tiếp theo + vòng tiến độ, dải 52 ô theo màu giai đoạn, số liệu, tiến độ giai đoạn, lịch học, xóa tiến độ) · Lộ trình (chọn giai đoạn, accordion nhiều thẻ, chi tiết tuần, tick tuần và chủ đề, mục lục bên phải, tiêu chí hoàn thành) · Kiến thức · Tài nguyên (lọc, "Xem ngay") · Video (poster, mốc thời gian, link riêng) · Sidebar thu gọn (nhớ lựa chọn) · Tài khoản (email link, GitHub, menu, đăng xuất) · Đồng bộ Supabase · Tối/sáng theo hệ thống.

## Việc để người làm quyết định

Cấu trúc tên file chi tiết, cách đặt tên hook, và các lựa chọn trình bày nhỏ trong component.
