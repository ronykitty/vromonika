-- Reference/location hierarchy tables, backed by geoBoundaries geo_code
create table divisions (
  id uuid primary key default gen_random_uuid(),
  name_en text not null,
  name_bn text not null,
  geo_code text unique,
  created_at timestamptz not null default now()
);

create table districts (
  id uuid primary key default gen_random_uuid(),
  division_id uuid not null references divisions(id) on delete cascade,
  name_en text not null,
  name_bn text not null,
  geo_code text unique,
  created_at timestamptz not null default now()
);
create index on districts (division_id);

create table upazilas (
  id uuid primary key default gen_random_uuid(),
  district_id uuid not null references districts(id) on delete cascade,
  name_en text not null,
  name_bn text not null,
  geo_code text unique,
  created_at timestamptz not null default now()
);
create index on upazilas (district_id);

create table areas (
  id uuid primary key default gen_random_uuid(),
  upazila_id uuid not null references upazilas(id) on delete cascade,
  name_en text not null,
  name_bn text not null,
  created_at timestamptz not null default now()
);
create index on areas (upazila_id);
