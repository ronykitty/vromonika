create table posts (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references profiles(id) on delete cascade,
  trip_id uuid references trips(id) on delete cascade, -- nullable: future standalone posts
  caption text,
  privacy text not null default 'private' check (privacy in ('private','friends','public')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index on posts (author_id);
create index on posts (trip_id);
create index on posts (privacy);

create table comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references posts(id) on delete cascade,
  author_id uuid not null references profiles(id) on delete cascade,
  parent_comment_id uuid references comments(id) on delete cascade, -- future nested replies, unused by v1 UI
  body text not null,
  created_at timestamptz not null default now()
);
create index on comments (post_id);
create index on comments (parent_comment_id);

create table likes (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references posts(id) on delete cascade,
  user_id uuid not null references profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (post_id, user_id)
);
create index on likes (post_id);

create table saved_posts (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references posts(id) on delete cascade,
  user_id uuid not null references profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (post_id, user_id)
);
create index on saved_posts (user_id);

-- Trip -> post privacy trigger: a post's privacy can never exceed its source trip's privacy
create or replace function enforce_post_privacy_le_trip()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  trip_privacy text;
  privacy_rank constant jsonb := '{"private":0,"friends":1,"public":2}'::jsonb;
begin
  if new.trip_id is null then
    return new;
  end if;
  select privacy into trip_privacy from trips where id = new.trip_id;
  if trip_privacy is null then
    return new;
  end if;
  if (privacy_rank->>new.privacy)::int > (privacy_rank->>trip_privacy)::int then
    new.privacy := trip_privacy;
  end if;
  return new;
end;
$$;

create trigger trg_enforce_post_privacy
before insert or update of privacy, trip_id on posts
for each row execute function enforce_post_privacy_le_trip();

-- Privacy downgrade cascade: if a trip's privacy is lowered, cascade to its posts
create or replace function cascade_trip_privacy_to_posts()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  privacy_rank constant jsonb := '{"private":0,"friends":1,"public":2}'::jsonb;
begin
  if new.privacy is distinct from old.privacy
     and (privacy_rank->>new.privacy)::int < (privacy_rank->>old.privacy)::int then
    update posts
      set privacy = new.privacy
      where trip_id = new.id
        and (privacy_rank->>privacy)::int > (privacy_rank->>new.privacy)::int;
  end if;
  return new;
end;
$$;

create trigger trg_cascade_trip_privacy
after update of privacy on trips
for each row execute function cascade_trip_privacy_to_posts();
