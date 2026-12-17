# IHF Web — Security

Living security document (CLAUDE.md requires it to be kept current). Standard:
**defence in depth, default deny, fail closed, assume every input is hostile.**
No app is "unhackable"; every rule below is enforced by tests/CI and reviewed
before launch.

Last updated: 2026-11-14 (Website/LMS split + LMS auth gate).

---

## 0. App shape & access boundary (Website vs LMS)

The app is one Next.js codebase split into two experiences:

- **Website** — public marketing/info pages at `/` (`src/app/(site)`), indexable.
- **LMS** — authenticated app at `/app` (`src/app/(lms)/app`), `noindex`.
- **Auth gateway** — `/sign-in`, `/sign-up`, `/confirm` (`src/app/(auth)`), `noindex`.

**LMS access is enforced in depth, never UI-only:**
1. **Edge proxy** (`src/proxy.ts`) — a *fast, non-authoritative* cookie-presence
   check on `/app/*`: if no Supabase auth cookie is present, redirect to
   `/sign-in?next=…`. Deliberately does **no** network/Supabase call at the edge
   (so the gate never depends on edge-runtime egress). A present-but-invalid
   cookie is caught by step 2.
2. **LMS layout** (`src/app/(lms)/app/layout.tsx`) — the authoritative check:
   `getUser()` in the Node runtime via the user-scoped Supabase client; no user ⇒
   redirect to `/sign-in`.
3. **Per-page role checks** — `requireRole([...])` in `src/lib/auth/session.ts`
   on each role-specific section (admin always allowed); roles read from
   `user_roles`.
4. **RLS** — the real data boundary; the above only decide what to render/route.

**Online applications were removed (2026-11-23).** Applications are handled
offline, so the apply → consent → IHF Letter → staff-review flow and its tables
(`applications`, `consents`, `children`, `guardians`), enums and the
`current_guardian_id()` / `has_child_access()` helpers were dropped (migration
`20261123120000_remove_applications.sql`). The website exposes no apply/join
CTAs.

**Registration is by invitation only; the website exposes no auth:**
- The public **Website** links to no sign-in or sign-up anywhere (header, footer,
  pages). The LMS sign-in lives at `/sign-in`, reached only by going to `/app`
  (gate redirect) or directly — it is not advertised on the site.
- **Open sign-up is removed.** `/sign-up` is an "invitation only" notice with no
  form. The `signUp` server action refuses unless it carries a valid signed
  **invite token**, and takes the account email **from the token**, never from
  the client — so an invite can only create the invited address.
- **Invite tokens** (`src/lib/security/invite.ts`): HMAC-signed, email-bound,
  7-day expiry. The signing key is derived (domain-separated) from
  `FIELD_ENCRYPTION_KEY`, so no new secret is stored. Single-use is enforced by
  email binding: once the invited email registers, re-use fails ("already
  registered"). Admins mint links at `/app/invitations` (role-gated).
- **Residual risk / hardening [see OPEN_ITEMS]:** because Supabase's public
  signup endpoint stays enabled (so invited users can self-serve with the anon
  key), a determined actor could call `auth.signUp` directly, bypassing the UI
  gate. Closing this fully needs the **service_role** key: disable public signups
  in Supabase and switch to admin invites (`auth.admin.inviteUserByEmail`) +
  Resend email delivery. Until then the product is invite-only at the app layer.

---

## 1. Threat model

### Assets (what we protect)
- **Child data** — names, DOB, school, health/welfare notes, guardian contacts.
  Highest sensitivity. Belongs to minors (ages 6–16).
- **Donor/finance data** — supporter identities, donation records, processor refs.
- **Staff/admin accounts** — privileged access to the above.
- **Safeguarding reports** — confidential, restricted to the safeguarding officer.
- **Integrity of published content** — no defacement, no injected script.

### Attackers (who we defend against)
- **External anonymous attacker** — scans, injection, brute force, scraping.
- **Malicious member** — a logged-in user trying to read others' records / escalate.
- **Curious insider** — staff viewing records they have no need to see.
- **Compromised dependency** — malicious or vulnerable npm package / CI supply chain.

### Primary attack surfaces
Public forms (Contact, later supporter sign-up, safeguarding report), auth
endpoints, Route Handlers / Server Actions, the database (RLS), file uploads
(later), payment webhooks (later), generated PDFs (later), the optional chatbot.

---

## 2. Controls implemented in Phase 0

| Control | Where | Enforced by |
| --- | --- | --- |
| Strict nonce CSP (`strict-dynamic`, no `unsafe-inline`/`unsafe-eval` in prod) | `src/lib/security/headers.ts`, `src/proxy.ts` | `headers.test.ts` |
| Full security header set (HSTS+preload, nosniff, Referrer-Policy, Permissions-Policy, frame-ancestors none, COOP/CORP, X-Frame-Options) | same | `headers.test.ts` |
| `X-Powered-By` removed; React strict mode | `next.config.ts` | — |
| Server-side input validation helpers (Zod, bounded by default) | `src/lib/validation/` | `index.test.ts` |
| Rate limiter (auth + public-form presets) | `src/lib/security/rate-limit.ts` | `rate-limit.test.ts` |
| PII-scrubbing structured logger (no PII/tokens/child data in logs) | `src/lib/logging/logger.ts` | `logger.test.ts` |
| Forced-RLS guard — fails CI if any `public` table lacks ENABLE+FORCE RLS or has `USING(true)` | `scripts/check-rls.mjs` | CI `check:rls` |
| Secret scanning — pre-commit + CI | `.githooks/pre-commit`, `.gitleaks.toml`, CI | CI `gitleaks` |
| SAST | CI `semgrep` | CI |
| Dependency audit (high+ blocks) | CI `dependency-audit` | CI |
| No secrets in repo; `.env*` gitignored (template only) | `.gitignore`, `.env.example` | gitleaks |

### CSP / rendering note
A per-request nonce requires per-request rendering. Two consequences, both
deliberate and verified at runtime (scripts carry the request's nonce, matching
the CSP):
- Next's `cacheComponents`/`partialPrefetching` are **off** (`next.config.ts`).
- The root layout reads `headers()`, opting all routes into dynamic rendering so
  Next applies the nonce to its `<script>` tags; a statically prerendered page
  would otherwise ship no-nonce scripts the CSP blocks.
Reintroducing static caching for truly-public pages (while keeping strict CSP)
is a tracked follow-up (docs/OPEN_ITEMS.md).

### Dependency-audit policy
`npm audit --audit-level=high` **blocks** merges. A separate non-blocking full
audit surfaces moderate/low advisories for tracking. **2026-12-17 audit:** the
dev-only advisories (the `typescript-eslint` chain and a transitive `cross-spawn`
critical — Windows-only, dev tooling, never shipped to users) were cleared with
`npm audit fix` (lockfile only; no `package.json`/API changes). `npm audit` now
reports **0 vulnerabilities** (prod and full). Revisit on upstream releases.

---

## 3. Dependencies (justification)
Runtime deps are kept minimal and pinned (exact versions + committed lockfile).

| Package | Why |
| --- | --- |
| `next`, `react`, `react-dom` | Framework (mandated by CLAUDE.md). |
| `@supabase/ssr`, `@supabase/supabase-js` | Supabase Auth/DB clients (mandated stack). |
| `zod` | Server-side input validation (mandated). |
| `vitest` (dev) | Unit test runner (mandated). |
| `pg`, `@types/pg` (dev) | Drives the RLS tests against a real Postgres. |
| `undici` (dev) | Dev/CI only: routes server `fetch` through the sandbox proxy (see `src/instrumentation.ts`). Guarded by `HTTPS_PROXY`; never imported in production. |
| `tailwindcss`, `eslint`, `typescript`, `@types/*` (dev) | Build/lint/types. |

No packages with unreviewed install scripts are added knowingly; `curl | bash`
is never used. New deps are justified here as phases add them.

## 4. SECURITY DEFINER functions
All set `search_path = ''` and are schema-qualified. Owned by the migration role
(postgres / BYPASSRLS on Supabase) so they can perform their narrow job past
FORCE RLS. Defined in `supabase/migrations/20261109120000_foundation.sql`.

| Function | Purpose | Notes |
| --- | --- | --- |
| `public.has_role(uuid, app_role)` | Role lookup used inside RLS policies | Avoids policy recursion on `user_roles`. Execute granted to `authenticated`. |
| `public.is_admin()` | `has_role(auth.uid(), 'admin')` | Used by admin read/manage policies. |
| `public.log_audit(text, text, uuid, jsonb)` | Append-only writer for `audit_log` | Validates action length; inserts with `actor_id = auth.uid()`. |
| `public.log_record_view(text, uuid)` | Logs a staff view of a record | Thin wrapper over `log_audit`. |
| `public.handle_new_user()` | Creates a profile row on signup | Trigger on `auth.users`; inserts only the id (no PII), idempotent. |

(`current_guardian_id()` / `has_child_access()` were dropped with the online
application feature — 2026-11-23.)

### Field-level encryption (sensitive child/guardian data)
`src/lib/security/crypto.ts` provides AES-256-GCM authenticated encryption keyed
from `FIELD_ENCRYPTION_KEY` (held **outside** the database), so any future
sensitive field is stored as ciphertext only and a DB dump never contains
plaintext. Decryption fails closed on tampering. Tested in `crypto.test.ts`. It
also derives (domain-separated) the invite-link signing key — `invite.test.ts`.
(The encrypted child/guardian columns it protected were removed with the online
application feature on 2026-11-23.)

`public.set_updated_at()` is a plain (invoker-rights) trigger function, also with
`search_path` pinned.

### RLS test coverage
`scripts/rls-tests/` applies the migrations to a throwaway Postgres (with a
Supabase `auth` stub in `supabase/tests/setup/`) and asserts, as real queries:
own-row reads pass; cross-user and cross-role reads return nothing; non-admins
cannot grant roles; `audit_log` rejects UPDATE/DELETE for every role; and every
table has RLS **enabled and forced**. Run with `npm run db:test`; CI runs it
against a Postgres service. These are the per-table/role tests CLAUDE.md requires.

## LMS videos (embedded players)
Mentors post a **link**; mentees watch it embedded. We never embed a raw
user-supplied URL: `src/lib/video.ts` parses the link, accepts **only YouTube or
Vimeo**, extracts the opaque id, and stores just `provider` + `video_ref`. The
iframe `src` is rebuilt from a fixed template (`youtube-nocookie.com` / Vimeo),
so it is always one of our allow-listed hosts. The CSP `frame-src` is widened to
exactly those hosts (nothing else can be framed). `videos` RLS: mentors insert/
manage only their own rows; mentors/mentees/admin may watch; no anon access.
Tested in `scripts/rls-tests/videos.test.mjs` and `src/lib/video.test.ts`.

## LMS sessions & class reminders (email via Gmail OAuth2)
**Sessions** (`public.sessions`): a mentor records that a session happened
(devotion / Code of Conduct / notes); mentees read the shared record. RLS
enabled+forced — only mentors (or admin) insert, and only the owner (or admin)
updates/deletes; mentees/mentors/admin read; no anon. Tested in
`scripts/rls-tests/sessions.test.mjs`.

**Email sending** uses the **Gmail API with OAuth2** (CLAUDE.md "managed auth
only; no custom password handling"). We hold only a refresh token for the
foundation account and exchange it server-side for short-lived access tokens
(cached in memory). **No new npm dependency** — the token exchange and send are
two plain HTTPS calls (`src/lib/email/gmail.ts`). The client secret and refresh
token are server-only env vars and are never logged; error messages never echo
the OAuth response body. When email isn't configured, sending is a safe no-op
(dev), so the app never breaks.

**Message builder** (`src/lib/email/message.ts`) is the header-injection
defence: it strips CR/LF/NUL from `To`/`Subject`, length-limits subject and
body, MIME-encodes non-ASCII subjects, and validates both addresses. Templates
(`templates.ts`) carry **no child or personal data** — only a class title/date
(operational) and a **login link** (CLAUDE.md "no sensitive data in email
bodies; use links that require login"); HTML is escaped, with no remote images
or tracking pixels. Tested in `src/lib/email/message.test.ts`.

**`notifications` table**: an operational record only — `user_id`, `kind`,
`ref_id`, and a short **non-personal** subject label; **no email address is
stored**. RLS enabled+forced: a user reads only their own (admin all); only
`SELECT` is granted to `authenticated` and all writes are revoked, so only the
server's `service_role` client writes. A unique index on
`(user_id, kind, coalesce(ref_id,…))` enforces **one reminder per user per
event** → the cron is idempotent. Tested in
`scripts/rls-tests/notifications.test.mjs`.

**`/api/cron/reminders`** (Node runtime) is gated by a **constant-time** Bearer
`CRON_SECRET` check (401 + no body otherwise). It resolves recipient emails
server-side via `service_role`, logs **counts only** (never addresses), and is
scheduled daily in `vercel.json`. Recipients in v1 are all active mentees plus
the class's mentor (the shared-calendar model); narrow to paired mentees once
pairings exist — OPEN_ITEMS.

## 5. Known risks / follow-ups
- **CI GitHub Actions are pinned to major tags** (e.g. `actions/checkout@v4`),
  not commit SHAs. SHA-pinning is the stronger supply-chain posture (Semgrep
  `github-actions-mutable-action-tag`); pin them before launch. Semgrep CI is
  scoped to application-code rulesets (TS/JS, React, Next.js, secrets), so it
  gates the app code, not the workflow YAML.
- Rate limiter is in-memory (per instance). Must be backed by a shared store
  (e.g. Upstash/Redis) before production multi-instance deploy. — OPEN_ITEMS.
- `ignore-scripts` is **not** globally enabled (would break the toolchain);
  supply-chain risk mitigated via pinned lockfile + audit + gitleaks + review.
- Field-level encryption of sensitive data: `crypto.ts` is ready; apply it to
  any future sensitive table (e.g. `welfare`), keys held outside
  the DB.
- Backups / PITR and a documented restore test: to be added before launch.
- Incident response plan (who is called, key rotation, family notification):
  to be written before launch.
- **Undeclared transitive dependencies** (2026-12-17 audit): `topojson-client`
  and `d3-geo` (used by the Nigeria/Africa map component) and `server-only` are
  imported but not listed in `package.json` — they resolve only transitively,
  which is fragile on a clean install and bypasses the pinned-version / audit
  policy. Add them as explicit dependencies before launch. — OPEN_ITEMS.

## 6. Pre-launch
Run the adversarial final security review in `PROMPTS.md` before any launch.
Do not mark it complete while any critical or high issue remains.
