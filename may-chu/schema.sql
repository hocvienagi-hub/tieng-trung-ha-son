-- Máy chủ tài khoản và mã khóa của app Tiếng Trung Hà Sơn (Postgres / Supabase).
-- Toàn bộ bảng nằm trong schema "hs", không mở ra ngoài. App chỉ gọi được các hàm public.hs_*.
-- KHÔNG ghi mã khóa thật hay mã thiết lập quản trị vào tệp này: kho mã nguồn đang công khai.
create schema if not exists extensions;
create extension if not exists pgcrypto with schema extensions;
create schema if not exists hs;
revoke all on schema hs from public;

create table if not exists hs.accounts (
  id uuid primary key default gen_random_uuid(),
  phone text not null unique,
  name text not null,
  pw text not null,
  progress jsonb not null default '{"stars":{},"weak":{},"days":[]}',
  created_at timestamptz not null default now(),
  seen_at timestamptz not null default now()
);
create table if not exists hs.codes (
  code text primary key check (code ~ '^HS[2-9A-HJ-NP-Z]{12}$'),
  no serial unique,
  account_id uuid unique references hs.accounts(id),
  used_at timestamptz,
  locked boolean not null default false,
  sold boolean not null default false,
  note text not null default '',
  devices int not null default 2 check (devices between 1 and 20),
  created_at timestamptz not null default now()
);
create table if not exists hs.sessions (
  token bytea primary key,
  account_id uuid not null references hs.accounts(id) on delete cascade,
  device text not null,
  label text not null default '',
  created_at timestamptz not null default now(),
  seen_at timestamptz not null default now(),
  unique (account_id, device)
);
create table if not exists hs.decks (
  account_id uuid not null references hs.accounts(id) on delete cascade,
  id text not null,
  body jsonb,                       -- null: người học đã xóa bài
  mt bigint not null,
  updated_at timestamptz not null default clock_timestamp(),
  primary key (account_id, id)
);
create table if not exists hs.study_log (
  account_id uuid not null references hs.accounts(id) on delete cascade,
  id text not null,
  at timestamptz not null,
  unit text not null,
  title text not null,
  act text not null,
  stars int not null,
  primary key (account_id, id)
);
create index if not exists study_log_at on hs.study_log (account_id, at desc);
create table if not exists hs.attempts (key text not null, at timestamptz not null default now());
create index if not exists attempts_key on hs.attempts (key, at);
create table if not exists hs.admins (phone text primary key, pw text not null);
create table if not exists hs.admin_setup (hash bytea primary key);  -- mã thiết lập dùng một lần
create table if not exists hs.admin_sessions (token bytea primary key, phone text not null references hs.admins(phone) on delete cascade, until timestamptz not null);

-- Lớp chặn thứ hai: kể cả khi schema bị mở nhầm, không ai đọc được bảng.
do $$ declare t text; begin
  for t in select tablename from pg_tables where schemaname = 'hs' loop
    execute format('alter table hs.%I enable row level security', t);
    execute format('revoke all on hs.%I from public', t);
  end loop;
end $$;

/* ---------- hàm dùng trong nội bộ ---------- */
create or replace function hs.h(t text) returns bytea language sql immutable set search_path = '' as $$ select extensions.digest(coalesce(t, ''), 'sha256') $$;
create or replace function hs.new_token() returns text language sql volatile set search_path = '' as $$ select encode(extensions.gen_random_bytes(32), 'hex') $$;
create or replace function hs.err(e text) returns jsonb language sql immutable set search_path = '' as $$ select jsonb_build_object('err', e) $$;

create or replace function hs.norm_phone(t text) returns text language plpgsql immutable set search_path = '' as $$
declare p text := regexp_replace(coalesce(t, ''), '[^0-9]', '', 'g');
begin
  if p like '0084%' then p := '0' || substr(p, 5); elsif p like '84%' and length(p) = 11 then p := '0' || substr(p, 3); end if;
  return case when p ~ '^0[35789][0-9]{8}$' then p end;
end $$;

create or replace function hs.norm_code(t text) returns text language sql immutable set search_path = '' as $$
  select case when c like 'HS%' and length(c) = 14 then c else 'HS' || c end from (select regexp_replace(upper(coalesce(t, '')), '[^A-Z0-9]', '', 'g') c) x $$;

create or replace function hs.new_code() returns text language plpgsql volatile set search_path = '' as $$
declare a text := '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'; b bytea := extensions.gen_random_bytes(12); r text := 'HS'; -- 32 ký tự, bỏ 0 O 1 I
begin for i in 0..11 loop r := r || substr(a, 1 + get_byte(b, i) % 32, 1); end loop; return r; end $$;

-- Quá 8 lần sai trong 15 phút thì tạm khóa thử tiếp.
create or replace function hs.too_many(k text) returns boolean language sql volatile set search_path = '' as $$ select count(*) >= 8 from hs.attempts where key = k and at > now() - interval '15 minutes' $$;
create or replace function hs.miss(k text) returns void language sql volatile set search_path = '' as $$
  delete from hs.attempts where at < now() - interval '1 day'; insert into hs.attempts(key) values (k) $$;

create or replace function hs.merge_progress(a jsonb, b jsonb, pulled boolean) returns jsonb language sql immutable set search_path = '' as $$
  with s as (
    select u.key k, x.key act, max(x.value::int) n
    from (values (coalesce(a->'stars', '{}')), (coalesce(b->'stars', '{}'))) v(j), jsonb_each(v.j) u, jsonb_each_text(u.value) x
    where x.value ~ '^[0-3]$' group by 1, 2
  ), g as (select k, jsonb_object_agg(act, n) o from s group by k)
  select jsonb_build_object(
    'stars', coalesce((select jsonb_object_agg(k, o) from g), '{}'),
    'weak', case when pulled then coalesce(b->'weak', '{}') else coalesce(a->'weak', '{}') || coalesce(b->'weak', '{}') end,
    'days', coalesce((select jsonb_agg(d order by d) from (select distinct d from (values (coalesce(a->'days', '[]')), (coalesce(b->'days', '[]'))) v(j), jsonb_array_elements_text(v.j) d where d ~ '^\d{4}-\d\d-\d\d$') q), '[]')) $$;

-- Mở phiên trên một máy. Vượt số máy cho phép thì máy lâu không dùng nhất bị đăng xuất.
create or replace function hs.open_session(acc uuid, dev text, lab text) returns jsonb language plpgsql volatile set search_path = '' as $$
declare t text := hs.new_token(); n int; a hs.accounts;
begin
  dev := left(coalesce(nullif(dev, ''), t), 80);
  select devices into n from hs.codes where account_id = acc for update;
  insert into hs.sessions(token, account_id, device, label) values (hs.h(t), acc, dev, left(coalesce(lab, ''), 80))
    on conflict (account_id, device) do update set token = excluded.token, label = excluded.label, created_at = now(), seen_at = now();
  delete from hs.sessions where account_id = acc and device <> dev and device not in
    (select device from hs.sessions where account_id = acc and device <> dev order by seen_at desc limit n - 1);
  update hs.accounts set seen_at = now() where id = acc returning * into a;
  return jsonb_build_object('token', t, 'id', a.id, 'name', a.name, 'phone', a.phone);
end $$;

/* ---------- hàm app gọi ---------- */
create or replace function public.hs_register(phone text, name text, pw text, code text, device text, label text) returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare p text := hs.norm_phone(phone); nm text := left(btrim(coalesce(name, '')), 80); c hs.codes; acc uuid; k text;
begin
  if p is null then return hs.err('sdt'); end if;
  if nm = '' then return hs.err('ten'); end if;
  if length(coalesce(pw, '')) < 6 or octet_length(pw) > 72 then return hs.err('mk_ngan'); end if;
  k := 'dk:' || p; if hs.too_many(k) then return hs.err('thu_nhieu'); end if;
  if exists (select 1 from hs.accounts a where a.phone = p) then return hs.err('sdt_da_co'); end if;
  select * into c from hs.codes x where x.code = hs.norm_code(hs_register.code) for update;
  if not found then perform hs.miss(k); return hs.err('ma_sai'); end if;
  if c.locked then return hs.err('ma_khoa'); end if;
  if c.account_id is not null then perform hs.miss(k); return hs.err('ma_da_dung'); end if;
  begin
    insert into hs.accounts(phone, name, pw) values (p, nm, extensions.crypt(hs_register.pw, extensions.gen_salt('bf', 10))) returning id into acc;
  exception when unique_violation then return hs.err('sdt_da_co'); end;
  update hs.codes x set account_id = acc, used_at = now(), sold = true where x.code = c.code;
  return hs.open_session(acc, device, label);
end $$;

create or replace function public.hs_login(phone text, pw text, device text, label text) returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare p text := hs.norm_phone(phone); a hs.accounts; k text;
begin
  if p is null then return hs.err('sdt'); end if;
  k := 'dn:' || p; if hs.too_many(k) then return hs.err('thu_nhieu'); end if;
  select * into a from hs.accounts x where x.phone = p;
  if a.id is null or a.pw <> extensions.crypt(coalesce(hs_login.pw, ''), a.pw) then perform hs.miss(k); return hs.err('sai_mk'); end if;
  if exists (select 1 from hs.codes c where c.account_id = a.id and c.locked) then return hs.err('ma_khoa'); end if;
  delete from hs.attempts where key = k;
  return hs.open_session(a.id, device, label);
end $$;

-- Quên mật khẩu: chứng minh bằng mã khóa đã dùng khi đăng ký.
create or replace function public.hs_reset(phone text, code text, pw text, device text, label text) returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare p text := hs.norm_phone(phone); acc uuid; lk boolean; k text;
begin
  if p is null then return hs.err('sdt'); end if;
  if length(coalesce(pw, '')) < 6 or octet_length(pw) > 72 then return hs.err('mk_ngan'); end if;
  k := 'qm:' || p; if hs.too_many(k) then return hs.err('thu_nhieu'); end if;
  select a.id, c.locked into acc, lk from hs.accounts a join hs.codes c on c.account_id = a.id where a.phone = p and c.code = hs.norm_code(hs_reset.code);
  if acc is null then perform hs.miss(k); return hs.err('khong_khop'); end if;
  if lk then return hs.err('ma_khoa'); end if;
  update hs.accounts a set pw = extensions.crypt(hs_reset.pw, extensions.gen_salt('bf', 10)) where a.id = acc;
  delete from hs.sessions where account_id = acc; delete from hs.attempts where key in (k, 'dn:' || p);
  return hs.open_session(acc, device, label);
end $$;

-- Gửi phần mới trên máy lên, nhận phần mới từ tài khoản về. Số sao không bao giờ giảm, ngày học không bao giờ mất.
create or replace function public.hs_sync(token text, progress jsonb, pulled boolean, decks jsonb, logs jsonb, since timestamptz) returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare acc uuid; pr jsonb; a hs.accounts; t0 timestamptz;
begin
  update hs.sessions s set seen_at = now() where s.token = hs.h(hs_sync.token) returning account_id into acc;
  if acc is null then return hs.err('het_phien'); end if;
  if exists (select 1 from hs.codes c where c.account_id = acc and c.locked) then return hs.err('ma_khoa'); end if;
  if pg_column_size(progress) > 2000000 or pg_column_size(decks) > 8000000 or jsonb_array_length(coalesce(decks, '[]')) > 300 or jsonb_array_length(coalesce(logs, '[]')) > 1000 then return hs.err('qua_lon'); end if;
  select * into a from hs.accounts x where x.id = acc for update;
  t0 := clock_timestamp();
  pr := hs.merge_progress(a.progress, coalesce(hs_sync.progress, '{}'), coalesce(pulled, false));
  update hs.accounts x set progress = pr, seen_at = now() where x.id = acc;
  insert into hs.decks as d (account_id, id, body, mt)
    select distinct on (left(e->>'id', 60)) acc, left(e->>'id', 60), nullif(e->'body', 'null'), least((e->>'mt')::bigint, (extract(epoch from now()) * 1000)::bigint + 60000)
    from jsonb_array_elements(coalesce(hs_sync.decks, '[]')) e where e->>'id' is not null and e->>'mt' ~ '^\d{1,15}$' order by left(e->>'id', 60), (e->>'mt')::bigint desc
    on conflict (account_id, id) do update set body = excluded.body, mt = excluded.mt, updated_at = clock_timestamp() where excluded.mt >= d.mt;
  insert into hs.study_log (account_id, id, at, unit, title, act, stars)
    select acc, left(e->>'id', 60), least(to_timestamp((e->>'at')::bigint / 1000.0), now()), left(coalesce(e->>'unit', ''), 80), left(coalesce(e->>'title', ''), 120), left(coalesce(e->>'act', ''), 20), (e->>'stars')::int
    from jsonb_array_elements(coalesce(hs_sync.logs, '[]')) e where e->>'id' is not null and e->>'at' ~ '^\d{1,15}$' and e->>'stars' ~ '^[0-3]$'
    on conflict do nothing;
  return jsonb_build_object('progress', pr, 'name', a.name, 'phone', a.phone, 'now', t0,
    'decks', coalesce((select jsonb_agg(jsonb_build_object('id', d.id, 'body', d.body, 'mt', d.mt)) from hs.decks d where d.account_id = acc and (since is null or d.updated_at >= since)), '[]'),
    'log_total', (select count(*) from hs.study_log l where l.account_id = acc),
    'logs', coalesce((select jsonb_agg(jsonb_build_object('id', q.id, 'at', (extract(epoch from q.at) * 1000)::bigint, 'unit', q.unit, 'title', q.title, 'act', q.act, 'stars', q.stars) order by q.at desc) from (select * from hs.study_log l where l.account_id = acc order by l.at desc limit 100) q), '[]'));
end $$;

-- Xem các lượt học cũ hơn, 100 lượt một lần.
create or replace function public.hs_history(token text, before bigint) returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare acc uuid;
begin
  select account_id into acc from hs.sessions s where s.token = hs.h(hs_history.token);
  if acc is null then return hs.err('het_phien'); end if;
  if exists (select 1 from hs.codes c where c.account_id = acc and c.locked) then return hs.err('ma_khoa'); end if;
  return jsonb_build_object('logs', coalesce((select jsonb_agg(jsonb_build_object('id', q.id, 'at', (extract(epoch from q.at) * 1000)::bigint, 'unit', q.unit, 'title', q.title, 'act', q.act, 'stars', q.stars) order by q.at desc)
    from (select * from hs.study_log l where l.account_id = acc and l.at < to_timestamp(before / 1000.0) order by l.at desc limit 100) q), '[]'));
end $$;

create or replace function public.hs_logout(token text) returns jsonb language sql volatile security definer set search_path = '' as $$
  delete from hs.sessions s where s.token = hs.h(hs_logout.token); select '{"ok":true}'::jsonb $$;

/* ---------- trang quản trị ---------- */
create or replace function hs.is_admin(t text) returns boolean language sql stable set search_path = '' as $$ select exists (select 1 from hs.admin_sessions where token = hs.h(t) and until > now()) $$;
create or replace function hs.open_admin(p text) returns jsonb language plpgsql volatile set search_path = '' as $$
declare t text := hs.new_token(); begin
  delete from hs.admin_sessions where until < now(); insert into hs.admin_sessions values (hs.h(t), p, now() + interval '12 hours'); return jsonb_build_object('token', t); end $$;

create or replace function public.hs_admin_setup(setup text, phone text, pw text) returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare p text := hs.norm_phone(phone);
begin
  if p is null then return hs.err('sdt'); end if;
  if length(coalesce(pw, '')) < 8 or octet_length(pw) > 72 then return hs.err('mk_ngan_qt'); end if;
  if hs.too_many('thiet_lap') then return hs.err('thu_nhieu'); end if;
  delete from hs.admin_setup where hash = hs.h(btrim(setup));
  if not found then perform hs.miss('thiet_lap'); return hs.err('ma_tl_sai'); end if;
  insert into hs.admins as a values (p, extensions.crypt(hs_admin_setup.pw, extensions.gen_salt('bf', 11))) on conflict on constraint admins_pkey do update set pw = excluded.pw;
  delete from hs.admin_sessions s where s.phone = p;
  return hs.open_admin(p);
end $$;

create or replace function public.hs_admin_login(phone text, pw text) returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare p text := hs.norm_phone(phone); h text; k text := 'qt:' || coalesce(p, '');
begin
  if hs.too_many(k) then return hs.err('thu_nhieu'); end if;
  select a.pw into h from hs.admins a where a.phone = p;
  if h is null or h <> extensions.crypt(coalesce(hs_admin_login.pw, ''), h) then perform hs.miss(k); return hs.err('sai_mk'); end if;
  delete from hs.attempts where key = k;
  return hs.open_admin(p);
end $$;

create or replace function public.hs_admin_list(token text) returns jsonb language plpgsql volatile security definer set search_path = '' as $$
begin
  if not hs.is_admin(token) then return hs.err('het_phien'); end if;
  return jsonb_build_object('codes', coalesce((select jsonb_agg(jsonb_build_object('no', c.no, 'code', c.code, 'locked', c.locked, 'sold', c.sold, 'note', c.note, 'devices', c.devices, 'used_at', c.used_at,
    'name', a.name, 'phone', a.phone, 'seen_at', a.seen_at, 'days', jsonb_array_length(a.progress->'days'),
    'on', (select count(*) from hs.sessions s where s.account_id = a.id)) order by c.no) from hs.codes c left join hs.accounts a on a.id = c.account_id), '[]'));
end $$;

create or replace function public.hs_admin_update(token text, code text, locked boolean, sold boolean, note text, devices int) returns jsonb language plpgsql volatile security definer set search_path = '' as $$
begin
  if not hs.is_admin(token) then return hs.err('het_phien'); end if;
  update hs.codes c set locked = coalesce(hs_admin_update.locked, c.locked), sold = coalesce(hs_admin_update.sold, c.sold), note = coalesce(left(hs_admin_update.note, 200), c.note), devices = coalesce(least(greatest(hs_admin_update.devices, 1), 20), c.devices) where c.code = hs_admin_update.code;
  return case when found then '{"ok":true}'::jsonb else hs.err('ma_sai') end;
end $$;

create or replace function public.hs_admin_create(token text, n int, note text) returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare r text[] := '{}'; c text;
begin
  if not hs.is_admin(token) then return hs.err('het_phien'); end if;
  for i in 1..least(greatest(coalesce(n, 0), 0), 1000) loop
    insert into hs.codes(code, note) values (hs.new_code(), left(coalesce(hs_admin_create.note, ''), 200)) returning codes.code into c; r := r || c;
  end loop;
  return jsonb_build_object('codes', to_jsonb(r));
end $$;

create or replace function public.hs_admin_password(token text, code text, pw text) returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare acc uuid; ph text;
begin
  if not hs.is_admin(token) then return hs.err('het_phien'); end if;
  if length(coalesce(pw, '')) < 6 or octet_length(pw) > 72 then return hs.err('mk_ngan'); end if;
  select c.account_id into acc from hs.codes c where c.code = hs_admin_password.code;
  if acc is null then return hs.err('ma_sai'); end if;
  update hs.accounts a set pw = extensions.crypt(hs_admin_password.pw, extensions.gen_salt('bf', 10)) where a.id = acc returning a.phone into ph;
  delete from hs.sessions where account_id = acc; delete from hs.attempts where key = 'dn:' || ph;
  return '{"ok":true}';
end $$;

create or replace function public.hs_admin_phone(token text, code text, phone text) returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare p text := hs.norm_phone(phone);
begin
  if not hs.is_admin(token) then return hs.err('het_phien'); end if;
  if p is null then return hs.err('sdt'); end if;
  update hs.accounts a set phone = p where a.id = (select c.account_id from hs.codes c where c.code = hs_admin_phone.code);
  return case when found then '{"ok":true}'::jsonb else hs.err('ma_sai') end;
exception when unique_violation then return hs.err('sdt_da_co');
end $$;

-- Bản sao lưu toàn bộ dữ liệu học, không kèm mật khẩu.
create or replace function public.hs_admin_backup(token text) returns jsonb language plpgsql volatile security definer set search_path = '' as $$
begin
  if not hs.is_admin(token) then return hs.err('het_phien'); end if;
  return jsonb_build_object('at', now(),
    'codes', coalesce((select jsonb_agg(to_jsonb(c)) from hs.codes c), '[]'),
    'accounts', coalesce((select jsonb_agg(to_jsonb(a) - 'pw') from hs.accounts a), '[]'),
    'decks', coalesce((select jsonb_agg(to_jsonb(d)) from hs.decks d), '[]'),
    'study_log', coalesce((select jsonb_agg(to_jsonb(l)) from hs.study_log l), '[]'));
end $$;

/* ---------- quyền ---------- */
revoke execute on all functions in schema hs from public;
do $$ declare f regprocedure; begin
  for f in select p.oid::regprocedure from pg_proc p join pg_namespace n on n.oid = p.pronamespace where n.nspname = 'public' and p.proname like 'hs\_%' loop
    execute format('revoke execute on function %s from public', f); execute format('grant execute on function %s to anon', f);
  end loop;
end $$;
