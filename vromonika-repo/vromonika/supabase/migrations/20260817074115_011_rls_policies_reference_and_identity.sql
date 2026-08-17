-- Reference tables: readable by everyone, writable by nobody via client
create policy "reference_select_all" on divisions for select to authenticated, anon using (true);
create policy "reference_select_all" on districts for select to authenticated, anon using (true);
create policy "reference_select_all" on upazilas for select to authenticated, anon using (true);
create policy "reference_select_all" on areas for select to authenticated, anon using (true);

-- profiles: public-safe fields readable by all authenticated users
create policy "profiles_select_authenticated" on profiles
  for select to authenticated using (true);
create policy "profiles_update_own" on profiles
  for update to authenticated using (id = auth.uid()) with check (id = auth.uid());
-- anon: needed so public post shares can render the author's name/avatar
create policy "anon_select_profiles_for_public_posts" on profiles
  for select to anon using (true);

-- notification_preferences: owner only
create policy "notif_prefs_select_own" on notification_preferences
  for select to authenticated using (user_id = auth.uid());
create policy "notif_prefs_update_own" on notification_preferences
  for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
