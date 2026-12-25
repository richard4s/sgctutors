-- Gives one login access to the applications.
-- First create the login: Supabase dashboard > Authentication > Users > Add user.
-- Then paste this in the SQL Editor, put that login's email between the quotes
-- below, and run it. Change the email in the SQL Editor only, not in this file.
do $$
declare
  admin_email text := 'ADMIN-EMAIL-HERE';
begin
  insert into private.admins (user_id)
    select id from auth.users where email = lower(trim(admin_email))
    on conflict do nothing;
  if not exists (select 1 from private.admins a join auth.users u on u.id = a.user_id where u.email = lower(trim(admin_email))) then
    raise exception 'No login found for %. Create it under Authentication > Users first.', admin_email;
  end if;
end $$;

-- To remove someone, delete their login under Authentication > Users.
