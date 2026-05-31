# Deploy VOCI Platform to Vercel + Supabase (free tier)

## Stack

| Layer | Service |
|-------|---------|
| Hosting | Vercel (Hobby) |
| Database + Auth + Storage | Supabase (free) |
| Email | Resend (optional, free tier) |
| Source | GitHub |

**Recommendation:** Use Supabase (not Firebase) — schema, RLS, and Next.js integration are already built.

---

## 1. Supabase project setup

1. Create project at [supabase.com](https://supabase.com) (region: EU or closest to Kenya)
2. Run SQL migrations in order:
   - `supabase/migrations/001_initial.sql`
   - `supabase/migrations/002_gallery_items.sql`
   - `supabase/migrations/003_partners.sql`
   - `supabase/migrations/004_platform_extensions.sql`
3. Run `supabase/seed.sql`
4. **Storage buckets** (Dashboard → Storage): create `gallery`, `partner-logos`, `submissions`, `avatars` (public read for gallery/partner-logos/avatars)
5. Apply policies from `supabase/storage.sql` comments
6. **Founder account:**
   - Auth → Users → Invite `founder@vociglobal.site`
   - SQL: `UPDATE profiles SET role = 'founder' WHERE email = 'founder@vociglobal.site';`

---

## 2. Vercel environment variables

| Variable | Production | Preview |
|----------|------------|---------|
| `NEXT_PUBLIC_SITE_URL` | `https://vociglobal.site` | Preview URL |
| `NEXT_PUBLIC_SUPABASE_URL` | From Supabase | Same or skip |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | From Supabase | Same |
| `SUPABASE_SERVICE_ROLE_KEY` | Server only | Server only |
| `NEXT_PUBLIC_DEMO_MODE` | `false` | `true` (optional) |
| `RESEND_API_KEY` | Optional | Optional |

Never expose `SUPABASE_SERVICE_ROLE_KEY` client-side.

---

## 3. Custom domain

Vercel → Settings → Domains → Add `vociglobal.site` and `www.vociglobal.site`.

---

## 4. Go-live smoke test

- [ ] Home, gallery, partners marquee load
- [ ] Apply form → appears in `/admin/applications`
- [ ] Admin approves application → invite email sent
- [ ] Member signs in → portal dashboard
- [ ] Session check-in persists after refresh
- [ ] Assignment submit (file or link)
- [ ] Admin grade submission
- [ ] Voice level assessment saves
- [ ] Gallery + partners CMS upload works
- [ ] Contact form saves (production)
- [ ] Announcement appears in portal notifications

---

## 5. CI

GitHub Actions runs lint + build on PRs (`.github/workflows/ci.yml`).

---

## 6. Backups

Free tier: export SQL weekly from Supabase dashboard. Enable daily backups on paid plan when scaling.
