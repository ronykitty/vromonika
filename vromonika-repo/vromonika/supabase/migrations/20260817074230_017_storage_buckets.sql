insert into storage.buckets (id, name, public) values
  ('trip-photos', 'trip-photos', false),
  ('avatars', 'avatars', false),
  ('covers', 'covers', false)
on conflict (id) do nothing;

-- trip-photos: path convention {trip_owner_id}/{trip_id}/{filename}
-- readable by: owner, friends (if trip privacy=friends), anyone (if public), anon (if public)
create policy "trip_photos_storage_select_owner_or_visible"
on storage.objects for select to authenticated
using (
  bucket_id = 'trip-photos'
  and (
    (storage.foldername(name))[1] = auth.uid()::text
    or exists (
      select 1 from trips t
      where t.owner_id::text = (storage.foldername(name))[1]
        and (
          t.privacy = 'public'
          or (t.privacy = 'friends' and are_friends(t.owner_id, auth.uid()))
        )
    )
  )
);

create policy "anon_trip_photos_storage_select_public"
on storage.objects for select to anon
using (
  bucket_id = 'trip-photos'
  and exists (
    select 1 from trips t
    where t.owner_id::text = (storage.foldername(name))[1] and t.privacy = 'public'
  )
);

create policy "trip_photos_storage_write_owner"
on storage.objects for insert to authenticated
with check (bucket_id = 'trip-photos' and (storage.foldername(name))[1] = auth.uid()::text);

create policy "trip_photos_storage_update_owner"
on storage.objects for update to authenticated
using (bucket_id = 'trip-photos' and (storage.foldername(name))[1] = auth.uid()::text);

create policy "trip_photos_storage_delete_owner"
on storage.objects for delete to authenticated
using (bucket_id = 'trip-photos' and (storage.foldername(name))[1] = auth.uid()::text);

-- avatars / covers: public-readable (profiles are readable by everyone anyway), owner writes
create policy "avatars_covers_select_all"
on storage.objects for select to authenticated, anon
using (bucket_id in ('avatars', 'covers'));

create policy "avatars_covers_write_owner"
on storage.objects for insert to authenticated
with check (bucket_id in ('avatars', 'covers') and (storage.foldername(name))[1] = auth.uid()::text);

create policy "avatars_covers_update_owner"
on storage.objects for update to authenticated
using (bucket_id in ('avatars', 'covers') and (storage.foldername(name))[1] = auth.uid()::text);

create policy "avatars_covers_delete_owner"
on storage.objects for delete to authenticated
using (bucket_id in ('avatars', 'covers') and (storage.foldername(name))[1] = auth.uid()::text);
