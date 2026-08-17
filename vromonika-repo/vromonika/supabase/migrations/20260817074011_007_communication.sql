create table conversations (
  id uuid primary key default gen_random_uuid(),
  is_group boolean not null default false,
  created_at timestamptz not null default now()
);

create table conversation_members (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references conversations(id) on delete cascade,
  user_id uuid not null references profiles(id) on delete cascade,
  last_read_at timestamptz,
  created_at timestamptz not null default now(),
  unique (conversation_id, user_id)
);
create index on conversation_members (user_id);
create index on conversation_members (conversation_id);

create table messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references conversations(id) on delete cascade,
  sender_id uuid not null references profiles(id) on delete cascade,
  body text not null,
  created_at timestamptz not null default now()
);
create index on messages (conversation_id, created_at);

-- security definer helper: avoids infinite recursion when a conversation_members
-- RLS policy needs to check membership of the SAME table (self-reference bug)
create or replace function is_conversation_member(p_conversation_id uuid, p_user_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from conversation_members
    where conversation_id = p_conversation_id and user_id = p_user_id
  );
$$;

-- friend-gated, atomic creation of a 1:1 conversation.
-- A plain multi-row INSERT policy can't let one row's RLS check see the
-- other row being inserted in the same statement, so this has to be a
-- security definer function rather than a permissive insert policy.
create or replace function start_direct_conversation(p_other_user_id uuid)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_conversation_id uuid;
  v_me uuid := auth.uid();
  v_are_friends boolean;
begin
  if v_me is null then
    raise exception 'not authenticated';
  end if;
  if v_me = p_other_user_id then
    raise exception 'cannot start a conversation with yourself';
  end if;

  select exists (
    select 1 from friendships
    where (user_id_a = least(v_me, p_other_user_id) and user_id_b = greatest(v_me, p_other_user_id))
  ) into v_are_friends;

  if not v_are_friends then
    raise exception 'can only message friends';
  end if;

  -- reuse existing 1:1 conversation if one already exists between these two users
  select cm1.conversation_id into v_conversation_id
  from conversation_members cm1
  join conversation_members cm2 on cm2.conversation_id = cm1.conversation_id
  join conversations c on c.id = cm1.conversation_id
  where cm1.user_id = v_me and cm2.user_id = p_other_user_id and c.is_group = false
  limit 1;

  if v_conversation_id is not null then
    return v_conversation_id;
  end if;

  insert into conversations (is_group) values (false) returning id into v_conversation_id;
  insert into conversation_members (conversation_id, user_id) values
    (v_conversation_id, v_me),
    (v_conversation_id, p_other_user_id);

  return v_conversation_id;
end;
$$;
