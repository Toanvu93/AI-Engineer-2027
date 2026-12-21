# Chuyển sang React + TypeScript: kế hoạch thực hiện

> **Dành cho người thực hiện:** chế độ **vừa làm vừa học** (đã được chủ dự án chọn). Mỗi task có dòng "Bạn gõ" và "Claude làm". Claude giải thích trước khi bạn gõ, không gõ hộ phần "Bạn gõ" trừ khi bạn bảo. Steps dùng checkbox (`- [ ]`).

**Mục tiêu:** Viết lại app lộ trình 52 tuần bằng Vite + React + TypeScript, tương đương tính năng bản hiện tại, tiến độ cũ dùng tiếp được, tự triển khai lên GitHub Pages.

**Kiến trúc:** SPA một trang trong `web/`. Dữ liệu tĩnh có kiểu (`data/`), logic thuần có test (`lib/`), hook giữ state (`hooks/`), component và view (`components/`, `views/`). Điều hướng bằng hash. Tái dùng `styles.css` nguyên bản.

**Tech stack:** Vite, React 18+, TypeScript `strict`, Vitest, Testing Library (`@testing-library/react`, `jsdom`), `@supabase/supabase-js`.

**Thiết kế:** `docs/superpowers/specs/2026-12-21-react-ts-migration-design.md`

## Ràng buộc chung

- Node >= 20. TypeScript `"strict": true`, không dùng `any`.
- Vite `base` = `/AI-Engineer-2027/`.
- localStorage key = `lotrinh-ai-data-v1`; dạng `{ done: Record<string, 1>, start: string, ts: number, vid: Record<string, string> }`.
- Supabase bảng `roadmap_progress` giữ nguyên (`user_id`, `done` jsonb mảng chuỗi, `start_date`, `ts`). Video lưu trong `done` dạng `v<tuần>=<spec>`, spec khớp `^[vl]:[A-Za-z0-9_-]+$`.
- Spec video: `v:<11 ký tự>` hoặc `l:<list id>`. Nhúng bằng `youtube-nocookie.com`.
- Chữ trên giao diện giữ nguyên tiếng Việt như bản hiện tại. Không thêm thư viện runtime ngoài `react`, `react-dom`, `@supabase/supabase-js`.
- Làm trên nhánh `react-migration`. Không đụng `main` cho tới Task 9.
- Mỗi task kết thúc bằng `npm test` xanh, `npm run typecheck` sạch, `npm run lint` sạch, `npm run format:check` sạch và một commit.
- TypeScript ghim `~6.0` vì `typescript-eslint` chưa hỗ trợ TypeScript 7. Prettier: dấu nháy kép, có dấu chấm phẩy, `printWidth` 100. `src/styles.css` không qua Prettier (giữ nguyên bản để đối chiếu với `styles.css` gốc).

## Trọng tâm review

Các tình huống mà spec ngầm yêu cầu nhưng dễ bị bỏ sót, mỗi dòng có test ở task sở hữu:

1. **Tiến độ cũ không mất:** localStorage bản cũ (`{done, start, ts, vid}`, có thể thiếu `vid`) phải đọc được. Test ở Task 2.
2. **localStorage hỏng:** chuỗi JSON lỗi hoặc sai dạng thì rơi về trạng thái mới, không văng lỗi. Task 2.
3. **Link YouTube sai:** không phải YouTube, thiếu id, id sai độ dài thì báo lỗi gọn và không lưu. Task 2 và Task 6.
4. **Bản trên đám mây cũ hơn:** không được ghi đè dữ liệu mới hơn trên máy. Task 8.
5. **Tuần không có chi tiết hoặc id lạ trong `done`:** không văng lỗi, id lạ bị bỏ qua khi đếm. Task 1 và Task 5.

---

### Task 0: Khởi tạo dự án Vite + React + TS

**Học:** cấu trúc một dự án Vite, `tsconfig` strict, dev server, Vitest.

**Files:**

- Create: `web/` (qua `npm create vite@latest web -- --template react-ts`), `web/vite.config.ts`, `web/src/styles.css` (sao chép từ `styles.css` ở gốc)
- Modify: `web/tsconfig.app.json` (bật `strict`), `web/package.json` (script `test`)

**Interfaces:**

- Produces: lệnh `npm run dev`, `npm test`, `npm run build` chạy được trong `web/`.

- [ ] **Step 1: Tạo nhánh và kiểm tra môi trường.** `git switch -b react-migration`; `node -v` phải >= 20 (nếu thấp hơn, dùng `nvm install 20`). Claude làm.
- [ ] **Step 2: Tạo dự án.** `npm create vite@latest web -- --template react-ts`, rồi `cd web && npm install`. Claude làm, bạn quan sát cấu trúc thư mục.
- [ ] **Step 3: Thêm Vitest và Testing Library.** `npm i -D vitest jsdom @testing-library/react @testing-library/jest-dom`. Cấu hình `test.environment = 'jsdom'` trong `vite.config.ts`, đặt `base: '/AI-Engineer-2027/'`. Claude làm.
- [ ] **Step 4: Bạn gõ** một test thử `src/smoke.test.ts` kiểm tra `1 + 1 === 2`, chạy `npm test`, thấy PASS. Mục đích: hiểu vòng lặp test.
- [ ] **Step 5: Sao chép `styles.css`** vào `web/src/styles.css`, import trong `main.tsx`; xóa CSS mặc định của template. Chạy `npm run dev`, mở trang thấy nền đúng màu.
- [ ] **Step 6: Commit** `chore: scaffold vite react-ts app`.

---

### Task 1: Kiểu dữ liệu và chuyển dữ liệu tĩnh sang TypeScript

**Học:** `interface`, union type, `readonly`, `Record`, kiểm tra dữ liệu bằng kiểu.

**Files:**

- Create: `web/src/types.ts`, `web/src/data/roadmap.ts`, `web/src/data/know.ts`, `web/src/data/resources.ts`, `web/src/data/weekDetails.ts`, `web/src/data/videoChapters.ts`
- Test: `web/src/data/data.test.ts`

**Interfaces:**

- Produces (trong `types.ts`):
  - `PhaseId = 1 | 2 | 3 | 4 | 5`
  - `Phase { id: PhaseId; name: string; sub: string; weeks: readonly [number, number]; project: string; criteria: readonly string[] }`
  - `Week { w: number; t: string; d: string; opt?: boolean }`
  - `KnowTopic { n: string; c: string; q: string }`, `KnowGroup { topics: readonly KnowTopic[]; skills: readonly string[] }`, `Know = Record<PhaseId | 'x', KnowGroup>`
  - `ResourceKind = 'repo' | 'course' | 'video' | 'doc' | 'book'`, `Resource { kind: ResourceKind; t: string; u: string; n: string; p: readonly PhaseId[] }`
  - `WeekDetail { goal: string; learn: readonly { t: string; b: string }[]; refs: readonly string[]; steps: readonly string[]; out: string }`
  - `VideoChapter { t: string; s: number }`, `WeekVideo { spec: string; title: string; chapters: readonly VideoChapter[] }`
- Produces (trong `data/`): `ROADMAP: { start: string; phases: readonly Phase[]; weeks: readonly Week[] }`, `KNOW: Know`, `RESOURCES: readonly Resource[]`, `WEEK_DETAILS: Readonly<Record<number, WeekDetail>>`, `VIDEO_CHAPTERS: Readonly<Record<number, WeekVideo>>`.

- [ ] **Step 1: Bạn gõ `types.ts`** theo khối Interfaces. Claude giải thích vì sao `PhaseId` là union chứ không phải `number`.
- [ ] **Step 2: Claude chuyển dữ liệu** từ `data.js` và `weeks-p1..p5.js` sang các module trong `data/` bằng script (chỉ chuyển nội dung, không sửa chữ). Gán kiểu để trình biên dịch kiểm tra.
- [ ] **Step 3: Bạn gõ `data.test.ts`** với các khẳng định:
  - `ROADMAP.weeks.length === 52` và `weeks[i].w === i + 1`
  - các `phases[].weeks` phủ liền mạch 1..52 không chồng lấn
  - mọi tuần có trong `WEEK_DETAILS`; mọi `refs` khớp `^k([1-5])-(\d+)$` và trỏ tới `KNOW[phase].topics[index]` có thật
  - mọi `VIDEO_CHAPTERS[w].chapters` có `s` tăng dần và `spec` khớp `^[vl]:[A-Za-z0-9_-]+$`
- [ ] **Step 4: Chạy** `npm test` (PASS) và `npx tsc --noEmit` (sạch).
- [ ] **Step 5: Commit** `feat: typed roadmap data`.

---

### Task 2: Logic thuần có test (TDD)

**Học:** viết test trước, `null` và union, tách logic khỏi giao diện.

**Files:**

- Create: `web/src/lib/youtube.ts`, `web/src/lib/progress.ts`, `web/src/lib/syncCodec.ts`
- Test: `web/src/lib/youtube.test.ts`, `web/src/lib/progress.test.ts`, `web/src/lib/syncCodec.test.ts`

**Interfaces:**

- Produces:
  - `parseYT(url: string): string | null`; `embedUrl(spec: string, autoplay?: boolean, start?: number): string`; `fmtTime(sec: number): string`
  - `type Progress = { done: Record<string, 1>; start: string; ts: number; vid: Record<string, string> }`
  - `freshProgress(start: string): Progress`; `loadProgress(raw: string | null, start: string): Progress`
  - `nextWeek(p: Progress, total: number): number` (0 nếu xong hết); `countWeeks(p: Progress, range: readonly [number, number]): number`; `scheduleInfo(p: Progress, now: Date, total: number, next: number)`
  - `encodeDone(p: Progress): string[]`; `decodeDone(list: readonly string[]): { done: Record<string, 1>; vid: Record<string, string> }`

- [ ] **Step 1: Bạn gõ test `youtube.test.ts`** (chạy thấy FAIL):
  - `parseYT('https://www.youtube.com/watch?v=nLRL_NcnK-4') === 'v:nLRL_NcnK-4'`
  - `parseYT('https://youtu.be/nLRL_NcnK-4') === 'v:nLRL_NcnK-4'`
  - `parseYT('https://www.youtube.com/playlist?list=PL3MmuxUbc_hJed7dXYoJw8DoCuVHhGEQb') === 'l:PL3MmuxUbc_hJed7dXYoJw8DoCuVHhGEQb'`
  - `parseYT('https://example.com/watch?v=nLRL_NcnK-4') === null`; `parseYT('khong phai link') === null`; `parseYT('https://youtu.be/ngan') === null`
  - `fmtTime(288) === '4:48'`, `fmtTime(6624) === '1:50:24'`
  - `embedUrl('v:abc_DEF-123', true, 90)` chứa `youtube-nocookie.com/embed/abc_DEF-123`, `autoplay=1`, `start=90`
- [ ] **Step 2: Chạy test để thấy FAIL**, rồi bạn gõ `youtube.ts` cho PASS. Claude gợi ý dùng `new URL` trong `try/catch`.
- [ ] **Step 3: Bạn gõ test `progress.test.ts`** (Trọng tâm 1 và 2):
  - `loadProgress(null, '2027-01-04')` bằng `freshProgress('2027-01-04')`
  - `loadProgress('{"done":{"w1":1},"start":"2027-01-04","ts":5}', x).vid` là `{}` (bản cũ thiếu `vid`)
  - `loadProgress('{hong', x)` và `loadProgress('{"khac":1}', x)` trả về `freshProgress(x)`
  - `nextWeek` với `done = {w1, w2}` là 3; với `done` rỗng là 1; với đủ 52 tuần là 0; id lạ như `done = {zzz: 1}` vẫn là 1
- [ ] **Step 4: Bạn gõ `progress.ts`**; Claude hỗ trợ `scheduleInfo` (trả `{ pre: true; days: number } | { cur: number; diff: number } | null`).
- [ ] **Step 5: Test `syncCodec.test.ts`** và cài đặt:
  - `decodeDone(['w1', 'k1-0', 'v3=v:nLRL_NcnK-4'])` trả `{ done: { w1: 1, 'k1-0': 1 }, vid: { '3': 'v:nLRL_NcnK-4' } }`
  - `encodeDone` là phép ngược của `decodeDone` (round-trip)
  - mục `v3=khong-hop-le` bị bỏ qua, không văng lỗi
- [ ] **Step 6: Chạy** `npm test`, `npx tsc --noEmit`; **Commit** `feat: pure progress, youtube and sync-codec logic`.

---

### Task 3: Hook giữ state tiến độ

**Học:** `useReducer`, `useEffect`, custom hook, lưu localStorage.

**Files:**

- Create: `web/src/hooks/useProgress.ts`
- Test: `web/src/hooks/useProgress.test.tsx`

**Interfaces:**

- Consumes: `Progress`, `freshProgress`, `loadProgress` (Task 2).
- Produces: `useProgress(startDefault: string): { progress: Progress; setDone(id: string, v: boolean): void; setStart(date: string): void; setVideo(week: number, spec: string | null): void; reset(): void; replace(p: Progress): void }`. Mọi thay đổi đặt `ts = Date.now()` và ghi `localStorage['lotrinh-ai-data-v1']`; `replace` giữ nguyên `ts` được truyền vào.

- [ ] **Step 1: Bạn gõ test** (dùng `renderHook`, `act`):
  - `setDone('w1', true)` làm `progress.done.w1 === 1` và `ts > 0`; `setDone('w1', false)` xóa khóa
  - sau `setDone`, `JSON.parse(localStorage.getItem('lotrinh-ai-data-v1')!).done.w1 === 1`
  - `setVideo(3, 'v:nLRL_NcnK-4')` rồi `setVideo(3, null)` xóa `vid['3']`
  - `reset()` trả về trạng thái mới nhưng `ts` mới
- [ ] **Step 2: Chạy để thấy FAIL.**
- [ ] **Step 3: Bạn gõ `useProgress.ts`** bằng `useReducer`; Claude giải thích vì sao ghi localStorage nằm trong `useEffect`.
- [ ] **Step 4: Chạy** test, `tsc`; **Commit** `feat: useProgress hook`.

---

### Task 4: Khung giao diện: Sidebar và điều hướng hash

**Học:** component, props, state điều khiển, `useEffect` với sự kiện trình duyệt.

**Files:**

- Create: `web/src/hooks/useHashTab.ts`, `web/src/components/Sidebar.tsx`, `web/src/components/Header.tsx`; Modify: `web/src/App.tsx`
- Test: `web/src/components/Sidebar.test.tsx`, `web/src/hooks/useHashTab.test.tsx`

**Interfaces:**

- Produces: `type Tab = 'today' | 'roadmap' | 'knowledge' | 'resources'`; `useHashTab(): [Tab, (t: Tab) => void]` (đọc và ghi `location.hash`, mặc định `today`); `Sidebar({ tab, onTab, collapsed, onToggle, account }: SidebarProps)` với `account: React.ReactNode`. Trạng thái thu gọn lưu ở `localStorage['lotrinh-side']` (`'1'` là thu gọn), bọc trong `useCollapsed(): [boolean, () => void]`.

- [ ] **Step 1: Test:**
  - `useHashTab` đọc `#roadmap` ra `'roadmap'`; hash lạ ra `'today'`; gọi `setTab('knowledge')` đặt `location.hash === '#knowledge'`
  - `Sidebar` có nút `aria-label="Thu gọn thanh bên"` với `aria-expanded="true"`; bấm gọi `onToggle`; khi `collapsed` thì `aria-label` là `"Mở rộng thanh bên"`
  - tab hiện tại có `aria-current="page"`
- [ ] **Step 2: Bạn gõ** `useHashTab`, `useCollapsed`, `Sidebar`; Claude viết `Header` và nối trong `App.tsx` (có class `side-collapsed` trên `body`).
- [ ] **Step 3: Chạy** `npm run dev`, kiểm tra bằng mắt: thu gọn mượt, tải lại vẫn nhớ. **Commit** `feat: sidebar and hash navigation`.

---

### Task 5: View Lộ trình (accordion, mục lục, tick)

**Học:** render danh sách với `key`, nâng state lên (lifting state), `Set` trong state.

**Files:**

- Create: `web/src/views/RoadmapView.tsx`, `web/src/components/WeekCard.tsx`, `web/src/components/WeekDetailPanel.tsx`, `web/src/components/MiniCheck.tsx`, `web/src/components/Rail.tsx`
- Test: `web/src/components/WeekCard.test.tsx`, `web/src/views/RoadmapView.test.tsx`

**Interfaces:**

- Consumes: `ROADMAP`, `KNOW`, `WEEK_DETAILS`, `Progress`.
- Produces: `WeekCard({ week, phase, done, open, onToggleOpen, onToggleDone, children })`; `RoadmapView({ progress, setDone, openWeeks, setOpenWeeks })` với `openWeeks: ReadonlySet<number>`. Mở nhiều thẻ cùng lúc; khởi tạo mở sẵn tuần tiếp theo; việc mở hoặc đóng không cuộn trang.

- [ ] **Step 1: Bạn gõ test:**
  - bấm tiêu đề tuần 2 đổi `aria-expanded` của nó sang `"true"` mà tuần 1 vẫn `"true"` (mở nhiều thẻ)
  - bấm ô tick tuần 1 gọi `onToggleDone('w1', true)`
  - tuần không có trong `WEEK_DETAILS` (cho bằng dữ liệu giả) vẫn render tiêu đề, không văng lỗi (Trọng tâm 5)
  - `done = {zzz: 1}` không làm đếm `"0/12 xong"` sai
- [ ] **Step 2: Bạn gõ `WeekCard` và `RoadmapView`**; Claude viết `WeekDetailPanel`, `MiniCheck`, `Rail` theo markup và class CSS đã có.
- [ ] **Step 3: Kiểm tra bằng mắt** ở 1440px và 390px: tràn chữ, accordion mượt, mục lục. **Commit** `feat: roadmap view with multi-open accordion`.

---

### Task 6: Video (poster, mốc thời gian, link riêng, hộp thoại)

**Học:** `useRef`, phần tử `<dialog>`, vì sao React giữ `iframe` không bị tải lại.

**Files:**

- Create: `web/src/components/VideoSection.tsx`, `web/src/components/PlayerDialog.tsx`
- Test: `web/src/components/VideoSection.test.tsx`

**Interfaces:**

- Consumes: `parseYT`, `embedUrl`, `fmtTime`, `VIDEO_CHAPTERS`, `RESOURCES`.
- Produces: `VideoSection({ week, phase, customSpec, onSave(spec: string): void, onRemove(): void })`; `PlayerDialog({ spec, title, onClose })`. Video mặc định theo thứ tự: link riêng của tuần, `VIDEO_CHAPTERS[week]`, rồi video đầu tiên trong `RESOURCES` thuộc giai đoạn (kind `video`, link YouTube hợp lệ).

- [ ] **Step 1: Bạn gõ test:**
  - bấm poster thì có `iframe` với `src` chứa `youtube-nocookie.com/embed/nLRL_NcnK-4` (tuần 2 có mốc)
  - bấm mốc "Lecture 2" thì `src` chứa `start=9983`
  - nhập `khong phai link` rồi **Lưu**: hiện thông báo lỗi, `onSave` không được gọi (Trọng tâm 3)
  - nhập `https://youtu.be/nLRL_NcnK-4` rồi **Lưu**: `onSave('v:nLRL_NcnK-4')`
  - sau khi phát, render lại với `props` khác (giả lập tick tuần) thì **cùng nút DOM `iframe`** vẫn còn (không remount)
- [ ] **Step 2: Bạn gõ `VideoSection`**; Claude viết `PlayerDialog` (`showModal`, đóng khi bấm nền).
- [ ] **Step 3: Kiểm tra bằng mắt** phát video thật. **Commit** `feat: video section with chapters and custom links`.

---

### Task 7: View Hôm nay, Kiến thức, Tài nguyên

**Học:** dẫn xuất dữ liệu (derived state), lọc danh sách, SVG trong JSX.

**Files:**

- Create: `web/src/views/TodayView.tsx`, `web/src/views/KnowledgeView.tsx`, `web/src/views/ResourcesView.tsx`, `web/src/components/Ring.tsx`, `web/src/components/WeekStrip.tsx`
- Test: `web/src/views/TodayView.test.tsx`, `web/src/views/ResourcesView.test.tsx`

**Interfaces:**

- Produces: `TodayView({ progress, setDone, setStart, reset, onOpenWeek(w: number): void })`; `KnowledgeView({ progress, setDone })`; `ResourcesView({ onWatch(spec: string, title: string): void })`.

- [ ] **Step 1: Test:**
  - `TodayView` với tiến độ rỗng hiện "Tuần 1" và vòng `0%`; với `w1..w3` hiện "Tuần 4"
  - bấm "Đánh dấu xong tuần này" gọi `setDone('w1', true)`
  - `WeekStrip` có 52 nút; nút tuần xong có class `on`; nút tuần tiếp theo có class `next`
  - `ResourcesView` lọc theo loại "Video" chỉ còn mục `kind === 'video'`; mục YouTube có nút **Xem ngay** gọi `onWatch`
  - **Xóa tiến độ** cần bấm hai lần mới gọi `reset`
- [ ] **Step 2: Bạn gõ** `Ring`, `WeekStrip`, `TodayView`; Claude viết `KnowledgeView`, `ResourcesView`.
- [ ] **Step 3: Chạy** test; **Commit** `feat: today, knowledge and resources views`.

---

### Task 8: Đồng bộ Supabase và tài khoản

**Học:** `useEffect` bất đồng bộ và dọn dẹp, mock ở ranh giới, lắng nghe trạng thái đăng nhập.

**Files:**

- Create: `web/src/lib/mergeRemote.ts`, `web/src/lib/supabase.ts`, `web/src/hooks/useSupabaseSync.ts`, `web/src/components/AccountMenu.tsx`, `web/src/components/LoginDialog.tsx`
- Test: `web/src/lib/mergeRemote.test.ts`, `web/src/components/AccountMenu.test.tsx`

**Interfaces:**

- Consumes: `Progress`, `encodeDone`, `decodeDone`, `useProgress().replace`.
- Produces:
  - `mergeRemote(local: Progress, remote: { done: string[]; start_date: string; ts: number } | null): { action: 'adopt-remote'; next: Progress } | { action: 'push-local' } | { action: 'none' }`
  - `useSupabaseSync(progress, replace): { status: 'local' | 'login' | 'saving' | 'cloud' | 'error'; user: { id: string; email: string; name: string } | null; signInEmail(email: string): Promise<string | null>; signInGithub(): Promise<void>; signOut(): Promise<void> }`
  - Hằng số: URL `https://jwqtfvfdfpvgimoxopvg.supabase.co` và khóa công khai (publishable key) giữ như trong `app.js` hiện tại; PKCE, `persistSession`, `detectSessionInUrl`.

- [ ] **Step 1: Bạn gõ test `mergeRemote.test.ts`** (Trọng tâm 4):
  - remote `null` và local có dữ liệu (`ts > 0`) là `push-local`
  - `remote.ts > local.ts` là `adopt-remote`, và `next.vid` được giải mã từ `v3=...`
  - `remote.ts < local.ts` là `push-local` (không ghi đè); bằng nhau là `none`
  - remote `null` và local rỗng (`ts = 0`) là `none`
- [ ] **Step 2: Bạn gõ `mergeRemote.ts`.**
- [ ] **Step 3: Claude viết** `supabase.ts`, `useSupabaseSync` (đẩy sau 700 ms bằng debounce, kéo lại khi tab hiện lại), `AccountMenu`, `LoginDialog`. Test `AccountMenu`: chưa đăng nhập hiện "Đăng nhập"; đã đăng nhập hiện tên, email và "Đăng xuất" sau khi bấm; `Escape` đóng menu.
- [ ] **Step 4: Kiểm tra thật:** đăng nhập bằng email trên `localhost:5173` (cần thêm `http://localhost:5173` vào Redirect URLs của Supabase), tick vài tuần, mở trình duyệt khác cùng tài khoản thấy tiến độ. **Commit** `feat: supabase sync and account menu`.

---

### Task 9: Chuyển Pages sang GitHub Actions và dọn dẹp

**Học:** CI/CD cơ bản với GitHub Actions, triển khai Pages, đúng nội dung phần giai đoạn 4 của lộ trình.

**Files:**

- Create: `.github/workflows/pages.yml`
- Modify: `README.md` (cách chạy mới); di chuyển các file cũ (`index.html`, `app.js`, `data.js`, `weeks-p*.js`, `styles.css`) vào `legacy/`

**Interfaces:**

- Consumes: `web/` build ra `web/dist`.

- [ ] **Step 1: Claude viết workflow** chạy khi push vào `main`: `actions/checkout`, `actions/setup-node` (Node 20, cache npm), `npm ci` và `npm run build` trong `web/`, `actions/upload-pages-artifact` (path `web/dist`), `actions/deploy-pages`; quyền `pages: write`, `id-token: write`. Bạn đọc từng dòng và Claude giải thích.
- [ ] **Step 2: Chạy** `npm run build && npx vite preview` trong `web/`, mở `http://localhost:4173/AI-Engineer-2027/`, xác nhận trang không trắng và không có tài nguyên 404 (Anti-goal: trang trắng).
- [ ] **Step 3: Đối chiếu tính năng** theo bảng cuối file thiết kế, từng dòng một. Kiểm tra riêng: tiến độ cũ trong localStorage của bạn (tải bản `main` cũ, tick vài tuần, rồi mở bản mới thấy giữ nguyên).
- [ ] **Step 4: Bạn đổi nguồn Pages:** Settings, Pages, Source chọn **GitHub Actions** (Claude không có quyền làm bước này). Merge `react-migration` vào `main` (qua Pull Request) và theo dõi tab Actions.
- [ ] **Step 5: Kiểm tra bản thật** tại `https://toanvu93.github.io/AI-Engineer-2027/` (tải lại cứng). Nếu lỗi, hoàn tác bằng `git revert` commit merge (đưa file cũ về gốc repo) rồi đổi nguồn Pages về "Deploy from a branch".
- [ ] **Step 6: Commit** `chore: deploy with GitHub Actions; move static app to legacy/`.
