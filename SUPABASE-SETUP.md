# Turning on online applications

`apply.html` is the form. `admin.html` is the admin's page: sign in, read, update, print and delete applications. Both need a Supabase project. Until step 5 is done, the form tells visitors to use WhatsApp.

1. **Create the project.** Sign in at https://supabase.com/dashboard and choose New project. Pick a region in Europe (London is a good choice for Lagos). Keep the database password somewhere safe; the website does not need it.
2. **Create the tables.** Open SQL Editor, paste all of `supabase/setup.sql` and press Run.
3. **Create the admin's login.** Go to Authentication > Users > Add user > Create new user. Enter the admin's email and a long password that is used nowhere else, and confirm the email automatically if asked.
4. **Give that login access.** In the SQL Editor, paste `supabase/add-admin.sql`, put the admin's email in it and press Run. A login has no access until this is done.
5. **Connect the website.** Press Connect at the top of the project, copy the project URL and the **publishable** key (it starts with `sb_publishable_`), and put them in `js/config.js` as `supabaseUrl` and `supabaseKey`.
6. **Close sign-ups.** Under Authentication > Sign In / Providers, turn off "Allow new users to sign up". Strangers could not read anything even with a login, but nobody else needs one.
7. **Try it.** Send a test application, open it at `/admin.html`, then delete it. Then commit and push so Netlify publishes it.

## Keep safe
- Never put the **secret** key (`sb_secret_...`) or the database password in these files. Anyone can read the website's files. The publishable key is made to be public.
- Delete applications you no longer need. Deleting one also deletes its photo.

## Good to know
- Supabase pauses a free project after a week with no activity, and the form stops working until you restore it in the dashboard. The free plan also has no automatic backups. The Pro plan removes both limits.
- The form accepts at most 300 applications a day, so a robot cannot fill the database. The number is in `supabase/setup.sql`.
- If the admin forgets the password, delete the login under Authentication > Users and repeat steps 3 and 4. Applications are not affected.
- The programme and subject lists are in `apply.html`.
