# Chuyển sang React + TypeScript: bản tóm tắt từng bước để đối chiếu

Ngày: 2026-12-21. Nhánh: `react-migration` (chưa push, chưa merge vào `main`).

Tài liệu này ghi lại **mình đã làm gì ở mỗi task**, **cách bạn tự kiểm tra**, **chỗ nào khác kế hoạch** và **những gì chưa được kiểm chứng**. Bạn đọc theo thứ tự, chạy các lệnh kiểm tra, rồi đối chiếu với kế hoạch gốc (`2026-12-21-react-ts-migration.md`).

> **Lưu ý trung thực:** kế hoạch ban đầu để bạn tự gõ nhiều phần. Vì bạn bận học, mình đã viết **cả code lẫn test** cho Task 1 đến Task 9 (trừ hai việc cần quyền của bạn, xem mục "Việc còn lại cho bạn"). Mỗi task có thêm mục "Tự gõ lại để học" gợi ý chỗ nào bạn nên viết lại bằng tay.

## Cách kiểm tra nhanh toàn bộ

```bash
git switch react-migration
cd web
npm install
npm test            # 91 test, 16 file
npm run typecheck   # tsc sạch
npm run lint        # eslint sạch
npm run format:check
npm run build       # ra web/dist
npm run dev         # http://localhost:5173/AI-Engineer-2027/
```

Muốn so với bản cũ cạnh nhau: mở thêm một terminal, `cd legacy && python3 -m http.server 8000`, rồi mở `http://localhost:8000`.

## Lịch sử commit (đọc theo thứ tự)

| Commit | Nội dung |
|---|---|
| `7bcfc06` | Tài liệu thiết kế và kế hoạch |
| `a4411f6` | Task 0: khung Vite, Vitest, ESLint, Prettier |
| `facad6a` | Task 1 và 2: kiểu dữ liệu, dữ liệu TS, logic thuần |
| `2118fb1` | Task 3: `useProgress` |
| `31a4b31` | Task 4: Sidebar, Header, điều hướng hash |
| `cf0bac8` | Task 5 và 6: view Lộ trình, accordion, video |
| `b303be3` | Task 7: Hôm nay, Kiến thức, Tài nguyên, PlayerDialog |
| `e0a93d3` | Task 8: Supabase, tài khoản, ghép `App` |
| commit cuối | Task 9: workflow Pages, chuyển app cũ vào `legacy/`, README, tài liệu này |

Dùng `git show <mã> --stat` để xem mỗi commit đụng vào file nào.

---

## Task 0: Khung dự án

**Đã làm:** `npm create vite` (React 19, TypeScript, Vite 8), thêm Vitest + Testing Library + jsdom, ESLint 10 (`strictTypeChecked` + `stylisticTypeChecked`) và Prettier (nháy kép, có `;`, `printWidth` 100), `base: '/AI-Engineer-2027/'`, `strict: true`.

**Học được:** cấu trúc dự án Vite (`index.html` ở gốc `web/`, `src/main.tsx` gắn React vào `#root`), vòng lặp test.

**Khác kế hoạch:**
- TypeScript ghim `~6.0.3` (template dùng TS 7). Lý do: `typescript-eslint` chưa hỗ trợ TS 7.
- Template dùng `oxlint`; mình gỡ đi và dùng ESLint theo yêu cầu của bạn.
- Mình xóa một `package-lock.json` rỗng bị tạo nhầm ở gốc repo.

**Tự gõ lại để học:** bạn đã tự viết smoke test; thử thêm một test cố tình sai để đọc thông báo FAIL.

## Task 1: Kiểu dữ liệu và dữ liệu TypeScript

**Đã làm:** `web/src/types.ts` (12 kiểu), `web/src/data/` (5 file, chuyển bằng script từ `data.js` và `weeks-p*.js`, không sửa chữ), `data.test.ts`.

**Điểm đáng đọc:**
- `PhaseId` là union `1|2|3|4|5` nên `phase: 7` bị báo lỗi lúc gõ.
- `Know = Record<PhaseId | "x", KnowGroup>`: khóa `"x"` là nhóm kỹ năng chung.
- Bật thêm `noUncheckedIndexedAccess`: `WEEK_DETAILS[n]` có kiểu `WeekDetail | undefined`, nên code buộc phải xử lý tuần thiếu chi tiết.

**Kiểm tra:** `npm test -- data` (test: 52 tuần liên tục, giai đoạn phủ kín 1..52, mọi tuần có chi tiết, mọi `refs` trỏ tới chủ đề có thật, mốc video tăng dần).

**Tự gõ lại để học:** viết lại `data.test.ts` mà không nhìn bản của mình.

## Task 2: Logic thuần (TDD)

**Đã làm:** `lib/youtube.ts`, `lib/progress.ts`, `lib/syncCodec.ts` cùng test.

**Điểm đáng đọc:**
- `parseYT` dùng `new URL` trong `try/catch`, trả `string | null`.
- `loadProgress` kiểm tra từng trường nên JSON hỏng hoặc sai dạng thì rơi về trạng thái mới, dữ liệu bản cũ thiếu `vid` vẫn đọc được (Trọng tâm 1 và 2).
- `scheduleInfo` trả về union có thẻ `kind: "pre" | "on"` (kế hoạch ghi dạng khác, mình chọn dạng này vì TypeScript tự thu hẹp kiểu).
- `syncCodec`: video lưu trong mảng `done` dạng `v<tuần>=<spec>`, không đổi schema Supabase.

**Tự gõ lại để học:** `parseYT` và `fmtTime` là hai hàm nhỏ, hợp để bạn viết lại từ test.

## Task 3: `useProgress`

**Đã làm:** `hooks/useProgress.ts` (`useReducer` + ghi `localStorage` trong `useEffect`), `useProgress.test.tsx`.

**Điểm đáng đọc:** reducer là hàm thuần, thời gian (`ts`) được truyền vào action nên reducer dễ test. Hàm `without()` thay cho `delete` động (ESLint cấm `delete obj[key]`). `reset` đặt `ts` mới để bản đám mây cũ không ghi đè.

**Tự gõ lại để học:** viết lại reducer với từng `case`.

## Task 4: Khung giao diện

**Đã làm:** `useHashTab`, `useCollapsed`, `Sidebar`, `Header`, `lib/syncStatus.ts`.

**Điểm đáng đọc:** `useCollapsed` gắn class `side-collapsed` lên `<body>` để tái dùng CSS cũ (animation sidebar giữ nguyên). Trạng thái thu gọn lưu ở `localStorage['lotrinh-side']`.

## Task 5: View Lộ trình

**Đã làm:** `RoadmapView`, `WeekCard`, `WeekDetailPanel`, `MiniCheck`, `CheckRow`, `PhaseChips`, `Rail`, `RichText`.

**Điểm đáng đọc:**
- Trạng thái "tuần nào đang mở" nằm ở `App` (`Set<number>`) và truyền xuống: đây là ví dụ **nâng state lên** (lifting state). Mở được nhiều thẻ cùng lúc, không tự cuộn.
- `RichText` tách chuỗi theo dấu huyền thành `<code>`, **không dùng `dangerouslySetInnerHTML`** (bản cũ dùng `innerHTML` đã escape; bản này an toàn hơn từ gốc).
- Thân thẻ luôn có trong DOM, CSS ẩn bằng `grid-template-rows: 0fr` nên giữ được animation mở/đóng.

**Trọng tâm 5:** test cho tuần không có chi tiết (tuần 999) và mã lạ trong `done`.

## Task 6: Video

**Đã làm:** `VideoSection`, `lib/video.ts` (`defaultVideo`).

**Điểm đáng đọc:** vì React giữ nguyên node `iframe` khi render lại, **không cần** đường tắt `patchDone` như bản cũ để video khỏi tải lại; có test "cùng nút DOM `iframe` sau khi render lại". Đóng thẻ thì dừng video bằng cách đặt lại state ngay trong lúc render.

**Trọng tâm 3:** link sai thì báo lỗi, không lưu.

## Task 7: Hôm nay, Kiến thức, Tài nguyên

**Đã làm:** `TodayView`, `KnowledgeView`, `ResourcesView`, `Ring`, `WeekStrip`, `PlayerDialog`, `lib/know.ts` (`countKnow`).

**Điểm đáng đọc:** `TodayView` nhận `now?: Date` để test cố định ngày. Dải 52 ô tô màu nhạt theo giai đoạn (đã sửa từ bản cũ).

## Task 8: Supabase và tài khoản

**Đã làm:** `lib/mergeRemote.ts`, `lib/supabase.ts`, `hooks/useSupabaseSync.ts`, `AccountMenu`, `LoginDialog`, ghép vào `App`.

**Điểm đáng đọc:**
- `mergeRemote`: bản có `ts` mới hơn thắng, không bao giờ ghi đè dữ liệu mới bằng dữ liệu cũ (Trọng tâm 4, có test).
- `useSupabaseSync` đẩy lên sau 700 ms (debounce), kéo lại khi mở lại tab, dùng `lastSynced` để tránh vòng lặp đẩy-kéo.
- Hộp thoại đăng nhập tự đóng khi đăng nhập xong nhờ ghi lại id người dùng lúc mở (không cần effect đặt state).
- Có hai chỗ để làm vừa ý luật ESLint về React: đặt state trong callback hoặc `setTimeout`, không trong thân effect.

## Task 9: Triển khai

**Đã làm:** `.github/workflows/pages.yml` (lint, typecheck, test, build, upload, deploy), chuyển app cũ vào `legacy/`, viết lại `README.md`.

---

## Bảng đối chiếu tính năng

Kí hiệu: **T** = có test tự động; **V** = mình đã xem ảnh chụp bản build; **—** = chưa kiểm chứng.

| Tính năng | T | V | Ghi chú |
|---|---|---|---|
| Hôm nay: thẻ tuần tiếp theo, vòng tiến độ, bước làm | T | V | |
| Dải 52 ô theo màu giai đoạn | T | V | |
| Số liệu, tiến độ giai đoạn, lịch học, xóa tiến độ (2 lần bấm) | T | V | |
| Lộ trình: chọn giai đoạn, accordion nhiều thẻ, tick | T | V | |
| Mục lục bên phải | T | V | chỉ hiện từ 1280px |
| Chi tiết tuần, tick chủ đề kiến thức | T | V | |
| Kiến thức, tiêu chí giai đoạn | T | — | giao diện chưa xem ảnh |
| Tài nguyên: lọc, "Xem ngay" | T | — | |
| Video: poster, mốc, link riêng | T | — | chưa phát video thật trên bản mới |
| Sidebar thu gọn, nhớ lựa chọn | T | V (mở rộng) | animation chưa xem tận mắt |
| Tài khoản: nút, menu, hộp thoại | T | — | chưa đăng nhập thật |
| Đồng bộ Supabase | T (phần quyết định) | — | **chưa thử với Supabase thật** |
| Tối/sáng theo hệ thống | — | V (mobile, tối) | CSS dùng lại nguyên |
| Tiến độ bản cũ dùng tiếp | T | — | test `App` với dữ liệu cũ |

## Bạn nên tự kiểm tra bằng mắt (theo thứ tự)

1. `npm run dev`, mở trang. Tick vài tuần, tải lại, tiến độ còn.
2. Mở bản cũ ở `localhost:8000` (trình duyệt khác hoặc cổng khác nên localStorage khác). Tick tuần trên bản cũ, rồi dán dữ liệu `lotrinh-ai-data-v1` từ DevTools (Application, Local Storage) sang `localhost:5173` để xác nhận bản mới đọc được.
3. Tab Lộ trình: mở nhiều thẻ, bấm video và các mốc CS50P, dán một link YouTube riêng.
4. Thu gọn và mở sidebar, xem animation.
5. Đăng nhập (xem mục dưới), tick một tuần, mở thiết bị khác cùng tài khoản.
6. Thu nhỏ cửa sổ (hoặc dùng DevTools chế độ điện thoại) xem bố cục mobile.

## Việc còn lại cho bạn

1. **Supabase Redirect URLs:** thêm `http://localhost:5173/AI-Engineer-2027/` (địa chỉ cũ `localhost:8000` không còn khớp với bản mới). Site URL production giữ nguyên.
2. **Đổi nguồn Pages:** Settings, Pages, Source chọn **GitHub Actions** (mình không có quyền).
3. **Tạo Pull Request** `react-migration` vào `main`, đọc diff, merge. Theo dõi tab Actions.
4. **Kiểm tra bản thật** tại `https://toanvu93.github.io/AI-Engineer-2027/` (tải lại cứng).
5. Nếu lỗi: `git revert` commit merge, đổi nguồn Pages về "Deploy from a branch".

## Rủi ro và điều chưa kiểm chứng

- **Workflow chưa từng chạy.** Các phiên bản action (`checkout@v4`, `setup-node@v4`, `upload-pages-artifact@v3`, `deploy-pages@v4`) là bản mình biết, mình chưa kiểm tra có bản mới hơn vào 2026 không. Nếu Actions báo thiếu hoặc lỗi, đó là chỗ đầu tiên cần xem.
- **Đồng bộ Supabase thật chưa thử.** Chỉ phần quyết định (`mergeRemote`) có test; phần gọi mạng, đăng nhập email/GitHub, chuyển hướng PKCE chưa chạy thật trên bản mới.
- **Kích thước bundle:** `index-*.js` 588 kB (178 kB nén gzip), Vite cảnh báo vượt 500 kB. Phần lớn là dữ liệu 52 tuần và Supabase. Chưa tối ưu; hướng xử lý sau: tải dữ liệu chi tiết tuần bằng `import()` khi mở tab Lộ trình.
- **Chưa xem tận mắt:** animation sidebar, bố cục mobile của bản React (CSS giống bản cũ nên ít rủi ro).
- **Nội dung 52 tuần** do agent viết, mình mới kiểm tra cấu trúc, chưa kiểm tra độ chính xác kỹ thuật.

## Việc nên làm sau khi merge (không nằm trong kế hoạch này)

- Tách `weekDetails` bằng `import()` để giảm bundle.
- Thêm test giao diện cho `KnowledgeView`.
- Thêm test end-to-end bằng Playwright cho luồng đăng nhập và đồng bộ (cần tài khoản Supabase thử).
- Gắn mốc thời gian cho các tuần khác trong video CS50P (Lecture 7 và 8 hiện chưa có tuần nào dùng).
