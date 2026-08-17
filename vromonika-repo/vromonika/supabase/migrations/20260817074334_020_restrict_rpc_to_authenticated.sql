-- These two RPCs require a logged-in user; anon should never be able to call them
revoke execute on function start_direct_conversation(uuid) from anon;
revoke execute on function accept_friend_request(uuid) from anon;

-- Belt-and-suspenders: explicit auth guard inside accept_friend_request too
create or replace function accept_friend_request(p_request_id uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_req friend_requests%rowtype;
  v_me uuid := auth.uid();
begin
  if v_me is null then
    raise exception 'not authenticated';
  end if;

  select * into v_req from friend_requests where id = p_request_id for update;

  if v_req.id is null then
    raise exception 'friend request not found';
  end if;
  if v_req.receiver_id <> v_me then
    raise exception 'only the receiver can accept this request';
  end if;
  if v_req.status <> 'pending' then
    raise exception 'request is not pending';
  end if;

  update friend_requests set status = 'accepted', updated_at = now() where id = p_request_id;

  insert into friendships (user_id_a, user_id_b)
  values (least(v_req.sender_id, v_req.receiver_id), greatest(v_req.sender_id, v_req.receiver_id))
  on conflict (user_id_a, user_id_b) do nothing;
end;
$$;

grant execute on function accept_friend_request(uuid) to authenticated;
