alter table subscriptions add column if not exists mail_status text not null default 'activo';
alter table subscriptions add column if not exists mail_reason text not null default '';
alter table subscriptions add column if not exists mail_updated_at timestamptz;

create table if not exists brevo_events (
  id          serial primary key,
  email       text not null,
  event       text not null,
  message_id  text not null default '',
  reason      text not null default '',
  received_at timestamptz not null default now()
);

create index if not exists brevo_events_email_idx on brevo_events (email);
