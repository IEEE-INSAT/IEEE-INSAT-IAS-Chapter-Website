-- IEEE IAS INSAT Student Branch Chapter — Supabase PostgreSQL Schema & RLS
-- Run this once in Supabase Dashboard -> SQL Editor -> New Query -> Run.
-- Note: Image binaries are NEVER stored in PostgreSQL; only metadata (source: 'local' | 'cloudinary' + path).
-- All content edits are managed directly inside Supabase Dashboard (Table Editor).
-- Structure aligned with the 5 site tabs (Home, About Us, Activities [AG / Events / Workshops], Bootcamp, Visits) + future Sponsors.

create extension if not exists "pgcrypto";

-- 1. Events (AG, events, workshops, industrial visits, bootcamp/competitions, conferences, IEEE day)
create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  event_date date,
  category text not null check (
    category in (
      'ag',
      'events',
      'workshops',
      'industrial-visits',
      'competitions',
      'conferences-and-talks',
      'ieee-day'
    )
  ),
  location text default '',
  description text default '',
  source_url text default '',
  featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_events_date on public.events (event_date desc nulls last);
create index if not exists idx_events_category on public.events (category);

-- 2. Executive Board Officers
create table if not exists public.officers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text not null,
  short_role text not null,
  mandate text not null default '2026–2027',
  display_order int not null default 0,
  is_current boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists idx_officers_mandate on public.officers (is_current, display_order asc);

-- 3. Photos Metadata (local /public WebP or Cloudinary public_id)
-- Section maps directly to site tabs/folders: about, activities, bootcamp, visits, sponsor, logos, brand, officer, hero, gallery, event, other
create table if not exists public.photos (
  id uuid primary key default gen_random_uuid(),
  source text not null check (source in ('local', 'cloudinary')),
  path text not null,
  alt_text text not null default '',
  caption text default '',
  section text not null check (
    section in (
      'about',
      'activities',
      'bootcamp',
      'visits',
      'sponsor',
      'logos',
      'brand',
      'officer',
      'event',
      'gallery',
      'hero',
      'other'
    )
  ),
  category text default 'events',
  taken_date date,
  event_id uuid references public.events(id) on delete set null,
  officer_id uuid references public.officers(id) on delete set null,
  created_at timestamptz not null default now()
);

create index if not exists idx_photos_section on public.photos (section, created_at desc);
create index if not exists idx_photos_event on public.photos (event_id);
create index if not exists idx_photos_officer on public.photos (officer_id);

-- Automatic updated_at trigger for events
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_events_updated_at on public.events;
create trigger trg_events_updated_at
before update on public.events
for each row execute function public.set_updated_at();

-- ============================================================================
-- ROW LEVEL SECURITY (RLS)
-- Strictly read-only for the public website (SELECT only).
-- All INSERT / UPDATE / DELETE operations are blocked from public API keys
-- and managed exclusively inside Supabase Dashboard.
-- ============================================================================

alter table public.events enable row level security;
alter table public.officers enable row level security;
alter table public.photos enable row level security;

drop policy if exists "Public read events" on public.events;
create policy "Public read events" on public.events
  for select using (true);

drop policy if exists "Public read officers" on public.officers;
create policy "Public read officers" on public.officers
  for select using (true);

drop policy if exists "Public read photos" on public.photos;
create policy "Public read photos" on public.photos
  for select using (true);
