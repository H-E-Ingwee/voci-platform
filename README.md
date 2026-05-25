# VOCI Platform

Digital platform for the **Voice of Change Initiative (VOCI)** — integrates the [VOCIAPP](../VOCIAPP) public website brand/content with the operational member portal and admin system (Next.js + Supabase).

**Migrated from VOCIAPP:** Home, About, Programs, Events, Resources, Team, Contact, Privacy, Terms + new Cohort 1 Report & Leadership pages.

## Features (Phase 1 MVP)

- **Public:** Home, About, Programs, Impact, Events, Resources, Apply, Partner inquiry
- **Member portal:** Sessions (check-in), assignments, hubs, peer groups, Voice Levels growth view
- **Admin:** Application review, sessions, attendance tiers, grading, Voice Levels™ assessments, impact CSV/JSON export

## Quick start

```bash
cd voci-platform
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Demo mode (default)

`.env.local` sets `NEXT_PUBLIC_DEMO_MODE=true` — no Supabase required.

| Role | Email | Password |
|------|-------|----------|
| Founder / Admin | founder@voci.demo | voci-demo-2026 |
| Member | member@voci.demo | voci-demo-2026 |

## Production (Supabase + Vercel)

1. Create a [Supabase](https://supabase.com) project
2. Run `supabase/migrations/001_initial.sql` and `supabase/seed.sql` in the SQL editor
3. Copy `.env.example` → `.env.local` and set:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `NEXT_PUBLIC_DEMO_MODE=false`
4. Deploy to [Vercel](https://vercel.com) and point `vociglobal.site` DNS to the deployment
5. Optional: `RESEND_API_KEY` for application decision emails

## Docs

- [Brand tokens](docs/brand-tokens.md)
- [RBAC matrix](docs/rbac.md)

## Stack

Next.js 16 · React 19 · Tailwind CSS 4 · Supabase · Vercel

© Voice of Change Initiative
