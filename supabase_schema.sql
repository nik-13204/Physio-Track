-- ============================================================
-- PhysioTrack — Supabase Schema
-- Run this in the Supabase SQL Editor
-- ============================================================

-- Enable UUID extension (usually already enabled)
create extension if not exists "uuid-ossp";

-- ── PATIENTS ─────────────────────────────────────────────────
create table if not exists patients (
  id            text primary key,
  user_id       uuid references auth.users(id) on delete cascade not null,
  name          text not null,
  age           integer,
  gender        text,
  phone         text,
  diagnosis     text,
  treatment_area text,
  referred_by   text,
  notes         text,
  allow_reschedule boolean default true,
  active        boolean default true,
  created_at    timestamptz default now()
);

-- ── APPOINTMENTS ──────────────────────────────────────────────
create table if not exists appointments (
  id            text primary key,
  user_id       uuid references auth.users(id) on delete cascade not null,
  patient_id    text references patients(id) on delete cascade,
  patient_name  text,
  date          date not null,
  time          text not null,
  duration      text default '60',
  type          text default 'Regular Session',
  notes         text,
  reminder      boolean default true,
  status        text default 'scheduled', -- scheduled | completed | cancelled | pending
  created_at    timestamptz default now()
);

-- ── SESSIONS ──────────────────────────────────────────────────
create table if not exists sessions (
  id                text primary key,
  user_id           uuid references auth.users(id) on delete cascade not null,
  patient_id        text references patients(id) on delete cascade,
  patient_name      text,
  date              date not null,
  session_num       integer,
  pain              integer check (pain >= 0 and pain <= 10),
  exercises         text[],          -- array of exercise names
  current_treatment text,
  progress          text,
  next_plan         text,
  home_exercises    text,
  rating            integer check (rating >= 1 and rating <= 5),
  private_notes     text,
  created_at        timestamptz default now()
);

-- ── EXERCISES ─────────────────────────────────────────────────
create table if not exists exercises (
  id            text primary key,
  user_id       uuid references auth.users(id) on delete cascade not null,
  name          text not null,
  category      text not null default 'other', -- neck|shoulder|back|knee|hip|ankle|other
  reps          text,
  instructions  text,
  media         text,   -- URL to video/image
  created_at    timestamptz default now()
);

-- ── ROW LEVEL SECURITY ────────────────────────────────────────
alter table patients enable row level security;
alter table appointments enable row level security;
alter table sessions enable row level security;
alter table exercises enable row level security;

-- Policies: users can only see and modify their own data
create policy "patients_own" on patients
  for all using (auth.uid() = user_id);

create policy "appointments_own" on appointments
  for all using (auth.uid() = user_id);

create policy "sessions_own" on sessions
  for all using (auth.uid() = user_id);

create policy "exercises_own" on exercises
  for all using (auth.uid() = user_id);

-- ── INDEXES ───────────────────────────────────────────────────
create index if not exists idx_patients_user on patients(user_id);
create index if not exists idx_appointments_user on appointments(user_id);
create index if not exists idx_appointments_date on appointments(date);
create index if not exists idx_sessions_user on sessions(user_id);
create index if not exists idx_sessions_patient on sessions(patient_id);
create index if not exists idx_exercises_user on exercises(user_id);
