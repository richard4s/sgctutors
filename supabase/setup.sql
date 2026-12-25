-- SGC online applications: database setup.
-- Supabase dashboard > SQL Editor > New query > paste all of this > Run.
-- It is safe to run again; it does not delete applications.

create schema if not exists private;          -- not reachable from the website
revoke all on schema private from public;
grant usage on schema private to anon, authenticated;

------------------------------------------------------------------ tables
create table if not exists public.applications (
  id              uuid primary key,
  reference       text not null unique,
  created_at      timestamptz not null default now(),
  status          text not null default 'New' check (status in ('New','In review','Accepted','Declined')),
  admin_notes     text not null default '' check (length(admin_notes) <= 5000),
  surname         text not null,
  first_name      text not null,
  middle_name     text,
  date_of_birth   date not null,
  gender          text not null check (gender in ('Male','Female')),
  email           text,
  phone           text not null,
  marital_status  text,
  state_of_origin text not null,
  lga             text,
  address         text not null,
  nin             text check (nin ~ '^\d{11}$'),
  kin_name        text not null,
  kin_phone       text not null,
  programs        text[] not null check (cardinality(programs) > 0),
  subjects        text[] not null default '{}',
  other_subjects  text,
  consent_name    text not null,              -- who agreed: the student, or a parent or guardian
  consent_as      text not null check (consent_as in ('Student','Parent or guardian')),
  photo_path      text not null,
  search_text     text generated always as (
    lower(surname || ' ' || first_name || ' ' || coalesce(middle_name, '') || ' ' || phone || ' ' || reference)
  ) stored
);
create index if not exists applications_created on public.applications (created_at desc);

create table if not exists private.admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);

------------------------------------------------------------------ who may do what
create or replace function private.is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from private.admins where user_id = (select auth.uid()));
$$;

-- A photo may be uploaded only for an application sent in the last hour.
create or replace function private.photo_expected(file_name text) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.applications
                 where photo_path = file_name and created_at > now() - interval '1 hour');
$$;
revoke all on function private.is_admin(), private.photo_expected(text) from public;
grant execute on function private.is_admin(), private.photo_expected(text) to anon, authenticated;

alter table public.applications enable row level security;
alter table private.admins enable row level security;
revoke all on public.applications from anon, authenticated;
revoke all on private.admins from anon, authenticated;
grant select, delete on public.applications to authenticated;
grant update (status, admin_notes) on public.applications to authenticated;

drop policy if exists "Admin reads applications" on public.applications;
drop policy if exists "Admin updates applications" on public.applications;
drop policy if exists "Admin deletes applications" on public.applications;
create policy "Admin reads applications" on public.applications
  for select to authenticated using ((select private.is_admin()));
create policy "Admin updates applications" on public.applications
  for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "Admin deletes applications" on public.applications
  for delete to authenticated using ((select private.is_admin()));

------------------------------------------------------------------ passport photos (private)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('passports', 'passports', false, 1048576, array['image/jpeg'])
on conflict (id) do update set public = false, file_size_limit = 1048576, allowed_mime_types = array['image/jpeg'];

drop policy if exists "Applicant uploads own passport photo" on storage.objects;
drop policy if exists "Admin reads passport photos" on storage.objects;
drop policy if exists "Admin deletes passport photos" on storage.objects;
create policy "Applicant uploads own passport photo" on storage.objects
  for insert to anon, authenticated with check (bucket_id = 'passports' and private.photo_expected(name));
create policy "Admin reads passport photos" on storage.objects
  for select to authenticated using (bucket_id = 'passports' and (select private.is_admin()));
create policy "Admin deletes passport photos" on storage.objects
  for delete to authenticated using (bucket_id = 'passports' and (select private.is_admin()));

------------------------------------------------------------------ the only way in for the public form
-- Visitors cannot touch the table. They call this function, which checks the
-- details, saves them and returns the reference number.
create or replace function public.submit_application(details jsonb) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  app public.applications;
  key text;
  val text;
  is_minor boolean;
begin
  if details is null or jsonb_typeof(details) <> 'object' or length(details::text) > 10000 then
    raise exception 'The form could not be read. Please try again.';
  end if;

  -- Sending again after a dropped connection returns the first reference.
  select * into app from public.applications where id = (details->>'id')::uuid;
  if found then
    return jsonb_build_object('reference', app.reference, 'photo_path', app.photo_path);
  end if;

  -- Stops a robot from filling the database.
  if (select count(*) from public.applications where created_at > now() - interval '1 day') >= 300 then
    raise exception 'We cannot take more online applications today. Please message us on WhatsApp.';
  end if;

  for key, val in select * from jsonb_each_text(details - 'programs' - 'subjects') loop
    if length(val) > (case when key in ('address', 'other_subjects') then 400 else 120 end) then
      raise exception 'One of the answers is too long: %.', replace(key, '_', ' ');
    end if;
  end loop;
  foreach key in array array['surname','first_name','date_of_birth','gender','phone','state_of_origin',
                             'address','kin_name','kin_phone','consent_name'] loop
    if coalesce(trim(details->>key), '') = '' then
      raise exception 'Please fill in: %.', replace(key, '_', ' ');
    end if;
  end loop;
  if jsonb_typeof(details->'programs') is distinct from 'array' or jsonb_array_length(details->'programs') not between 1 and 20 then
    raise exception 'Please choose at least one programme.';
  end if;
  if jsonb_typeof(details->'subjects') is distinct from 'array' or jsonb_array_length(details->'subjects') > 40 then
    raise exception 'Please check the subjects.';
  end if;
  if exists (select 1 from jsonb_array_elements_text((details->'programs') || (details->'subjects')) v where length(v) > 60) then
    raise exception 'Please check the programmes and subjects.';
  end if;
  if (details->>'phone') !~ '^[0-9+(), /-]{7,60}$' or (details->>'kin_phone') !~ '^[0-9+(), /-]{7,60}$' then
    raise exception 'Please check the phone numbers.';
  end if;
  if nullif(details->>'nin', '') !~ '^\d{11}$' then
    raise exception 'The NIN must be 11 digits.';
  end if;
  if (details->>'date_of_birth')::date not between date '1920-01-01' and current_date - interval '5 years' then
    raise exception 'Please check the date of birth.';
  end if;
  is_minor := (details->>'date_of_birth')::date > current_date - interval '18 years';

  insert into public.applications (
    id, reference, surname, first_name, middle_name, date_of_birth, gender, email, phone, marital_status,
    state_of_origin, lga, address, nin, kin_name, kin_phone, programs, subjects, other_subjects,
    consent_name, consent_as, photo_path)
  values (
    (details->>'id')::uuid,
    'SGC-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8)),
    trim(details->>'surname'), trim(details->>'first_name'), nullif(trim(details->>'middle_name'), ''),
    (details->>'date_of_birth')::date, details->>'gender', nullif(trim(details->>'email'), ''),
    trim(details->>'phone'), nullif(details->>'marital_status', ''),
    details->>'state_of_origin', nullif(trim(details->>'lga'), ''), trim(details->>'address'), nullif(details->>'nin', ''),
    trim(details->>'kin_name'), trim(details->>'kin_phone'),
    array(select jsonb_array_elements_text(details->'programs')),
    array(select jsonb_array_elements_text(details->'subjects')),
    nullif(trim(details->>'other_subjects'), ''),
    trim(details->>'consent_name'), case when is_minor then 'Parent or guardian' else 'Student' end,
    (details->>'id')::uuid || '.jpg')
  returning * into app;
  return jsonb_build_object('reference', app.reference, 'photo_path', app.photo_path);
end;
$$;
revoke all on function public.submit_application(jsonb) from public;
grant execute on function public.submit_application(jsonb) to anon, authenticated;
