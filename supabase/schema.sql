-- Chạy một lần trong Supabase: SQL Editor -> New query -> dán -> Run.
-- Mỗi người dùng có đúng 1 dòng tiến độ; RLS bảo đảm chỉ đọc/ghi được dòng của mình.

create table if not exists public.roadmap_progress (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  done       jsonb  not null default '[]'::jsonb,   -- danh sách id đã tick
  start_date text   not null default '',            -- ngày bắt đầu tuần 1 (YYYY-MM-DD)
  ts         bigint not null default 0,             -- mốc sửa cuối (ms) để chọn bản mới hơn
  updated_at timestamptz not null default now()
);

alter table public.roadmap_progress enable row level security;

drop policy if exists "own row select" on public.roadmap_progress;
drop policy if exists "own row insert" on public.roadmap_progress;
drop policy if exists "own row update" on public.roadmap_progress;
drop policy if exists "own row delete" on public.roadmap_progress;

create policy "own row select" on public.roadmap_progress
  for select to authenticated using (user_id = (select auth.uid()));
create policy "own row insert" on public.roadmap_progress
  for insert to authenticated with check (user_id = (select auth.uid()));
create policy "own row update" on public.roadmap_progress
  for update to authenticated using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));
create policy "own row delete" on public.roadmap_progress
  for delete to authenticated using (user_id = (select auth.uid()));
