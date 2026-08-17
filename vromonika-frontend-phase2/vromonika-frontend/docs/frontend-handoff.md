# Frontend — setup & handoff notes (Phase 2: auth + profile)

## What this is
A Next.js (App Router, TS) frontend for Vromonika, built against the existing
Supabase backend (project `dwuilujltjalnuzbqltm`, 22 tables, RLS already on).
This covers **Phase 0 (foundation)** and **Phase 2 (auth + profile)** from the
master prompt (`docs/architecture.md` / the original master prompt doc).
**Phase 3+ (trips, feed, friends, messages, map, notifications) is NOT built.**

## How to merge this into the repo
1. Copy everything in this folder into the root of `ronykitty/vromonika`
   (it currently only has the Supabase `migrations/` + docs — no conflicts
   expected).
2. `npm install`
3. Copy `.env.example` to `.env.local` and fill in the real values:
   - `NEXT_PUBLIC_SUPABASE_URL=https://dwuilujltjalnuzbqltm.supabase.co`
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=` → Supabase Dashboard → Project
     Settings → API → "Publishable key" (starts with `sb_publishable_`)
4. `npm run dev` to check locally, then `npm run build` to check the
   production build **before** pushing (this is exactly what broke last
   time — see "Known-fixed bug" below).
5. `git add . && git commit -m "Phase 2: foundation + auth + profile" && git push`
6. Vercel is already linked to this repo (project `vromonikaa` on the
   Papyrus team) and will auto-deploy on push to `main`.
7. Add the two env vars above in Vercel → Project Settings → Environment
   Variables (all environments) — the build will fail without them.
8. **Delete the old orphan Vercel project named `vromonika`** (not
   `vromonikaa`) from the dashboard — it was a stray direct-file deploy
   with a broken build, unrelated to the real GitHub-linked project.

## Known-fixed bug
The last session's `lib/supabase/proxy.ts` failed the Vercel build with:
`Object literal may only specify known properties, and 'getAll' does not
exist in type 'CookieMethodsServerDeprecated'`. This happened because the
Supabase client was called with an old cookie-handling shape. This build's
`lib/supabase/{client,server,proxy}.ts` use the current `getAll`/`setAll`
API from `@supabase/ssr` — verify this still matches whatever `@supabase/ssr`
version `npm install` resolves to, since Supabase has changed this API
before.

## What's built
- `app/page.tsx` — public landing page (custom illustrated route-map hero,
  not a template)
- `app/(auth)/login/` — passwordless email OTP login/signup
- `app/(auth)/auth/callback`, `/auth/error`, `/auth/signout` — auth routes
- `middleware.ts` + `lib/supabase/proxy.ts` — session refresh + route guard
- `app/(app)/layout.tsx` — authenticated shell: `components/nav/sidebar.tsx`
  (desktop), `bottom-nav.tsx` + `topbar.tsx` (mobile). All 9 nav items from
  the spec are present; unbuilt ones show a "শীঘ্রই" badge instead of a
  dead link (per the "no fake buttons" rule).
- `app/(app)/home/page.tsx` — **not yet created, see TODO below**
- `app/(app)/profile/` — full profile view + edit (avatar upload to the
  `avatars` storage bucket, name/username/bio/home-division form,
  real trip + friend counts pulled from Supabase — no fake stats)
- `app/(app)/trips/new/page.tsx` — "coming in the next phase" placeholder so
  the "+ নতুন ভ্রমণ" button doesn't 404
- `tailwind.config.ts` — full brand color system (forest/amber/sunglow/
  lavender/plum) matching the master prompt's color-by-purpose rules
- `lib/types/database.ts` — hand-written types for `profiles`/`divisions`/
  `districts` only; **replace with a real generated file** once the
  Supabase CLI is linked locally:
  `supabase gen types typescript --project-id dwuilujltjalnuzbqltm`

## TODO before Phase 2 is actually "done"
1. **`app/(app)/home/page.tsx` was not written yet** — this session ran out
   of room right after the trips/new placeholder. Needs: a welcome hero
   ("আবার কোথাও হারিয়ে যাই? 🌿" per the master prompt), and an empty state
   ("এখনো কোনো ভ্রমণ যোগ করেননি 🌿" + CTA) since no trip UI exists yet.
   Should reuse `Sidebar`/`BottomNav` (already wired via the `(app)` layout)
   — just needs the page content itself.
2. Run `npm run build` and `npm run lint` and fix whatever surfaces — none
   of this has been build-tested (no network access in the sandbox this was
   written in).
3. Confirm the `avatars` storage bucket's RLS policy actually allows path
   `{user_id}/{filename}` uploads — `avatar-uploader.tsx` assumes that
   convention; check `supabase/migrations/*_storage_buckets.sql` and adjust
   the upload path if the policy expects something else.
4. Phase 3 onward (trips, categories, feed, friends, messaging, map) is
   fully unbuilt — pick up at Phase 3 in the master prompt's phase list.

## Project/account state (as of this session)
- Vercel team: `Papyrus` (`team_wLIFgpYD3wTXxB5ln4ViWebJ`)
- Vercel project: `vromonikaa` — linked to `ronykitty/vromonika` on GitHub,
  production branch `main`
- Vercel project `vromonika` — orphan, should be deleted from the dashboard
- Supabase project: `vromonika` (`dwuilujltjalnuzbqltm`), region
  `ap-southeast-1`, Postgres 17, 22 tables, RLS on all of them
