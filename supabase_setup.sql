-- Create the menu table
create table menu (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  image text,
  category text,
  ingredients text[],
  taste text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security (RLS)
alter table menu enable row level security;

-- Create a policy that allows anyone to read
create policy "Public dishes are viewable by everyone"
  on menu for select
  using ( true );

-- Create a policy that allows anyone to insert (For MVP simplicity, we use client-side password gate)
-- In a real production app, you'd use Supabase Auth.
create policy "Anyone can insert dishes"
  on menu for insert
  with check ( true );

-- Create a policy that allows anyone to delete
create policy "Anyone can delete dishes"
  on menu for delete
  using ( true );
