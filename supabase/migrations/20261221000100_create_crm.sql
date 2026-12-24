-- Server-side CRM storage. The /admin contact inbox stays in MongoDB.
create schema crm;

create table crm.customers (
  id uuid primary key default gen_random_uuid(),
  name text not null check (btrim(name) <> ''),
  contact text,
  email text,
  phone text,
  value numeric(16, 2) not null default 0 check (value >= 0),
  stage text not null default 'Customer',
  status text not null default 'Active',
  last_contact date,
  notes text,
  created_at timestamptz not null default now()
);

create table crm.leads (
  id uuid primary key default gen_random_uuid(),
  name text not null check (btrim(name) <> ''),
  company text,
  email text,
  phone text,
  source text,
  score smallint check (score between 0 and 100),
  stage text not null default 'New',
  owner text,
  value numeric(16, 2) not null default 0 check (value >= 0),
  customer_id uuid references crm.customers(id),
  created_at timestamptz not null default now()
);

create table crm.deals (
  id uuid primary key default gen_random_uuid(),
  name text not null check (btrim(name) <> ''),
  customer_id uuid not null references crm.customers(id),
  stage text not null,
  value numeric(16, 2) not null default 0 check (value >= 0),
  owner text,
  close_date date,
  probability smallint check (probability between 0 and 100),
  services jsonb not null default '[]' check (jsonb_typeof(services) = 'array'),
  created_at timestamptz not null default now()
);

create index leads_customer_idx on crm.leads (customer_id);
create index deals_customer_idx on crm.deals (customer_id);

alter table crm.customers enable row level security;
alter table crm.leads enable row level security;
alter table crm.deals enable row level security;
