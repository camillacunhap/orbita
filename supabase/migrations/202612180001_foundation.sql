-- ÓRBITA | Fundação multiempresa
-- Aplicar no SQL Editor do projeto Supabase exclusivo do ÓRBITA.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.workspaces (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  created_by uuid not null references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.workspace_members (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null default 'owner' check (role in ('owner','admin','manager','member')),
  status text not null default 'active' check (status in ('active','invited','disabled')),
  created_at timestamptz not null default now(),
  unique(workspace_id,user_id)
);

create table if not exists public.contacts (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  kind text not null default 'person' check (kind in ('person','organization')),
  name text not null,
  email text,
  phone text,
  relationship_status text not null default 'lead' check (relationship_status in ('lead','customer','contact')),
  source text,
  notes text,
  archived_at timestamptz,
  created_by uuid not null references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists contacts_workspace_created_idx on public.contacts(workspace_id,created_at desc);
create index if not exists contacts_workspace_email_idx on public.contacts(workspace_id,lower(email)) where email is not null;
create index if not exists contacts_workspace_phone_idx on public.contacts(workspace_id,phone) where phone is not null;

create table if not exists public.contact_company_links (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  person_id uuid not null references public.contacts(id) on delete cascade,
  organization_id uuid not null references public.contacts(id) on delete cascade,
  role_title text,
  starts_on date,
  ends_on date,
  created_at timestamptz not null default now(),
  check (person_id <> organization_id)
);

create table if not exists public.opportunities (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  title text not null,
  stage text not null default 'new',
  amount numeric(14,2) not null default 0 check (amount >= 0),
  currency text not null default 'BRL',
  contact_id uuid references public.contacts(id) on delete set null,
  owner_id uuid references auth.users(id) on delete set null,
  expected_close_date date,
  lost_reason text,
  created_by uuid not null references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  title text not null,
  description text,
  status text not null default 'open' check (status in ('open','in_progress','done','cancelled')),
  priority text not null default 'normal' check (priority in ('low','normal','high','urgent')),
  due_at timestamptz,
  assigned_to uuid references auth.users(id) on delete set null,
  created_by uuid not null references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.activity_log (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  actor_id uuid references auth.users(id) on delete set null,
  entity_type text not null,
  entity_id uuid,
  action text not null,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create or replace function public.is_workspace_member(target_workspace uuid)
returns boolean language sql stable security definer set search_path = public
as $$ select exists (
  select 1 from public.workspace_members m
  where m.workspace_id = target_workspace and m.user_id = auth.uid() and m.status = 'active'
); $$;

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public
as $$ begin
  insert into public.profiles(id,full_name)
  values(new.id,coalesce(new.raw_user_meta_data->>'full_name',''))
  on conflict(id) do update set full_name=excluded.full_name,updated_at=now();
  return new;
end; $$;

drop trigger if exists on_auth_user_created_orbita on auth.users;
create trigger on_auth_user_created_orbita after insert on auth.users
for each row execute procedure public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.workspaces enable row level security;
alter table public.workspace_members enable row level security;
alter table public.contacts enable row level security;
alter table public.contact_company_links enable row level security;
alter table public.opportunities enable row level security;
alter table public.tasks enable row level security;
alter table public.activity_log enable row level security;

drop policy if exists "profile read own" on public.profiles;
create policy "profile read own" on public.profiles for select using (id=auth.uid());
drop policy if exists "profile update own" on public.profiles;
create policy "profile update own" on public.profiles for update using (id=auth.uid()) with check (id=auth.uid());

drop policy if exists "workspace members can read workspace" on public.workspaces;
create policy "workspace members can read workspace" on public.workspaces for select using (public.is_workspace_member(id));
drop policy if exists "workspace creator can read during setup" on public.workspaces;
create policy "workspace creator can read during setup" on public.workspaces for select to authenticated using (created_by=auth.uid());
drop policy if exists "authenticated users can create workspace" on public.workspaces;
create policy "authenticated users can create workspace" on public.workspaces for insert to authenticated with check (created_by=auth.uid());
drop policy if exists "workspace admins update workspace" on public.workspaces;
create policy "workspace admins update workspace" on public.workspaces for update using (
  exists(select 1 from public.workspace_members m where m.workspace_id=id and m.user_id=auth.uid() and m.role in ('owner','admin') and m.status='active')
);

drop policy if exists "members read memberships" on public.workspace_members;
create policy "members read memberships" on public.workspace_members for select using (public.is_workspace_member(workspace_id));
drop policy if exists "creator adds first owner" on public.workspace_members;
create policy "creator adds first owner" on public.workspace_members for insert to authenticated with check (
  user_id=auth.uid() and role='owner' and exists(select 1 from public.workspaces w where w.id=workspace_id and w.created_by=auth.uid())
);
drop policy if exists "admins manage memberships" on public.workspace_members;
create policy "admins manage memberships" on public.workspace_members for update using (
  exists(select 1 from public.workspace_members m where m.workspace_id=workspace_id and m.user_id=auth.uid() and m.role in ('owner','admin') and m.status='active')
);

do $$ declare t text; begin
  foreach t in array array['contacts','contact_company_links','opportunities','tasks','activity_log'] loop
    execute format('drop policy if exists "%s tenant access" on public.%I',t,t);
    execute format('create policy "%s tenant access" on public.%I for all using (public.is_workspace_member(workspace_id)) with check (public.is_workspace_member(workspace_id))',t,t);
  end loop;
end $$;


-- Integridade entre registros do mesmo ambiente (além das políticas RLS).
create or replace function public.validate_workspace_relations()
returns trigger language plpgsql security definer set search_path = public
as $ begin
  if tg_table_name = 'contact_company_links' then
    if not exists(select 1 from public.contacts p where p.id=new.person_id and p.workspace_id=new.workspace_id and p.kind='person' and p.archived_at is null) then
      raise exception 'A pessoa precisa pertencer ao mesmo ambiente.';
    end if;
    if not exists(select 1 from public.contacts o where o.id=new.organization_id and o.workspace_id=new.workspace_id and o.kind='organization' and o.archived_at is null) then
      raise exception 'A empresa precisa pertencer ao mesmo ambiente.';
    end if;
  elsif tg_table_name = 'opportunities' and new.contact_id is not null then
    if not exists(select 1 from public.contacts c where c.id=new.contact_id and c.workspace_id=new.workspace_id) then
      raise exception 'O contato precisa pertencer ao mesmo ambiente.';
    end if;
  elsif tg_table_name = 'tasks' and new.assigned_to is not null then
    if not exists(select 1 from public.workspace_members m where m.workspace_id=new.workspace_id and m.user_id=new.assigned_to and m.status='active') then
      raise exception 'A pessoa responsável precisa fazer parte deste ambiente.';
    end if;
  end if;
  return new;
end; $;

drop trigger if exists validate_contact_company_workspace on public.contact_company_links;
create trigger validate_contact_company_workspace before insert or update on public.contact_company_links
for each row execute function public.validate_workspace_relations();
drop trigger if exists validate_opportunity_contact_workspace on public.opportunities;
create trigger validate_opportunity_contact_workspace before insert or update on public.opportunities
for each row execute function public.validate_workspace_relations();
drop trigger if exists validate_task_assignee_workspace on public.tasks;
create trigger validate_task_assignee_workspace before insert or update on public.tasks
for each row execute function public.validate_workspace_relations();

grant usage on schema public to authenticated;
grant select,insert,update,delete on public.profiles,public.workspaces,public.workspace_members,public.contacts,public.contact_company_links,public.opportunities,public.tasks,public.activity_log to authenticated;
