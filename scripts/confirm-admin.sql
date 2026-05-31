-- Run once in Supabase → SQL Editor if npm run setup:admin cannot run
-- (requires service role key locally). Confirms superadmin and sets founder role.

UPDATE auth.users
SET
  email_confirmed_at = COALESCE(email_confirmed_at, now()),
  raw_user_meta_data = COALESCE(raw_user_meta_data, '{}'::jsonb) || jsonb_build_object(
    'full_name', 'VOCI Super Admin',
    'role', 'founder'
  )
WHERE lower(email) = lower('vociglobal@gmail.com');

INSERT INTO public.profiles (id, email, full_name, role)
SELECT id, email, 'VOCI Super Admin', 'founder'::user_role
FROM auth.users
WHERE lower(email) = lower('vociglobal@gmail.com')
ON CONFLICT (id) DO UPDATE
SET role = 'founder'::user_role,
    full_name = EXCLUDED.full_name,
    email = EXCLUDED.email;
