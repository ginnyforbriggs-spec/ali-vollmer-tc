-- Run this in your Supabase SQL Editor

create table if not exists ali_deals (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  form_type text, -- 'Listing Agreement', 'Offer', 'Buyer Rep Agreement'
  form_data jsonb,
  address text,
  submitted_by text,
  status text default 'New',
  tc_notes text
);

-- Enable Row Level Security
alter table ali_deals enable row level security;

-- Allow all authenticated users to read and write
create policy "Authenticated users can do everything"
  on ali_deals for all
  to authenticated
  using (true)
  with check (true);
