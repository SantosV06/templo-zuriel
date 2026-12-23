create table if not exists staff_users (
  id            serial primary key,
  username      text not null unique,
  email         text not null unique,
  password_hash text not null default '',
  role          text not null default 'staff',
  status        text not null default 'pending',
  totp_secret   text not null default '',
  totp_enabled  boolean not null default false,
  created_at    timestamptz not null default now()
);

create table if not exists staff_sessions (
  token_hash text primary key,
  user_id    integer not null,
  expires_at timestamptz not null
);

create table if not exists auth_challenges (
  token_hash text primary key,
  user_id    integer not null,
  purpose    text not null,
  payload    text not null default '',
  expires_at timestamptz not null
);

create table if not exists church_events (
  id          serial primary key,
  title       text not null,
  event_date  text not null,
  time_label  text not null default '',
  place       text not null default '',
  details     text not null default '',
  created_at  timestamptz not null default now()
);
