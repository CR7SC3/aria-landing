-- Run this in your Supabase SQL editor
create table if not exists waitlist (
  id uuid default gen_random_uuid() primary key,
  email text not null unique,
  graduation_year text,
  created_at timestamptz default now()
);

-- Index for fast lookups
create index if not exists waitlist_email_idx on waitlist (email);
