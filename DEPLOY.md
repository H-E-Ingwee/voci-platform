# Deploy VOCI Platform to Vercel

## 1. Push repository

Push `voci-platform` to GitHub.

## 2. Import in Vercel

1. [vercel.com/new](https://vercel.com/new) → Import the repo
2. Root directory: `voci-platform` (if monorepo) or project root
3. Framework preset: **Next.js**

## 3. Environment variables

| Variable | Value |
|----------|--------|
| `NEXT_PUBLIC_SITE_URL` | `https://vociglobal.site` |
| `NEXT_PUBLIC_DEMO_MODE` | `false` (when Supabase ready) |
| `NEXT_PUBLIC_SUPABASE_URL` | From Supabase dashboard |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | From Supabase dashboard |
| `SUPABASE_SERVICE_ROLE_KEY` | Server only — never expose client-side |
| `RESEND_API_KEY` | Optional |

For a **preview/demo** deployment without Supabase, set `NEXT_PUBLIC_DEMO_MODE=true`.

## 4. Custom domain

Vercel → Project → Settings → Domains → Add `vociglobal.site` and `www.vociglobal.site`.

Update DNS at your registrar per Vercel instructions (A/CNAME records).

## 5. Supabase production

1. Run `supabase/migrations/001_initial.sql`
2. Run `supabase/seed.sql`
3. Enable Auth (email) and create founder profile linked to auth.users

## 6. Smoke test

- [ ] Home, Apply, Partner forms submit
- [ ] Login as founder@voci.demo (demo) or real account
- [ ] Admin: review application, export CSV
- [ ] Member: check-in, submit assignment, hub post
- [ ] Voice Levels assessment saves
