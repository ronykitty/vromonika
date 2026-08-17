# Architecture

Supabase project: **vromonika** (ref `dwuilujltjalnuzbqltm`, org Papyrus,
`ap-southeast-1`, free tier).

## Schema overview (22 tables)

**Reference / location hierarchy** — `divisions → districts → upazilas → areas`
(Bangladesh's administrative hierarchy, backed by geoBoundaries `geo_code`).
Readable by everyone, writable by nobody via the client.

**Identity** — `profiles` (1:1 with `auth.users`, auto-created via trigger),
`notification_preferences` (auto-created per profile).

**Social graph** — `friend_requests` (pending/accepted/rejected/cancelled,
duplicate-pending prevented by a partial unique index), `friendships`
(canonical ordering `user_id_a < user_id_b`), `blocks`.

**Categories** — `trip_categories`, `expense_categories`: system defaults
(`owner_id is null`) plus user-owned custom entries, deduped with partial
unique indexes (Postgres treats `NULL` as distinct in a normal unique
constraint).

**Travel core** — `trips` (privacy: private/friends/public; status:
planned/ongoing/completed/cancelled), `trip_photos`, `trip_companions`
(tag a friend or a free-text name), `trip_expenses` (owner-only, never
shared even with friends).

**Feed** — `posts` (optionally attached to a trip), `comments`
(self-referencing `parent_comment_id` for future nested replies, unused by
v1 UI), `likes`, `saved_posts`.

**Communication** — `conversations`, `conversation_members`, `messages`.
1:1 conversations are friend-gated and created only through the
`start_direct_conversation()` RPC (never a raw insert).

**Notifications** — `notifications`, written only via the
`create_notification()` security-definer function, which checks the
recipient's `notification_preferences` before inserting.

## Privacy model

Every visibility-bearing table (`trips`, `posts`, and everything hanging off
them) uses a three-level privacy enum: `private` → `friends` → `public`.

Two triggers keep `posts.privacy` consistent with its parent trip:

- `enforce_post_privacy_le_trip()` — a post's privacy can never exceed its
  source trip's privacy (e.g. a `public` post on a `private` trip is
  silently downgraded to `private` on insert/update).
- `cascade_trip_privacy_to_posts()` — if a trip's privacy is lowered, all
  posts above the new level are cascaded down with it.

## RLS design notes

- **Every table has RLS enabled**, default-deny, with explicit per-role
  (`anon`/`authenticated`) policies.
- **Security-definer helper functions** (`are_friends`, `is_blocked_between`,
  `trip_is_visible`, `post_is_visible`, `is_conversation_member`) exist
  specifically to avoid RLS-policy self-recursion — e.g. a naive
  `conversation_members` policy that subqueries `conversation_members`
  triggers infinite recursion; `is_conversation_member()` breaks that cycle.
- **Function EXECUTE is locked down by default.** PostgREST exposes every
  `public` schema function as an RPC endpoint unless revoked. Migration
  019 revokes `EXECUTE` from all internal trigger/helper functions; only
  `start_direct_conversation()` and `accept_friend_request()` are meant to
  be called by clients (migration 020 further restricts both to
  `authenticated` only). Migration 021 re-grants `EXECUTE` on the five
  RLS-helper functions specifically to `authenticated`/`anon`, since a
  policy's invoking role needs execute rights on any function *called from
  within* that policy — trigger functions don't need this, since triggers
  fire regardless of the invoking role's grants.
- **Friend-gated messaging** — `start_direct_conversation()` is a
  security-definer RPC (not an insert policy) because a multi-row insert
  policy can't see a sibling row being inserted in the same statement;
  it reuses an existing 1:1 conversation if one exists, otherwise creates
  one atomically after checking friendship.
- **Atomic friend-accept** — `accept_friend_request()` flips the request
  to `accepted` and inserts the `friendships` row in one transaction;
  `friendships` has no client-facing insert policy, so this RPC is the
  only path that can create one.

## Storage

Three private buckets: `trip-photos`, `avatars`, `covers`. Path convention
for `trip-photos` is `{owner_id}/{trip_id}/{filename}`; policies mirror the
trip's `privacy` value (owner always, friends if `friends`, everyone
including `anon` if `public`). `avatars`/`covers` are readable by anyone
(authenticated or anon) since profiles are public-readable anyway, but
writable only by the owner (folder-scoped by `auth.uid()`).

## Verified RLS scenarios

- Private trip isolation (owner-only visibility)
- Friend request → accept flow, with notification generated on both events
- Friends-only trip visible to a friend, hidden from non-friends
- Third-party message/conversation isolation
- Non-friend messaging blocked (`can only message friends`)
- Trip → post privacy trigger (public post on a private trip stays private)
- Anonymous (logged-out) access to public posts only

Not yet covered by tests: photo/expense isolation, duplicate friend-request
and duplicate-friendship rejection, block cleanup behavior, and
notification-preference gating.
