create table public.crm_navigation (
  singleton boolean primary key default true check (singleton),
  hidden text[] not null default '{}'
);
alter table public.crm_navigation enable row level security;
revoke all on public.crm_navigation from anon, authenticated;
grant select, insert, update on public.crm_navigation to service_role;
