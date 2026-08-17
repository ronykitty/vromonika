-- trip_categories / expense_categories: system defaults + own custom
create policy "trip_categories_select" on trip_categories
  for select to authenticated using (owner_id is null or owner_id = auth.uid());
create policy "trip_categories_insert_own" on trip_categories
  for insert to authenticated with check (owner_id = auth.uid());
create policy "trip_categories_update_own" on trip_categories
  for update to authenticated using (owner_id = auth.uid()) with check (owner_id = auth.uid());
create policy "trip_categories_delete_own" on trip_categories
  for delete to authenticated using (owner_id = auth.uid());

create policy "expense_categories_select" on expense_categories
  for select to authenticated using (owner_id is null or owner_id = auth.uid());
create policy "expense_categories_insert_own" on expense_categories
  for insert to authenticated with check (owner_id = auth.uid());
create policy "expense_categories_update_own" on expense_categories
  for update to authenticated using (owner_id = auth.uid()) with check (owner_id = auth.uid());
create policy "expense_categories_delete_own" on expense_categories
  for delete to authenticated using (owner_id = auth.uid());

-- trips: owner full access; friends see friends+public; anon sees public only
create policy "trips_select_owner_or_visible" on trips
  for select to authenticated using (
    owner_id = auth.uid()
    or privacy = 'public'
    or (privacy = 'friends' and are_friends(owner_id, auth.uid()))
  );
create policy "anon_select_public_trips" on trips
  for select to anon using (privacy = 'public');
create policy "trips_insert_own" on trips
  for insert to authenticated with check (owner_id = auth.uid());
create policy "trips_update_own" on trips
  for update to authenticated using (owner_id = auth.uid()) with check (owner_id = auth.uid());
create policy "trips_delete_own" on trips
  for delete to authenticated using (owner_id = auth.uid());

-- trip_photos: mirrors trip visibility; owner manages
create policy "trip_photos_select_visible" on trip_photos
  for select to authenticated using (trip_is_visible(trip_id, auth.uid()));
create policy "anon_select_public_trip_photos" on trip_photos
  for select to anon using (
    exists (select 1 from trips t where t.id = trip_id and t.privacy = 'public')
  );
create policy "trip_photos_insert_owner" on trip_photos
  for insert to authenticated with check (
    exists (select 1 from trips t where t.id = trip_id and t.owner_id = auth.uid())
  );
create policy "trip_photos_update_owner" on trip_photos
  for update to authenticated using (
    exists (select 1 from trips t where t.id = trip_id and t.owner_id = auth.uid())
  );
create policy "trip_photos_delete_owner" on trip_photos
  for delete to authenticated using (
    exists (select 1 from trips t where t.id = trip_id and t.owner_id = auth.uid())
  );

-- trip_companions: mirrors trip visibility for select; trip owner manages
create policy "trip_companions_select_visible" on trip_companions
  for select to authenticated using (trip_is_visible(trip_id, auth.uid()));
create policy "trip_companions_write_owner" on trip_companions
  for all to authenticated using (
    exists (select 1 from trips t where t.id = trip_id and t.owner_id = auth.uid())
  ) with check (
    exists (select 1 from trips t where t.id = trip_id and t.owner_id = auth.uid())
  );

-- trip_expenses: financial data, trip owner only (not shared even with friends)
create policy "trip_expenses_owner_only" on trip_expenses
  for all to authenticated using (
    exists (select 1 from trips t where t.id = trip_id and t.owner_id = auth.uid())
  ) with check (
    exists (select 1 from trips t where t.id = trip_id and t.owner_id = auth.uid())
  );
