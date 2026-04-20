-- SQL to create the students table in Supabase
-- Run this in the SQL Editor of your Supabase Dashboard

create table students (
  id uuid default gen_random_uuid() primary key,
  first_name text not null,
  last_name text not null,
  email text unique not null,
  phone text,
  course text,
  date_of_birth date,
  profile_url text,
  created_at timestamptz default now()
);

-- Enable Row Level Security (RLS)
alter table students enable row level security;

-- Policy: Allow public access (Read, Create, Update, Delete)
-- NOTE: In a production app, you should restrict this to authenticated users.
create policy "Allow public access" on students for all using (true) with check (true);

-- Insert a dummy student for initial testing
insert into students (first_name, last_name, email, course)
values ('John', 'Doe', 'john.doe@example.com', 'Computer Science');
