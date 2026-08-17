-- trip_categories: system defaults (owner_id null) + user custom
create table trip_categories (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references profiles(id) on delete cascade,
  name_en text not null,
  name_bn text not null,
  icon text,
  created_at timestamptz not null default now()
);
-- Postgres treats NULL as distinct in unique constraints, so use partial
-- unique indexes to dedupe system defaults (owner_id is null) separately
-- from user-owned custom categories.
create unique index uniq_trip_categories_system
  on trip_categories (name_bn) where owner_id is null;
create unique index uniq_trip_categories_user
  on trip_categories (owner_id, name_bn) where owner_id is not null;

create table expense_categories (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references profiles(id) on delete cascade,
  name_en text not null,
  name_bn text not null,
  icon text,
  created_at timestamptz not null default now()
);
create unique index uniq_expense_categories_system
  on expense_categories (name_bn) where owner_id is null;
create unique index uniq_expense_categories_user
  on expense_categories (owner_id, name_bn) where owner_id is not null;
