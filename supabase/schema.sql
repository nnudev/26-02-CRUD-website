create table public.items (
  id bigint generated always as identity primary key,
  title text not null,
  content text not null,
  created_at timestamptz not null default now()
);

-- 학습용 설정: 누구나 읽고 쓸 수 있습니다. 개인정보는 넣지 마세요.
-- (보너스 인증을 붙일 때 RLS를 켜고 정책을 추가)
alter table public.items disable row level security;
grant select, insert, update, delete on public.items to anon;

insert into public.items (title, content) values ('첫 기록', 'React 시작');
