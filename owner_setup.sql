-- ============================================================
-- EA — owner_setup.sql
-- شغّله بعد schema.sql. غيّر الإيميل أدناه إلى إيميل حسابك المسجل.
-- ============================================================

-- 1) اجعل الحساب الصحيح Owner (يعمل من SQL Editor فقط، ولا يمكن عبر الـ API)
update public.profiles
set role = 'owner'
where id = (select id from auth.users where lower(email) = lower('PUT_YOUR_EMAIL_HERE'));

-- 2) تحقق: لازم يظهر صف واحد role = owner
select p.id, u.email, p.role, p.username
from public.profiles p join auth.users u on u.id = p.id
order by (p.role = 'owner') desc;

-- 3) تحقق أن RLS مفعل على كل الجداول (كلها لازم true)
select relname as table_name, relrowsecurity as rls_enabled
from pg_class
where relnamespace = 'public'::regnamespace and relkind = 'r'
order by relname;

-- 4) عرض السياسات الموجودة
select tablename, policyname, cmd, roles
from pg_policies where schemaname = 'public'
order by tablename, policyname;
