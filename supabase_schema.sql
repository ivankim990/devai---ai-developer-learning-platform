-- Create tables

-- 1. Courses Table
create table public.courses (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  title text not null,
  description text,
  instructor text not null,
  category text not null,
  level text not null check (level in ('초급', '중급', '고급')),
  duration text not null,
  thumbnail text, -- URL to image
  tags text[] default '{}'::text[],
  seed text -- for generating random images if needed
);

-- 2. Lessons Table
create table public.lessons (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  course_id uuid references public.courses(id) on delete cascade not null,
  title text not null,
  section_title text, -- e.g. "Section 1"
  order_index integer not null default 0,
  duration text,
  is_locked boolean default true
);

-- 3. Expert Columns Table
create table public.columns (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  title text not null,
  author text not null,
  role text,
  content text,
  avatar_url text,
  seed text -- for random avatar
);

-- 4. User Profiles (Extends Supabase Auth)
create table public.profiles (
  id uuid references auth.users(id) on delete cascade not null primary key,
  updated_at timestamp with time zone,
  full_name text,
  avatar_url text,
  points integer default 0
);

-- Set up Row Level Security (RLS)
-- For this learning platform, we'll allow public read access for courses and columns
-- But restrict writes to service_role or specific admins (skipping admin logic for simplicity, just read-only public)

alter table public.courses enable row level security;
create policy "Allow public read access" on public.courses for select using (true);

alter table public.lessons enable row level security;
create policy "Allow public read access" on public.lessons for select using (true);

alter table public.columns enable row level security;
create policy "Allow public read access" on public.columns for select using (true);

alter table public.profiles enable row level security;
create policy "Users can view their own profile" on public.profiles for select using (auth.uid() = id);
create policy "Users can update their own profile" on public.profiles for update using (auth.uid() = id);

-- initial data seeding (OPTIONAL - Run this to populate your DB with the mock data)

insert into public.courses (title, category, level, duration, seed, tags) values
('프로덕션 급 LangChain 파이프라인', '아키텍처', '중급', '2.5시간', 'brain', ARRAY['LangChain', 'LLM Ops']),
('LangChain를 이용한 실전 프로젝트', '실전', '고급', '5시간', 'code', ARRAY['LangChain']),
('LLM Ops: 자동화된 워크플로우', '운영', '중급', '3시간', 'ops', ARRAY['LLM Ops']),
('AutoGPT로 만드는 자율 에이전트', '에이전트', '고급', '4시간', 'robot', ARRAY['AutoGPT']),
('Vector DB 마스터 클래스', '데이터', '초급', '2시간', 'db', ARRAY['Vector DB']),
('RAG 아키텍처의 모든 것', '검색', '중급', '3.5시간', 'search', ARRAY['RAG', 'Vector DB']);

insert into public.columns (title, author, role, seed) values
('LLM 워크플로우 확장: 왜 프로덕션에서 에이전트가 실패하는가.', '닥터 사라 첸', 'Vexel AI 총괄', 'sarah'),
('함수 호출 및 도구 사용의 미래 전략.', '알렉스 리베라', '수석 엔지니어', 'alex');

