-- Atomic accept: flips the request to accepted AND creates the friendship row.
-- security definer because friendships has no client insert policy (§012) —
-- friendship rows should only ever be created through this controlled path.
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
