-- auth.users -> profiles
create or replace function handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into profiles (id, username, display_name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'username', 'user_' || substr(new.id::text, 1, 8)),
    new.raw_user_meta_data->>'display_name'
  );
  return new;
end;
$$;

create trigger trg_handle_new_user
after insert on auth.users
for each row execute function handle_new_user();

-- profiles -> notification_preferences (auto-created row per user)
create or replace function handle_new_profile()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into notification_preferences (user_id) values (new.id)
  on conflict (user_id) do nothing;
  return new;
end;
$$;

create trigger trg_handle_new_profile
after insert on profiles
for each row execute function handle_new_profile();
