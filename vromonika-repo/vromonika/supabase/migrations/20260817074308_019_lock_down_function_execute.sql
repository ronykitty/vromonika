-- Trigger functions and internal RLS helpers should never be callable
-- directly as PostgREST RPC endpoints. Only start_direct_conversation and
-- accept_friend_request are meant to be called by clients.
revoke execute on function
  are_friends(uuid, uuid),
  is_blocked_between(uuid, uuid),
  trip_is_visible(uuid, uuid),
  post_is_visible(uuid, uuid),
  is_conversation_member(uuid, uuid),
  enforce_post_privacy_le_trip(),
  cascade_trip_privacy_to_posts(),
  create_notification(uuid, uuid, text, uuid),
  notify_on_friend_request(),
  notify_on_like(),
  notify_on_comment(),
  notify_on_message(),
  notify_on_tagged(),
  handle_new_user(),
  handle_new_profile()
from public, anon, authenticated;

-- Confirm the two intentional client-facing RPCs stay callable
grant execute on function start_direct_conversation(uuid) to authenticated;
grant execute on function accept_friend_request(uuid) to authenticated;
