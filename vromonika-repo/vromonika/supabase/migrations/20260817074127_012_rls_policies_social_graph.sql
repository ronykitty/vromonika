-- friend_requests
create policy "friend_requests_select_involved" on friend_requests
  for select to authenticated using (sender_id = auth.uid() or receiver_id = auth.uid());
create policy "friend_requests_insert_own" on friend_requests
  for insert to authenticated with check (
    sender_id = auth.uid()
    and not is_blocked_between(sender_id, receiver_id)
  );
create policy "friend_requests_update_involved" on friend_requests
  for update to authenticated using (sender_id = auth.uid() or receiver_id = auth.uid())
  with check (sender_id = auth.uid() or receiver_id = auth.uid());
create policy "friend_requests_delete_sender" on friend_requests
  for delete to authenticated using (sender_id = auth.uid());

-- friendships: visible/removable by either party; direct insert not exposed
-- (accepting a friend_request is expected to create this row via a
-- security-definer function in application code, not a raw client insert)
create policy "friendships_select_involved" on friendships
  for select to authenticated using (user_id_a = auth.uid() or user_id_b = auth.uid());
create policy "friendships_delete_involved" on friendships
  for delete to authenticated using (user_id_a = auth.uid() or user_id_b = auth.uid());

-- blocks: owner only
create policy "blocks_select_own" on blocks
  for select to authenticated using (blocker_id = auth.uid());
create policy "blocks_insert_own" on blocks
  for insert to authenticated with check (blocker_id = auth.uid());
create policy "blocks_delete_own" on blocks
  for delete to authenticated using (blocker_id = auth.uid());
