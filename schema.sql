-- ============================================================
-- EA — Eclipse Authority | schema.sql
-- آمن لإعادة التشغيل أكثر من مرة (idempotent)
-- شغّله في: Supabase > SQL Editor > New query > الصق > Run
-- ============================================================

create extension if not exists pgcrypto;

-- ------------------------------------------------------------
-- 1) الجداول (لا تنشئ مكرر: إذا موجود يضيف الأعمدة الناقصة فقط)
-- ------------------------------------------------------------
create table if not exists public.profiles (id uuid primary key references auth.users(id) on delete cascade);
alter table public.profiles
  add column if not exists username text,
  add column if not exists display_name text,
  add column if not exists avatar_url text,
  add column if not exists bio text,
  add column if not exists role text default 'member',
  add column if not exists is_public boolean not null default false,
  add column if not exists created_at timestamptz not null default now(),
  add column if not exists updated_at timestamptz not null default now();

create table if not exists public.contact_requests (id uuid primary key default gen_random_uuid());
alter table public.contact_requests
  add column if not exists user_id uuid,
  add column if not exists name text not null default '',
  add column if not exists email text not null default '',
  add column if not exists request_type text not null default 'collaboration',
  add column if not exists subject text not null default '',
  add column if not exists message text not null default '',
  add column if not exists status text not null default 'pending',
  add column if not exists admin_notes text,
  add column if not exists created_at timestamptz not null default now(),
  add column if not exists updated_at timestamptz not null default now();

create table if not exists public.articles (id uuid primary key default gen_random_uuid());
alter table public.articles
  add column if not exists author_id uuid,
  add column if not exists author_name text,
  add column if not exists slug text,
  add column if not exists title_ar text not null default '',
  add column if not exists title_en text not null default '',
  add column if not exists excerpt_ar text not null default '',
  add column if not exists excerpt_en text not null default '',
  add column if not exists content_ar text not null default '',
  add column if not exists content_en text not null default '',
  add column if not exists cover_url text,
  add column if not exists category text not null default 'research',
  add column if not exists tags text[] not null default '{}',
  add column if not exists status text not null default 'draft',
  add column if not exists published_at timestamptz,
  add column if not exists created_at timestamptz not null default now(),
  add column if not exists updated_at timestamptz not null default now();

create table if not exists public.security_reports (id uuid primary key default gen_random_uuid());
alter table public.security_reports
  add column if not exists reporter_id uuid,
  add column if not exists reporter_name text not null default '',
  add column if not exists reporter_email text not null default '',
  add column if not exists title text not null default '',
  add column if not exists affected_system text not null default '',
  add column if not exists description text not null default '',
  add column if not exists safe_proof text not null default '',
  add column if not exists severity text not null default 'low',
  add column if not exists authorized boolean not null default false,
  add column if not exists status text not null default 'new',
  add column if not exists admin_notes text,
  add column if not exists created_at timestamptz not null default now(),
  add column if not exists updated_at timestamptz not null default now();

create table if not exists public.projects (id uuid primary key default gen_random_uuid());
alter table public.projects
  add column if not exists title_ar text not null default '',
  add column if not exists title_en text not null default '',
  add column if not exists description_ar text not null default '',
  add column if not exists description_en text not null default '',
  add column if not exists url text,
  add column if not exists status text not null default 'active',
  add column if not exists is_public boolean not null default true,
  add column if not exists created_by uuid,
  add column if not exists created_at timestamptz not null default now(),
  add column if not exists updated_at timestamptz not null default now();

create table if not exists public.audit_logs (id bigint generated always as identity primary key);
alter table public.audit_logs
  add column if not exists actor_id uuid,
  add column if not exists action text,
  add column if not exists table_name text,
  add column if not exists record_id text,
  add column if not exists details jsonb,
  add column if not exists created_at timestamptz not null default now();

create table if not exists public.organization_settings (key text primary key);
alter table public.organization_settings
  add column if not exists value text not null default '',
  add column if not exists updated_at timestamptz not null default now();

-- ------------------------------------------------------------
-- 2) تنظيف أي سياسات/قيود/تريغرات قديمة غير معروفة على هذه الجداول
--    (حتى لا تتعارض مع السياسات الجديدة). لا يمس البيانات.
-- ------------------------------------------------------------
do $$
declare r record;
begin
  for r in select schemaname, tablename, policyname from pg_policies
           where schemaname = 'public'
             and tablename in ('profiles','contact_requests','articles','security_reports','projects','audit_logs','organization_settings')
  loop
    execute format('drop policy if exists %I on %I.%I', r.policyname, r.schemaname, r.tablename);
  end loop;

  for r in select c.relname, con.conname
           from pg_constraint con join pg_class c on c.oid = con.conrelid
           where con.contype = 'c' and c.relnamespace = 'public'::regnamespace
             and c.relname in ('profiles','contact_requests','articles','security_reports','projects','audit_logs','organization_settings')
  loop
    execute format('alter table public.%I drop constraint if exists %I', r.relname, r.conname);
  end loop;

  for r in select c.relname, tg.tgname
           from pg_trigger tg join pg_class c on c.oid = tg.tgrelid
           where not tg.tgisinternal and c.relnamespace = 'public'::regnamespace
             and c.relname in ('profiles','contact_requests','articles','security_reports','projects','audit_logs','organization_settings')
  loop
    execute format('drop trigger if exists %I on public.%I', r.tgname, r.relname);
  end loop;

  -- أعمدة قديمة NOT NULL بدون قيمة افتراضية كانت ستمنع الإدخال
  for r in select table_name, column_name from information_schema.columns
           where table_schema = 'public'
             and table_name in ('profiles','contact_requests','articles','security_reports','projects')
             and is_nullable = 'NO' and column_default is null and column_name <> 'id'
  loop
    execute format('alter table public.%I alter column %I drop not null', r.table_name, r.column_name);
  end loop;

  -- إذا كان role من نوع enum نحوله إلى text
  if exists (select 1 from information_schema.columns
             where table_schema='public' and table_name='profiles' and column_name='role' and data_type='USER-DEFINED') then
    execute 'alter table public.profiles alter column role drop default';
    execute 'alter table public.profiles alter column role type text using role::text';
  end if;
end $$;

update public.profiles set role = 'member' where role is null or role not in ('owner','admin','moderator','member');
alter table public.profiles alter column role set default 'member';
alter table public.profiles alter column role set not null;

-- ------------------------------------------------------------
-- 3) قيود التحقق من المدخلات (NOT VALID = لا تفحص الصفوف القديمة، تفحص الجديد)
-- ------------------------------------------------------------
alter table public.profiles
  add constraint profiles_role_check check (role in ('owner','admin','moderator','member')),
  add constraint profiles_username_check check (username is null or username ~ '^[A-Za-z0-9_]{3,30}$') not valid,
  add constraint profiles_name_len check (display_name is null or char_length(display_name) <= 60) not valid,
  add constraint profiles_bio_len check (bio is null or char_length(bio) <= 500) not valid,
  add constraint profiles_avatar_https check (avatar_url is null or avatar_url ~ '^https://') not valid;

alter table public.contact_requests
  add constraint cr_name_len check (char_length(name) between 1 and 100) not valid,
  add constraint cr_email_fmt check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' and char_length(email) <= 254) not valid,
  add constraint cr_type check (request_type in ('web_dev','app_dev','security_consult','security_review','collaboration','join')) not valid,
  add constraint cr_subject_len check (char_length(subject) between 1 and 150) not valid,
  add constraint cr_message_len check (char_length(message) between 5 and 3000) not valid,
  add constraint cr_status check (status in ('pending','in_review','approved','rejected','completed')) not valid;

alter table public.articles
  add constraint art_slug check (slug ~ '^[a-z0-9-]{3,80}$') not valid,
  add constraint art_category check (category in ('research','security','development','academy','challenge')) not valid,
  add constraint art_status check (status in ('draft','review','published','archived')) not valid,
  add constraint art_has_title check (char_length(title_ar) > 0 or char_length(title_en) > 0) not valid,
  add constraint art_cover_https check (cover_url is null or cover_url ~ '^https://') not valid,
  add constraint art_len check (char_length(content_ar) <= 60000 and char_length(content_en) <= 60000) not valid;

alter table public.security_reports
  add constraint sr_name_len check (char_length(reporter_name) between 1 and 100) not valid,
  add constraint sr_email_fmt check (reporter_email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' and char_length(reporter_email) <= 254) not valid,
  add constraint sr_title_len check (char_length(title) between 3 and 200) not valid,
  add constraint sr_system_len check (char_length(affected_system) between 1 and 300) not valid,
  add constraint sr_desc_len check (char_length(description) between 10 and 6000) not valid,
  add constraint sr_proof_len check (char_length(safe_proof) <= 4000) not valid,
  add constraint sr_severity check (severity in ('low','medium','high','critical')) not valid,
  add constraint sr_authorized check (authorized = true) not valid,
  add constraint sr_status check (status in ('new','in_review','accepted','rejected','fixed','closed')) not valid;

alter table public.projects
  add constraint pj_status check (status in ('planned','active','completed')) not valid,
  add constraint pj_url_https check (url is null or url ~ '^https://') not valid,
  add constraint pj_has_title check (char_length(title_ar) > 0 or char_length(title_en) > 0) not valid;

alter table public.organization_settings
  add constraint os_key check (key in ('announcement_ar','announcement_en','contact_email')),
  add constraint os_len check (char_length(value) <= 500);

-- ------------------------------------------------------------
-- 4) الفهارس
-- ------------------------------------------------------------
create unique index if not exists profiles_username_key on public.profiles (lower(username));
create unique index if not exists profiles_single_owner on public.profiles (role) where role = 'owner';
create unique index if not exists articles_slug_key on public.articles (slug);
create index if not exists articles_status_pub on public.articles (status, published_at desc);
create index if not exists articles_category on public.articles (category);
create index if not exists cr_status_idx on public.contact_requests (status, created_at desc);
create index if not exists cr_user_idx on public.contact_requests (user_id);
create index if not exists cr_email_idx on public.contact_requests (lower(email), created_at desc);
create index if not exists sr_status_idx on public.security_reports (status, created_at desc);
create index if not exists sr_reporter_idx on public.security_reports (reporter_id);
create index if not exists audit_created on public.audit_logs (created_at desc);

-- ------------------------------------------------------------
-- 5) دوال الصلاحيات (من جهة الخادم)
-- ------------------------------------------------------------
create or replace function public.current_role_name() returns text
language sql stable security definer set search_path = public as
$$ select role from public.profiles where id = auth.uid() $$;

create or replace function public.is_owner() returns boolean
language sql stable security definer set search_path = public as
$$ select coalesce(public.current_role_name() = 'owner', false) $$;

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as
$$ select coalesce(public.current_role_name() in ('owner','admin'), false) $$;

create or replace function public.is_staff() returns boolean
language sql stable security definer set search_path = public as
$$ select coalesce(public.current_role_name() in ('owner','admin','moderator'), false) $$;

-- ------------------------------------------------------------
-- 6) التريغرات
-- ------------------------------------------------------------
create or replace function public.touch_updated_at() returns trigger
language plpgsql as $$ begin new.updated_at := now(); return new; end $$;

-- حماية الدور: فقط المالك يغيّر الأدوار، ولا أحد يصبح/يتغير مالكاً عبر الـ API
create or replace function public.profiles_guard() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  new.id := old.id;
  new.created_at := old.created_at;
  if new.role is distinct from old.role and auth.uid() is not null then
    if not public.is_owner() then raise exception 'forbidden_role_change'; end if;
    if old.role = 'owner' or new.role = 'owner' then raise exception 'owner_protected'; end if;
  end if;
  return new;
end $$;

-- إنشاء ملف شخصي تلقائياً عند التسجيل (دائماً member)
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
declare dn text;
begin
  dn := left(coalesce(nullif(trim(new.raw_user_meta_data->>'display_name'), ''), split_part(new.email, '@', 1)), 60);
  insert into public.profiles (id, username, display_name, role)
  values (new.id, 'user_' || substr(replace(new.id::text, '-', ''), 1, 10), dn, 'member')
  on conflict (id) do nothing;
  return new;
end $$;

-- حماية نموذج التواصل من السبام + منع انتحال الهوية
create or replace function public.contact_guard() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  new.user_id := auth.uid();
  new.status := 'pending';
  new.admin_notes := null;
  if (select count(*) from public.contact_requests
      where lower(email) = lower(new.email) and created_at > now() - interval '1 hour') >= 3 then
    raise exception 'rate_limit';
  end if;
  if (select count(*) from public.contact_requests where created_at > now() - interval '1 minute') >= 30 then
    raise exception 'rate_limit';
  end if;
  return new;
end $$;

create or replace function public.report_guard() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  new.reporter_id := auth.uid();
  new.status := 'new';
  new.admin_notes := null;
  if (select count(*) from public.security_reports
      where lower(reporter_email) = lower(new.reporter_email) and created_at > now() - interval '1 hour') >= 3 then
    raise exception 'rate_limit';
  end if;
  if (select count(*) from public.security_reports where created_at > now() - interval '1 minute') >= 20 then
    raise exception 'rate_limit';
  end if;
  return new;
end $$;

create or replace function public.articles_guard() returns trigger
language plpgsql as $$
begin
  if tg_op = 'INSERT' and new.author_id is null then new.author_id := auth.uid(); end if;
  if new.status = 'published' and new.published_at is null then new.published_at := now(); end if;
  return new;
end $$;

-- سجل الأنشطة الإدارية (يسجل فقط أفعال الطاقم، من جهة الخادم)
create or replace function public.audit_row() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  j_old jsonb := case when tg_op in ('UPDATE','DELETE') then to_jsonb(old) end;
  j_new jsonb := case when tg_op in ('INSERT','UPDATE') then to_jsonb(new) end;
begin
  if auth.uid() is null or not public.is_staff() then return null; end if;
  insert into public.audit_logs (actor_id, action, table_name, record_id, details)
  values (
    auth.uid(), tg_op, tg_table_name, coalesce(j_new->>'id', j_old->>'id'),
    jsonb_strip_nulls(jsonb_build_object(
      'title', coalesce(j_new->>'title_en', j_new->>'title_ar', j_old->>'title_en', j_old->>'title_ar'),
      'old_status', j_old->>'status', 'new_status', j_new->>'status',
      'old_role', j_old->>'role', 'new_role', j_new->>'role'))
  );
  return null;
end $$;

create trigger profiles_guard_t before update on public.profiles for each row execute function public.profiles_guard();
create trigger profiles_touch before update on public.profiles for each row execute function public.touch_updated_at();
create trigger profiles_audit after update on public.profiles for each row when (old.role is distinct from new.role) execute function public.audit_row();

create trigger cr_guard before insert on public.contact_requests for each row execute function public.contact_guard();
create trigger cr_touch before update on public.contact_requests for each row execute function public.touch_updated_at();
create trigger cr_audit after update or delete on public.contact_requests for each row execute function public.audit_row();

create trigger sr_guard before insert on public.security_reports for each row execute function public.report_guard();
create trigger sr_touch before update on public.security_reports for each row execute function public.touch_updated_at();
create trigger sr_audit after update or delete on public.security_reports for each row execute function public.audit_row();

create trigger art_guard before insert or update on public.articles for each row execute function public.articles_guard();
create trigger art_touch before update on public.articles for each row execute function public.touch_updated_at();
create trigger art_audit after insert or update or delete on public.articles for each row execute function public.audit_row();

create trigger pj_touch before update on public.projects for each row execute function public.touch_updated_at();
create trigger pj_audit after insert or update or delete on public.projects for each row execute function public.audit_row();

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- ملفات شخصية للحسابات الموجودة مسبقاً (دائماً member)
insert into public.profiles (id, username, display_name, role)
select u.id, 'user_' || substr(replace(u.id::text, '-', ''), 1, 10),
       left(coalesce(nullif(trim(u.raw_user_meta_data->>'display_name'), ''), split_part(u.email, '@', 1)), 60), 'member'
from auth.users u
where not exists (select 1 from public.profiles p where p.id = u.id);

update public.profiles p
set username = 'user_' || substr(replace(p.id::text, '-', ''), 1, 10)
where p.username is null;

-- ------------------------------------------------------------
-- 7) Row Level Security
-- ------------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.contact_requests enable row level security;
alter table public.articles enable row level security;
alter table public.security_reports enable row level security;
alter table public.projects enable row level security;
alter table public.audit_logs enable row level security;
alter table public.organization_settings enable row level security;

-- profiles
create policy profiles_select on public.profiles for select to anon, authenticated
  using (is_public or id = auth.uid() or public.is_staff());
create policy profiles_update_own on public.profiles for update to authenticated
  using (id = auth.uid()) with check (id = auth.uid());
create policy profiles_update_owner on public.profiles for update to authenticated
  using (public.is_owner()) with check (public.is_owner());

-- contact_requests
create policy cr_insert on public.contact_requests for insert to anon, authenticated with check (true);
create policy cr_select on public.contact_requests for select to authenticated
  using (public.is_admin() or user_id = auth.uid());
create policy cr_update on public.contact_requests for update to authenticated
  using (public.is_admin()) with check (public.is_admin());
create policy cr_delete on public.contact_requests for delete to authenticated using (public.is_owner());

-- articles
create policy art_select_public on public.articles for select to anon, authenticated using (status = 'published');
create policy art_select_staff on public.articles for select to authenticated using (public.is_staff());
create policy art_insert on public.articles for insert to authenticated
  with check (public.is_admin()
    or (public.current_role_name() = 'moderator' and status in ('draft','review') and author_id = auth.uid()));
create policy art_update on public.articles for update to authenticated
  using (public.is_admin()
    or (public.current_role_name() = 'moderator' and author_id = auth.uid() and status in ('draft','review')))
  with check (public.is_admin()
    or (public.current_role_name() = 'moderator' and author_id = auth.uid() and status in ('draft','review')));
create policy art_delete on public.articles for delete to authenticated using (public.is_admin());

-- security_reports
create policy sr_insert on public.security_reports for insert to anon, authenticated with check (authorized = true);
create policy sr_select on public.security_reports for select to authenticated
  using (public.is_admin() or reporter_id = auth.uid());
create policy sr_update on public.security_reports for update to authenticated
  using (public.is_admin()) with check (public.is_admin());
create policy sr_delete on public.security_reports for delete to authenticated using (public.is_owner());

-- projects
create policy pj_select on public.projects for select to anon, authenticated
  using (is_public or public.is_staff());
create policy pj_write on public.projects for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- audit_logs (قراءة للإدارة فقط، الكتابة عبر التريغرات فقط)
create policy audit_select on public.audit_logs for select to authenticated using (public.is_admin());

-- organization_settings
create policy os_select on public.organization_settings for select to anon, authenticated using (true);
create policy os_write on public.organization_settings for all to authenticated
  using (public.is_owner()) with check (public.is_owner());

-- ------------------------------------------------------------
-- 8) الصلاحيات على مستوى الجداول + إحصائيات عامة حقيقية
-- ------------------------------------------------------------
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on all tables in schema public to authenticated;
grant select on public.articles, public.projects, public.organization_settings, public.profiles to anon;
grant insert on public.contact_requests, public.security_reports to anon;
revoke insert, update, delete on public.audit_logs from anon, authenticated;
revoke delete on public.profiles from anon, authenticated;
revoke all on public.audit_logs from anon;
grant usage, select on all sequences in schema public to anon, authenticated;

create or replace function public.get_public_stats() returns json
language sql stable security definer set search_path = public as $$
  select json_build_object(
    'members',  (select count(*) from public.profiles),
    'articles', (select count(*) from public.articles where status = 'published'),
    'projects', (select count(*) from public.projects where is_public)
  )
$$;
grant execute on function public.get_public_stats() to anon, authenticated;

notify pgrst, 'reload schema';
