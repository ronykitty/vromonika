create table trips (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references profiles(id) on delete cascade,
  title text not null,
  story text,
  status text not null default 'planned' check (status in ('planned','ongoing','completed','cancelled')),
  privacy text not null default 'private' check (privacy in ('private','friends','public')),
  rating smallint check (rating between 1 and 5),
  start_date date,
  end_date date,
  division_id uuid references divisions(id) on delete set null,
  district_id uuid references districts(id) on delete set null,
  upazila_id uuid references upazilas(id) on delete set null,
  area_id uuid references areas(id) on delete set null,
  category_id uuid references trip_categories(id) on delete set null,
  cover_photo_id uuid, -- FK added after trip_photos exists (circular FK)
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index on trips (owner_id);
create index on trips (privacy);
create index on trips (division_id);
create index on trips (district_id);
create index on trips (upazila_id);

create table trip_photos (
  id uuid primary key default gen_random_uuid(),
  trip_id uuid not null references trips(id) on delete cascade,
  storage_path text not null,
  caption text,
  created_at timestamptz not null default now()
);
create index on trip_photos (trip_id);

-- now close the circular FK
alter table trips
  add constraint trips_cover_photo_id_fkey
  foreign key (cover_photo_id) references trip_photos(id) on delete set null;

create table trip_companions (
  id uuid primary key default gen_random_uuid(),
  trip_id uuid not null references trips(id) on delete cascade,
  companion_profile_id uuid references profiles(id) on delete cascade,
  companion_name text,
  created_at timestamptz not null default now(),
  check (companion_profile_id is not null or companion_name is not null)
);
create index on trip_companions (trip_id);
create index on trip_companions (companion_profile_id);

create table trip_expenses (
  id uuid primary key default gen_random_uuid(),
  trip_id uuid not null references trips(id) on delete cascade,
  category_id uuid references expense_categories(id) on delete set null,
  amount numeric(12,2) not null check (amount >= 0),
  note text,
  spent_at date,
  created_at timestamptz not null default now()
);
create index on trip_expenses (trip_id);
