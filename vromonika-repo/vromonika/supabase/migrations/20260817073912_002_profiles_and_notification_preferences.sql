create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text not null unique,
  display_name text,
  bio text,
  avatar_url text,
  cover_url text,
  home_division_id uuid references divisions(id) on delete set null,
  home_district_id uuid references districts(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index on profiles (username);

create table notification_preferences (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  notify_on_friend_request boolean not null default true,
  notify_on_friend_accept boolean not null default true,
  notify_on_like boolean not null default true,
  notify_on_comment boolean not null default true,
  notify_on_message boolean not null default true,
  notify_on_tagged boolean not null default true,
  notify_on_friend_new_post boolean not null default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  unique(user_id)
);
