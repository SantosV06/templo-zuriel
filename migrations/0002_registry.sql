create table if not exists subscriptions (
  id         serial primary key,
  name       text not null,
  email      text not null unique,
  campus     text not null,
  locale     text not null default 'es',
  created_at timestamptz not null default now()
);

create table if not exists volunteers (
  id         serial primary key,
  name       text not null,
  email      text not null,
  phone      text not null default '',
  campus     text not null,
  area       text not null,
  note       text not null default '',
  status     text not null default 'nuevo',
  created_at timestamptz not null default now()
);

create index if not exists volunteers_created_idx on volunteers (created_at desc);
