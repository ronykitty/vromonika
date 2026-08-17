# ভ্রমণিকা (Vromonika)

> বাংলাদেশের ভ্রমণপ্রেমীদের জন্য প্রাইভেসি-ফার্স্ট ট্রাভেল ডায়েরি ও সোশ্যাল প্ল্যাটফর্ম।

Vromonika lets users log trips (private/friends/public), attach photos and expenses,
share posts to a friend-gated feed, and message friends directly — all built on
Supabase (Postgres + Auth + Storage) with row-level security enforcing every
privacy rule at the database layer.

## Stack

- **Database / Backend:** [Supabase](https://supabase.com) (Postgres 17, Auth, Storage, RLS)
- **Frontend:** not yet started (Phase 2)
- **Hosting:** Vercel (planned)

## Project status: Phase 1 — Backend (in progress)

- ✅ Schema: 22 tables across reference/location, identity, social graph, travel,
  feed, communication, and notifications
- ✅ Row-Level Security enabled and policy-tested on all 22 tables
- ✅ Auth triggers (`auth.users` → `profiles` → `notification_preferences`)
- ✅ Privacy-cascade triggers (post privacy ≤ trip privacy, downgrade cascade)
- ✅ Notification system (preference-gated, per-event triggers)
- ✅ Storage buckets (`trip-photos`, `avatars`, `covers`) with matching policies
- ✅ Seed data: 8 divisions of Bangladesh + default trip/expense categories
- ✅ Remaining RLS scenarios verified: photo/expense isolation, duplicate
  friend-request/friendship rejection, block-then-unblock behavior,
  notification-preference gating
- 🚧 Frontend (Phase 2) — not started
- 🟡 Vercel project created (`vromonika`, Papyrus team) with a placeholder
  landing page live — not yet connected to this GitHub repo

See [`docs/architecture.md`](docs/architecture.md) for the full schema and
security model, and [`docs/progress.md`](docs/progress.md) for a running log.

## Getting started (backend)

1. Install the [Supabase CLI](https://supabase.com/docs/guides/cli).
2. Copy `.env.example` to `.env` and fill in your project's values (see
   Supabase dashboard → Settings → API).
3. Link this repo to the Supabase project:
   ```bash
   supabase link --project-ref <your-project-ref>
   ```
4. Apply migrations to a fresh project:
   ```bash
   supabase db push
   ```

All 21 migrations under `supabase/migrations/` are idempotent-safe seed data
plus one-shot schema/policy changes, applied in order.

## Deployment

A Vercel project (`vromonika`, under the Papyrus team) is live with a
placeholder landing page: https://vromonika-papyrus2.vercel.app

Once this repo is pushed to GitHub, connect it in the Vercel dashboard
(Project → Settings → Git → Connect Repository) to switch from the
placeholder to real deployments on every push. Environment variables
(`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, etc. — see
`.env.example`) will need to be added in Project → Settings →
Environment Variables before the real frontend goes live.

## Repo layout

```
supabase/
  migrations/     -- 21 SQL migrations: schema, RLS, triggers, storage, seed data
docs/
  architecture.md -- schema + security model reference
  progress.md      -- development log
scripts/
  build-location-seed.ts -- (planned) generates full districts/upazilas/areas seed
                             data from geoBoundaries source data
.env.example
```
