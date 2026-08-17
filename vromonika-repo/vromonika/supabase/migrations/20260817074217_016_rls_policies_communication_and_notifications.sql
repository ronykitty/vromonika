-- conversations: visible to members only
create policy "conversations_select_member" on conversations
  for select to authenticated using (is_conversation_member(id, auth.uid()));
-- no insert/update/delete policy: all writes go through start_direct_conversation()

-- conversation_members: uses the security-definer helper (not a self-referencing
-- subquery on conversation_members) to avoid the infinite-recursion RLS bug
create policy "conversation_members_select_member" on conversation_members
  for select to authenticated using (is_conversation_member(conversation_id, auth.uid()));
create policy "conversation_members_update_own_last_read" on conversation_members
  for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
-- no insert policy: membership rows are only created via start_direct_conversation()

-- messages: members only, sender must be self
create policy "messages_select_member" on messages
  for select to authenticated using (is_conversation_member(conversation_id, auth.uid()));
create policy "messages_insert_member" on messages
  for insert to authenticated with check (
    sender_id = auth.uid() and is_conversation_member(conversation_id, auth.uid())
  );

-- notifications: recipient only; no client insert (written by security-definer triggers)
create policy "notifications_select_own" on notifications
  for select to authenticated using (recipient_id = auth.uid());
create policy "notifications_update_own" on notifications
  for update to authenticated using (recipient_id = auth.uid()) with check (recipient_id = auth.uid());
