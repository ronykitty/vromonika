# Progress log

## Phase 1 — Backend (Supabase)

**Done**
- Supabase project `vromonika` created (Papyrus org, `ap-southeast-1`, free tier)
- 22 tables created across reference/location, identity, social graph,
  travel, feed, communication, notifications — RLS enabled on all 22
- All triggers/functions in place: `handle_new_user`, post↔trip privacy
  trigger + downgrade cascade, notification-writer + per-event triggers,
  `start_direct_conversation()`, `accept_friend_request()`,
  `is_conversation_member()` (recursion-safe helper)
- Storage buckets (`trip-photos`, `avatars`, `covers`) + policies
- Seed data: 8 divisions + default trip/expense categories, idempotency
  verified (second run inserts no new rows)
- Security advisor run: found and fixed default PostgREST RPC exposure of
  internal functions (migrations 019–021)
- RLS scenarios tested and passing: private trip isolation, friend
  request→accept + notifications, friends-only trip visibility, third-party
  message isolation, non-friend messaging block, trip→post privacy
  cascade, anonymous public-post access

- Remaining RLS scenarios tested and passing: photo/expense isolation
  (friend sees trip_photos, never trip_expenses), duplicate pending
  friend-request rejection (both directions, via partial unique index),
  duplicate friendship insert rejected (no client insert policy exists —
  friendships can only be created via `accept_friend_request()`), block
  correctly prevents a friend-request from the blocked side and is reversed
  cleanly on unblock, notification-preference gating (`notify_on_like=false`
  suppresses the notification; re-enabling restores normal behavior). All
  test rows cleaned up after — DB restored to its pre-test state.

**Still open**
- Test-user cleanup (3 test users still in the DB from RLS testing — kept
  intentionally for now to support further test runs)
- `scripts/build-location-seed.ts` — full districts/upazilas/areas seed data
  from geoBoundaries (currently only the 8 top-level divisions are seeded)
- GitHub repo — created by the user (`ronykitty/vromonika`) and pushed to
  from this scaffold
- Vercel project connection — not started; frontend (Phase 2) hasn't begun
