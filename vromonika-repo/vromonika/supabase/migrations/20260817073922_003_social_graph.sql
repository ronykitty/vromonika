-- friend_requests
create table friend_requests (
  id uuid primary key default gen_random_uuid(),
  sender_id uuid not null references profiles(id) on delete cascade,
  receiver_id uuid not null references profiles(id) on delete cascade,
  status text not null default 'pending' check (status in ('pending','accepted','rejected','cancelled')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (sender_id <> receiver_id)
);
-- prevent duplicate pending requests in either direction
create unique index uniq_pending_friend_request
  on friend_requests (least(sender_id, receiver_id), greatest(sender_id, receiver_id))
  where status = 'pending';
create index on friend_requests (receiver_id);
create index on friend_requests (sender_id);

-- friendships (canonical ordering: user_id_a < user_id_b)
create table friendships (
  id uuid primary key default gen_random_uuid(),
  user_id_a uuid not null references profiles(id) on delete cascade,
  user_id_b uuid not null references profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  check (user_id_a < user_id_b),
  unique (user_id_a, user_id_b)
);
create index on friendships (user_id_a);
create index on friendships (user_id_b);

-- blocks
create table blocks (
  id uuid primary key default gen_random_uuid(),
  blocker_id uuid not null references profiles(id) on delete cascade,
  blocked_id uuid not null references profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  check (blocker_id <> blocked_id),
  unique (blocker_id, blocked_id)
);
create index on blocks (blocker_id);
create index on blocks (blocked_id);
