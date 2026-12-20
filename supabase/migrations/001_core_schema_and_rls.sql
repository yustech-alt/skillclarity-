-- Partners and referral codes (server and admin only)
create table public.partners (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 120),
  type text not null default 'distribution' check (type in ('distribution','opportunity','sponsor')),
  status text not null default 'active' check (status in ('active','paused')),
  created_at timestamptz not null default now()
);

create table public.referral_codes (
  id uuid primary key default gen_random_uuid(),
  partner_id uuid not null references public.partners(id) on delete cascade,
  code text not null unique check (code ~ '^[a-z0-9-]{3,40}$'),
  status text not null default 'active' check (status in ('active','paused')),
  expires_at timestamptz,
  created_at timestamptz not null default now()
);
create index referral_codes_partner_idx on public.referral_codes (partner_id);

create table public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text check (display_name is null or char_length(display_name) <= 80),
  privacy_consent_at timestamptz,
  partner_share_consent boolean not null default false,
  referred_by_partner_id uuid references public.partners(id) on delete set null,
  created_at timestamptz not null default now()
);
create index profiles_partner_idx on public.profiles (referred_by_partner_id);

create table public.careers (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]+$'),
  title text not null,
  family text not null,
  summary text not null,
  typical_tasks jsonb not null default '[]'::jsonb,
  challenges jsonb not null default '[]'::jsonb,
  entry_routes jsonb not null default '[]'::jsonb,
  foundation_skills jsonb not null default '[]'::jsonb,
  optional_skills jsonb not null default '[]'::jsonb,
  starter_project text not null,
  intro_text text not null,
  intro_video_url text,
  intro_video_title text,
  intro_video_provider text,
  status text not null default 'draft' check (status in ('draft','reviewed')),
  last_reviewed_at timestamptz,
  created_at timestamptz not null default now()
);
create index careers_family_idx on public.careers (family);

create table public.discovery_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  status text not null default 'in_progress' check (status in ('in_progress','completed')),
  current_step integer not null default 0 check (current_step >= 0),
  started_at timestamptz not null default now(),
  completed_at timestamptz
);
create index discovery_sessions_user_idx on public.discovery_sessions (user_id);

create table public.discovery_responses (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.discovery_sessions(id) on delete cascade,
  question_key text not null check (char_length(question_key) <= 60),
  answer jsonb not null,
  skipped boolean not null default false,
  created_at timestamptz not null default now(),
  unique (session_id, question_key)
);

create table public.recommendations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  session_id uuid not null references public.discovery_sessions(id) on delete cascade,
  primary_career_id uuid not null references public.careers(id),
  alternative_career_ids uuid[] not null default '{}' check (cardinality(alternative_career_ids) <= 2),
  explanation jsonb not null,
  source text not null check (source in ('openai','demo')),
  feedback text check (feedback in ('useful','not_useful')),
  feedback_reason text check (feedback_reason is null or char_length(feedback_reason) <= 500),
  created_at timestamptz not null default now()
);
create index recommendations_user_idx on public.recommendations (user_id);
create index recommendations_session_idx on public.recommendations (session_id);
create index recommendations_career_idx on public.recommendations (primary_career_id);

create table public.roadmaps (
  id uuid primary key default gen_random_uuid(),
  recommendation_id uuid not null unique references public.recommendations(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  created_at timestamptz not null default now()
);
create index roadmaps_user_idx on public.roadmaps (user_id);

create table public.roadmap_steps (
  id uuid primary key default gen_random_uuid(),
  roadmap_id uuid not null references public.roadmaps(id) on delete cascade,
  order_index integer not null check (order_index >= 0),
  title text not null,
  description text not null,
  status text not null default 'not_started' check (status in ('not_started','in_progress','completed')),
  updated_at timestamptz not null default now(),
  unique (roadmap_id, order_index)
);

create table public.career_resource_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  career_id uuid not null references public.careers(id) on delete cascade,
  viewed boolean not null default false,
  useful boolean,
  updated_at timestamptz not null default now(),
  primary key (user_id, career_id)
);
create index career_resource_progress_career_idx on public.career_resource_progress (career_id);

create table public.analytics_events (
  id bigint generated always as identity primary key,
  user_id uuid references auth.users(id) on delete set null,
  anonymous_id text check (anonymous_id is null or char_length(anonymous_id) <= 80),
  event_name text not null check (event_name in (
    'landing_viewed','signup_started','signup_completed','discovery_started',
    'discovery_answer_submitted','discovery_completed','recommendation_created',
    'recommendation_feedback_submitted','career_intro_opened','roadmap_started',
    'roadmap_step_updated','referral_partner_attributed')),
  referral_code text check (referral_code is null or char_length(referral_code) <= 40),
  created_at timestamptz not null default now()
);
create index analytics_events_name_idx on public.analytics_events (event_name, created_at);
create index analytics_events_user_idx on public.analytics_events (user_id);

alter table public.partners enable row level security;
alter table public.referral_codes enable row level security;
alter table public.admin_users enable row level security;
alter table public.profiles enable row level security;
alter table public.careers enable row level security;
alter table public.discovery_sessions enable row level security;
alter table public.discovery_responses enable row level security;
alter table public.recommendations enable row level security;
alter table public.roadmaps enable row level security;
alter table public.roadmap_steps enable row level security;
alter table public.career_resource_progress enable row level security;
alter table public.analytics_events enable row level security;

revoke all on public.partners, public.referral_codes, public.admin_users, public.analytics_events from anon, authenticated;

create policy profiles_select_own on public.profiles for select to authenticated using (id = (select auth.uid()));
create policy profiles_update_own on public.profiles for update to authenticated using (id = (select auth.uid())) with check (id = (select auth.uid()));
revoke insert, delete, update on public.profiles from anon, authenticated;
revoke all on public.profiles from anon;
grant update (display_name, partner_share_consent) on public.profiles to authenticated;

create policy careers_read on public.careers for select to anon, authenticated using (true);
revoke insert, update, delete on public.careers from anon, authenticated;

create policy sessions_select_own on public.discovery_sessions for select to authenticated using (user_id = (select auth.uid()));
create policy sessions_insert_own on public.discovery_sessions for insert to authenticated with check (user_id = (select auth.uid()));
create policy sessions_update_own on public.discovery_sessions for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
revoke all on public.discovery_sessions from anon;
revoke update on public.discovery_sessions from authenticated;
grant update (status, current_step, completed_at) on public.discovery_sessions to authenticated;
revoke delete on public.discovery_sessions from authenticated;

create policy responses_select_own on public.discovery_responses for select to authenticated
  using (exists (select 1 from public.discovery_sessions s where s.id = session_id and s.user_id = (select auth.uid())));
create policy responses_insert_own on public.discovery_responses for insert to authenticated
  with check (exists (select 1 from public.discovery_sessions s where s.id = session_id and s.user_id = (select auth.uid()) and s.status = 'in_progress'));
create policy responses_update_own on public.discovery_responses for update to authenticated
  using (exists (select 1 from public.discovery_sessions s where s.id = session_id and s.user_id = (select auth.uid()) and s.status = 'in_progress'))
  with check (exists (select 1 from public.discovery_sessions s where s.id = session_id and s.user_id = (select auth.uid()) and s.status = 'in_progress'));
revoke all on public.discovery_responses from anon;
revoke update on public.discovery_responses from authenticated;
grant update (answer, skipped) on public.discovery_responses to authenticated;
revoke delete on public.discovery_responses from authenticated;

create policy recs_select_own on public.recommendations for select to authenticated using (user_id = (select auth.uid()));
create policy recs_update_own on public.recommendations for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
revoke all on public.recommendations from anon;
revoke insert, update, delete on public.recommendations from authenticated;
grant update (feedback, feedback_reason) on public.recommendations to authenticated;

create policy roadmaps_select_own on public.roadmaps for select to authenticated using (user_id = (select auth.uid()));
revoke all on public.roadmaps from anon;
revoke insert, update, delete on public.roadmaps from authenticated;

create policy steps_select_own on public.roadmap_steps for select to authenticated
  using (exists (select 1 from public.roadmaps r where r.id = roadmap_id and r.user_id = (select auth.uid())));
create policy steps_update_own on public.roadmap_steps for update to authenticated
  using (exists (select 1 from public.roadmaps r where r.id = roadmap_id and r.user_id = (select auth.uid())))
  with check (exists (select 1 from public.roadmaps r where r.id = roadmap_id and r.user_id = (select auth.uid())));
revoke all on public.roadmap_steps from anon;
revoke insert, update, delete on public.roadmap_steps from authenticated;
grant update (status, updated_at) on public.roadmap_steps to authenticated;

create policy progress_select_own on public.career_resource_progress for select to authenticated using (user_id = (select auth.uid()));
create policy progress_insert_own on public.career_resource_progress for insert to authenticated with check (user_id = (select auth.uid()));
create policy progress_update_own on public.career_resource_progress for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
revoke all on public.career_resource_progress from anon;
revoke delete on public.career_resource_progress from authenticated;
