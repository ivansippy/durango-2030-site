-- Lock down public.subscribers.
-- Run in the Supabase SQL editor AFTER the /api/subscribe route is deployed
-- and SUPABASE_SERVICE_ROLE_KEY is set in Vercel. Until then the live site
-- still inserts from the browser with the anon key, and this would break it.
--
-- After this, the anon/authenticated roles can't read or write the table at
-- all. Only the server route (service role, which bypasses RLS) can insert.

alter table public.subscribers enable row level security;
alter table public.subscribers force row level security;

-- Drop every existing policy on the table (names vary by project).
do $$
declare p record;
begin
  for p in select policyname from pg_policies
           where schemaname = 'public' and tablename = 'subscribers'
  loop
    execute format('drop policy %I on public.subscribers', p.policyname);
  end loop;
end $$;

revoke all on table public.subscribers from anon, authenticated;

-- Duplicate signups return 409, which the API treats as success.
-- Skip this line if a unique constraint on email already exists (it fails
-- if the table already holds the same email twice; remove the duplicates first).
create unique index if not exists subscribers_email_key on public.subscribers (lower(email));

-- Check: RLS on, no policies, no anon grants.
select relrowsecurity as rls_on,
       (select count(*) from pg_policies where schemaname='public' and tablename='subscribers') as policies,
       (select count(*) from information_schema.role_table_grants
         where table_schema='public' and table_name='subscribers' and grantee in ('anon','authenticated')) as public_grants
from pg_class where oid = 'public.subscribers'::regclass;

-- Also confirm RLS is on for every other public table:
select relname as table_without_rls from pg_class c join pg_namespace n on n.oid=c.relnamespace
where n.nspname='public' and c.relkind='r' and not c.relrowsecurity;
