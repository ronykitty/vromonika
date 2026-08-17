-- posts
create policy "posts_select_visible" on posts
  for select to authenticated using (
    author_id = auth.uid()
    or privacy = 'public'
    or (privacy = 'friends' and are_friends(author_id, auth.uid()))
  );
create policy "anon_select_public_posts" on posts
  for select to anon using (privacy = 'public');
create policy "posts_insert_own" on posts
  for insert to authenticated with check (author_id = auth.uid());
create policy "posts_update_own" on posts
  for update to authenticated using (author_id = auth.uid()) with check (author_id = auth.uid());
create policy "posts_delete_own" on posts
  for delete to authenticated using (author_id = auth.uid());

-- comments
create policy "comments_select_visible" on comments
  for select to authenticated using (post_is_visible(post_id, auth.uid()));
create policy "anon_select_comments_on_public_posts" on comments
  for select to anon using (
    exists (select 1 from posts p where p.id = post_id and p.privacy = 'public')
  );
create policy "comments_insert_own" on comments
  for insert to authenticated with check (
    author_id = auth.uid() and post_is_visible(post_id, auth.uid())
  );
create policy "comments_update_own" on comments
  for update to authenticated using (author_id = auth.uid()) with check (author_id = auth.uid());
create policy "comments_delete_own" on comments
  for delete to authenticated using (author_id = auth.uid());

-- likes
create policy "likes_select_visible" on likes
  for select to authenticated using (post_is_visible(post_id, auth.uid()));
create policy "likes_insert_own" on likes
  for insert to authenticated with check (
    user_id = auth.uid() and post_is_visible(post_id, auth.uid())
  );
create policy "likes_delete_own" on likes
  for delete to authenticated using (user_id = auth.uid());

-- saved_posts: private to the saver
create policy "saved_posts_select_own" on saved_posts
  for select to authenticated using (user_id = auth.uid());
create policy "saved_posts_insert_own" on saved_posts
  for insert to authenticated with check (
    user_id = auth.uid() and post_is_visible(post_id, auth.uid())
  );
create policy "saved_posts_delete_own" on saved_posts
  for delete to authenticated using (user_id = auth.uid());
