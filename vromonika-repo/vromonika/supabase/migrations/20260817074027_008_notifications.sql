create table notifications (
  id uuid primary key default gen_random_uuid(),
  recipient_id uuid not null references profiles(id) on delete cascade,
  actor_id uuid references profiles(id) on delete cascade,
  type text not null check (type in ('friend_request','friend_accept','like','comment','message','tagged','friend_new_post')),
  entity_id uuid, -- id of the related post/trip/message/etc, interpreted per-type by the client
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);
create index on notifications (recipient_id, created_at desc);
create index on notifications (recipient_id, is_read);

-- Generic notification writer: checks notification_preferences before inserting.
-- security definer because it writes into notifications on behalf of another user,
-- which RLS (recipient-only select/update) would otherwise block.
create or replace function create_notification(
  p_recipient_id uuid,
  p_actor_id uuid,
  p_type text,
  p_entity_id uuid
)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_pref boolean;
  v_col text;
begin
  if p_recipient_id = p_actor_id then
    return; -- never notify yourself
  end if;

  v_col := 'notify_on_' || p_type;

  execute format('select %I from notification_preferences where user_id = $1', v_col)
    into v_pref
    using p_recipient_id;

  if v_pref is null or v_pref then
    insert into notifications (recipient_id, actor_id, type, entity_id)
    values (p_recipient_id, p_actor_id, p_type, p_entity_id);
  end if;
end;
$$;

-- Wire up triggers for each event type
create or replace function notify_on_friend_request()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'INSERT' then
    perform create_notification(new.receiver_id, new.sender_id, 'friend_request', new.id);
  elsif tg_op = 'UPDATE' and new.status = 'accepted' and old.status <> 'accepted' then
    perform create_notification(new.sender_id, new.receiver_id, 'friend_accept', new.id);
  end if;
  return new;
end; $$;
create trigger trg_notify_friend_request
after insert or update of status on friend_requests
for each row execute function notify_on_friend_request();

create or replace function notify_on_like()
returns trigger language plpgsql security definer set search_path = public as $$
declare v_author uuid;
begin
  select author_id into v_author from posts where id = new.post_id;
  perform create_notification(v_author, new.user_id, 'like', new.post_id);
  return new;
end; $$;
create trigger trg_notify_like
after insert on likes
for each row execute function notify_on_like();

create or replace function notify_on_comment()
returns trigger language plpgsql security definer set search_path = public as $$
declare v_author uuid;
begin
  select author_id into v_author from posts where id = new.post_id;
  perform create_notification(v_author, new.author_id, 'comment', new.post_id);
  return new;
end; $$;
create trigger trg_notify_comment
after insert on comments
for each row execute function notify_on_comment();

create or replace function notify_on_message()
returns trigger language plpgsql security definer set search_path = public as $$
declare r record;
begin
  for r in
    select user_id from conversation_members
    where conversation_id = new.conversation_id and user_id <> new.sender_id
  loop
    perform create_notification(r.user_id, new.sender_id, 'message', new.conversation_id);
  end loop;
  return new;
end; $$;
create trigger trg_notify_message
after insert on messages
for each row execute function notify_on_message();

create or replace function notify_on_tagged()
returns trigger language plpgsql security definer set search_path = public as $$
declare v_owner uuid;
begin
  if new.companion_profile_id is not null then
    select owner_id into v_owner from trips where id = new.trip_id;
    perform create_notification(new.companion_profile_id, v_owner, 'tagged', new.trip_id);
  end if;
  return new;
end; $$;
create trigger trg_notify_tagged
after insert on trip_companions
for each row execute function notify_on_tagged();
