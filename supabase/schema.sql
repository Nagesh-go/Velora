-- Run this in the Supabase SQL editor when you are ready to persist in the cloud.
-- The local app already stores data in data/store.json so it works without Supabase.

create extension if not exists "pgcrypto";

create table if not exists categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  description text,
  sort_order int default 0
);

create table if not exists services (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references categories(id) on delete cascade,
  name text not null,
  description text,
  price int not null,
  duration_minutes int not null,
  image_url text,
  is_featured boolean default false,
  is_trending boolean default false,
  is_bestseller boolean default false,
  created_at timestamptz default now()
);

create table if not exists portfolio (
  id uuid primary key default gen_random_uuid(),
  title text,
  category text,
  image_url text not null,
  before_url text,
  after_url text,
  kind text default 'look'
);

create table if not exists bookings (
  id uuid primary key default gen_random_uuid(),
  reference text unique not null,
  customer_name text not null,
  phone text not null,
  email text not null,
  service_ids uuid[] not null,
  date date not null,
  time_slot text not null,
  status text default 'pending',
  special_requests text,
  total_price int not null,
  offer_code text,
  discount_amount int default 0,
  created_at timestamptz default now()
);

create unique index if not exists bookings_slot_unique
  on bookings(date, time_slot)
  where status in ('pending', 'confirmed');

create table if not exists orders (
  id uuid primary key default gen_random_uuid(),
  reference text unique not null,
  customer_name text,
  phone text,
  email text,
  items jsonb not null,
  total int not null,
  payable int not null,
  offer_code text,
  discount_amount int default 0,
  payment_type text,
  payment_status text default 'pending',
  razorpay_order_id text,
  razorpay_payment_id text,
  created_at timestamptz default now()
);

create table if not exists reviews (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  rating int not null,
  comment text,
  approved boolean default false,
  created_at timestamptz default now()
);

create table if not exists offers (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  code text,
  discount_percent int,
  active boolean default true,
  valid_until date
);

create table if not exists availability (
  id uuid primary key default gen_random_uuid(),
  day_of_week int not null,
  start_time text not null,
  end_time text not null,
  slot_minutes int default 60,
  is_open boolean default true
);

create table if not exists blocked_slots (
  id uuid primary key default gen_random_uuid(),
  date date not null,
  time_slot text
);

create table if not exists settings (
  id int primary key default 1,
  studio_name text,
  tagline text,
  about text,
  artist_name text,
  phone text,
  email text,
  whatsapp text,
  instagram text,
  address text,
  hours_note text,
  advance_percent int default 30
);

alter table categories enable row level security;
alter table services enable row level security;
alter table portfolio enable row level security;
alter table bookings enable row level security;
alter table orders enable row level security;
alter table reviews enable row level security;
alter table offers enable row level security;
alter table availability enable row level security;
alter table blocked_slots enable row level security;
alter table settings enable row level security;

create policy "public read catalogue" on categories for select using (true);
create policy "public read services" on services for select using (true);
create policy "public read portfolio" on portfolio for select using (true);
create policy "public read offers" on offers for select using (true);
create policy "public read availability" on availability for select using (true);
create policy "public read settings" on settings for select using (true);
create policy "public read approved reviews" on reviews for select using (approved = true);
