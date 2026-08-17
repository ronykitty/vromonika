-- These 5 functions are called FROM WITHIN RLS policies, so the querying
-- role (authenticated/anon) needs EXECUTE on them or every policy that
-- references them breaks with "permission denied for function ...".
-- (Trigger functions don't need this — triggers fire regardless of the
-- invoking role's grants, so those stay locked down from migration 019/020.)
grant execute on function are_friends(uuid, uuid) to authenticated, anon;
grant execute on function is_blocked_between(uuid, uuid) to authenticated, anon;
grant execute on function trip_is_visible(uuid, uuid) to authenticated, anon;
grant execute on function post_is_visible(uuid, uuid) to authenticated, anon;
grant execute on function is_conversation_member(uuid, uuid) to authenticated, anon;
