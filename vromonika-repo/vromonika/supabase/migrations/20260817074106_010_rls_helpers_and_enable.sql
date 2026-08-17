-- Helper functions used across RLS policies (security definer to avoid
-- policy-vs-policy recursion, same pattern as is_conversation_member)
create or replace function are_friends(a uuid, b uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from friendships
    where user_id_a = least(a,b) and user_id_b = greatest(a,b)
  );
$$;

create or replace function is_blocked_between(a uuid, b uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from blocks
    where (blocker_id = a and blocked_id = b) or (blocker_id = b and blocked_id = a)
  );
$$;

create or replace function trip_is_visible(p_trip_id uuid, p_viewer uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from trips t
    where t.id = p_trip_id
      and (
        t.owner_id = p_viewer
        or t.privacy = 'public'
        or (t.privacy = 'friends' and are_friends(t.owner_id, p_viewer))
      )
  );
$$;

create or replace function post_is_visible(p_post_id uuid, p_viewer uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from posts p
    where p.id = p_post_id
      and (
        p.author_id = p_viewer
        or p.privacy = 'public'
        or (p.privacy = 'friends' and are_friends(p.author_id, p_viewer))
      )
  );
$$;

-- Enable RLS, default-deny, on every table
alter table divisions enable row level security;
alter table districts enable row level security;
alter table upazilas enable row level security;
alter table areas enable row level security;
alter table profiles enable row level security;
alter table notification_preferences enable row level security;
alter table friend_requests enable row level security;
alter table friendships enable row level security;
alter table blocks enable row level security;
alter table trip_categories enable row level security;
alter table expense_categories enable row level security;
alter table trips enable row level security;
alter table trip_photos enable row level security;
alter table trip_companions enable row level security;
alter table trip_expenses enable row level security;
alter table posts enable row level security;
alter table comments enable row level security;
alter table likes enable row level security;
alter table saved_posts enable row level security;
alter table conversations enable row level security;
alter table conversation_members enable row level security;
alter table messages enable row level security;
alter table notifications enable row level security;

-- Base object grants: RLS restricts rows but roles still need table privileges
grant usage on schema public to anon, authenticated;
grant select on divisions, districts, upazilas, areas to anon, authenticated;
grant select, insert, update, delete on
  profiles, notification_preferences, friend_requests, friendships, blocks,
  trip_categories, expense_categories, trips, trip_photos, trip_companions,
  trip_expenses, posts, comments, likes, saved_posts, conversations,
  conversation_members, messages, notifications
  to authenticated;
grant select on profiles, posts, trip_photos, comments to anon;
grant execute on function start_direct_conversation(uuid) to authenticated;
