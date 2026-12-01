-- IQRA initial schema draft. Review and test before applying to a live project.
create extension if not exists pgcrypto;

create type public.user_role as enum ('admin', 'teacher', 'student', 'guardian');
create type public.student_status as enum ('active', 'inactive', 'graduated', 'withdrawn');
create type public.attendance_status as enum ('present', 'absent', 'late', 'excused');

create table public.institutions (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  created_at timestamptz not null default now()
);

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  institution_id uuid not null references public.institutions(id) on delete restrict,
  full_name text not null,
  role public.user_role not null default 'student',
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.classes (
  id uuid primary key default gen_random_uuid(),
  institution_id uuid not null references public.institutions(id) on delete cascade,
  name text not null,
  level text,
  created_at timestamptz not null default now(),
  unique (institution_id, name)
);

create table public.students (
  id uuid primary key default gen_random_uuid(),
  institution_id uuid not null references public.institutions(id) on delete cascade,
  admission_no text not null,
  full_name text not null,
  date_of_birth date,
  admission_date date not null default current_date,
  class_id uuid references public.classes(id) on delete set null,
  status public.student_status not null default 'active',
  created_at timestamptz not null default now(),
  unique (institution_id, admission_no)
);

create table public.attendance (
  id uuid primary key default gen_random_uuid(),
  institution_id uuid not null references public.institutions(id) on delete cascade,
  student_id uuid not null references public.students(id) on delete cascade,
  attendance_date date not null,
  status public.attendance_status not null,
  note text,
  recorded_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  unique (student_id, attendance_date)
);

-- RLS is intentionally not enabled in this draft until role and institution
-- membership policies are reviewed. Never deploy student data with RLS absent.
