# Phase 2A — Shared Content Architecture Decision

**Project:** Dr. Shankhashubhra Ghosh medical website  
**Branch:** `main`  
**Phase:** Investigation and architecture design only  
**Date:** 2026-11-01

## Executive summary

The repository is a Next.js 16 App Router prototype using React client components, Tailwind CSS v4, and Vitest. Its current content store is browser-local `localStorage`; there are no API routes, server actions, database clients, middleware, or production authentication boundaries.

That architecture can synchronize the admin and homepage only inside one browser origin. It cannot publish content to separate public visitors, devices, or deployed origins. The current login explicitly identifies itself as a demo local session and stores authentication as a browser flag.

**Recommendation:** use **Supabase Postgres + Supabase Auth + Supabase Row Level Security**, accessed through Next.js App Router server-side data access and Route Handlers/server actions. This is the best fit because the existing content is relational, the project needs consent/publication integrity, Supabase combines Postgres and Auth, RLS provides database-enforced authorization, and the integration remains compatible with the current Next.js architecture without introducing a separate CMS for every content category.

This report is investigative only. No application source code, configuration, dependency, schema, or environment file was modified.

## Existing architecture findings

### Framework and rendering

- `package.json` specifies Next.js `16.3.5`, React `19.2.8`, TypeScript, Tailwind CSS v4, ESLint, Vitest, and Testing Library.
- `src/app/` is an App Router application.
- `src/app/layout.tsx` is a server component and loads `Plus_Jakarta_Sans` and `Playfair_Display` with `next/font/google`.
- `src/app/page.tsx` is a server component that composes `Header`, `Hero`, `AboutSection`, `TestimonialsSection`, `ResearchSection`, `ContactSection`, and `Footer`.
- `TestimonialsSection`, admin pages, and several content-driven sections use `"use client"` and browser state/effects.
- `next.config.ts` contains no platform-specific configuration.
- `tsconfig.json` uses strict TypeScript, bundler module resolution, and the `@/*` alias.

### Server-side conventions

No existing server-side data-access convention was found:

- No `src/app/api/**/route.ts` files were found.
- No `middleware.ts` was found.
- No `"use server"` actions were found.
- No database client or ORM dependency appears in `package.json`.
- No authentication SDK or session library appears in `package.json`.
- No server-side repository abstraction exists.

### Current authentication

`src/app/admin/login/page.tsx` is explicitly a demo login:

- It uses read-only demo credentials in the UI.
- On submit it waits 400ms and calls `setAdminAuthenticated(true)`.
- `setAdminAuthenticated()` in `src/lib/contentStore.ts` writes `dr_ghosh_admin_auth_v1` to localStorage.
- This is not server-verifiable authentication and does not protect routes or mutations.

### Current content categories

`DoctorProfile` in `src/types/content.ts` currently contains:

- Verified doctor facts/profile
- Demo services
- Demo articles
- Demo team members
- Demo testimonials
- Demo features
- Demo timeline
- Demo FAQs
- Contact information/location
- Research items
- Perspectives
- Domain news
- Testimonials
- Media assets

Admin routes exist for:

- Articles
- News
- Research
- Testimonials
- Profile
- Media

All current CRUD operations use the browser-local content store.

### Current content store

`src/lib/contentStore.ts` defines:

```ts
const STORAGE_KEY = "dr_ghosh_admin_content_v2";
const LEGACY_STORAGE_KEY = "dr_ghosh_admin_content_v1";
const ADMIN_AUTH_KEY = "dr_ghosh_admin_auth_v1";
```

`getStoredProfile()` reads localStorage in the browser and merges parsed data over `initialDoctorProfile` from `src/data/doctorData.ts`.

`saveStoredProfile()` serializes the entire `DoctorProfile` to localStorage and dispatches `contentStoreUpdated` in the same document.

Testimonial public eligibility is currently:

- normalized status is `published`
- `consentConfirmed === true`
- `isDemo !== true`
- non-empty text
- non-empty attribution

This correctly expresses important safeguards, but only within one browser’s local storage.

### Current demo content

`src/data/demoTestimonials.ts` contains eleven fictional records with `isDemo: true`. They are isolated from the genuine stored `DoctorProfile.testimonials` array and are intended for development display only.

The production public path excludes demos. This distinction must remain in the shared architecture.

## Hosting and deployment findings

No Vercel configuration, `vercel.json`, Netlify configuration, Dockerfile, Fly configuration, or platform deployment configuration was found.

`next.config.ts` is empty apart from the typed config object. No deployment target can be confirmed from the repository.

The application is technically compatible with a deployment platform that supports Next.js App Router server code. Vercel Functions are a plausible deployment target because official Vercel documentation supports Next.js App Router Route Handlers and request-driven server functions, but repository configuration does not prove that the project is currently deployed on Vercel.

A shared database requires:

- A hosted database project
- Deployment environment variables
- Server-side database access
- Auth/session configuration
- Database migrations and RLS policy deployment
- Separate development and production environments

## Backend comparison

### Supabase — recommended

**Verified official capabilities:**

- Managed PostgreSQL database.
- Supabase Auth supports password, magic link, OTP, social providers, and MFA options.
- Auth integrates with Postgres and RLS.
- RLS policies run inside Postgres and can distinguish `anon` and `authenticated` roles.
- Supabase documents server-side rendering support for Next.js.
- Supabase documents using a secret/service role only on the server because it bypasses RLS.
- Supabase provides Storage for media metadata/assets.

**Assessment for this project:**

- Strong relational fit for profile, research, testimonials, news, articles, and media.
- Consent and publication rules can be enforced at the server/repository layer and supported by database constraints/RLS.
- One provider supplies database, authentication, optional storage, and logs.
- TypeScript integration is straightforward through generated database types.
- RLS requires careful implementation and tests; it is a strength only if policies and grants are actually tested.

**Current official pricing information fetched for this report:**

- Free plan: $0, 500 MB database, 1 GB file storage, 5 GB egress, 50,000 MAU; free projects may pause after inactivity and are limited to two active projects.
- Pro: listed from $25/month, with included quotas and compute credits; paid plans do not pause for inactivity.
- Taxes, usage beyond quotas, storage/egress, backups, and add-ons can change the total.

These are current published figures from Supabase pricing at the time of investigation, not a cost guarantee.

### Firebase

**Verified official capabilities:**

- Firebase Authentication supports web sign-in methods and server-side Admin SDK workflows.
- Cloud Firestore provides document storage, queries, security rules, indexes, backups/PITR options, and server SDKs.
- Firebase Security Rules can enforce client access conditions.
- Firebase Hosting/App Hosting and Cloud Functions are available within the broader Google Cloud ecosystem.

**Assessment:**

- Strong managed authentication and operational ecosystem.
- Firestore is document-oriented rather than relational; modeling a profile plus several related content types is possible but less natural for this project’s relational publication/order/content queries.
- Security Rules and Admin SDK separation must be designed carefully.
- It introduces Google Cloud billing-plan considerations when services beyond Spark are needed.
- It is a reasonable alternative, but the project’s existing TypeScript data model maps more naturally to PostgreSQL tables.

**Current official pricing information fetched for this report:**

- Spark includes published no-cost quotas such as Firestore 1 GiB storage, 20K writes/day, 50K reads/day, and 20K deletes/day.
- Blaze is pay-as-you-go and includes no-cost quotas for several services, but billing is based on underlying Google Cloud usage.
- Phone authentication is billed by SMS; some hosting/app services require billing configuration.

These are published quotas, not a zero-cost guarantee.

### Managed PostgreSQL with custom Next.js server API

Examples include a hosted PostgreSQL provider combined with an independently selected authentication system.

**Strengths:**

- Maximum control over schema and SQL.
- Excellent fit for relational content.
- No dependency on Supabase-specific APIs or RLS conventions.

**Weaknesses for this project:**

- Requires separately solving authentication, sessions, authorization, migrations, backups, monitoring, and possibly file storage.
- More dependencies and operational surface area than the project currently needs.
- Custom API and security work would be larger than the testimonial/content requirement itself.
- No current database or server-side foundation exists to extend.

This is technically viable but not the smallest secure path for one or a few administrators.

## Authentication comparison

### Supabase Auth

Best fit for the recommended architecture because it is colocated with the database and integrates with JWTs, SSR, and RLS. Use a server-managed session/cookie flow; do not expose service-role credentials to browser code.

### Firebase Authentication

Mature and capable, with email/password and MFA options and Admin SDK token verification. It would be paired with Firestore or a separate SQL database, increasing architectural fragmentation if PostgreSQL is preferred.

### Custom credentials in Next.js

Not recommended for this project. It would require secure password hashing, session storage/signing, CSRF considerations, reset flows, rate limiting, MFA strategy, and account lifecycle management. The current repository has none of this.

## Recommended architecture

### Final recommendation

Use:

- **Database:** Supabase Postgres
- **Authentication:** Supabase Auth, initially email/password or magic-link for one/few administrators, with MFA considered before production launch
- **Server integration:** Next.js App Router Route Handlers and/or server actions using a server-side Supabase client
- **Authorization:** Supabase Auth session plus database RLS; server-side role checks for admin mutations
- **Deployment:** Existing Next.js-compatible host; Vercel is compatible but not confirmed as the current host
- **Media:** Supabase Storage or the existing public assets for static files, with media metadata in Postgres

### Architecture diagram

```text
Administrator
    |
    v
Supabase Auth session
    |
    v
Next.js admin page
    |
    v
Authenticated Route Handler / Server Action
    |
    +--> verify session
    +--> verify admin role
    +--> validate input/schema
    +--> enforce consent/demo/publication rules
    +--> write through server-side Supabase client
    +--> read back and verify result
    |
    v
Supabase Postgres + RLS
    |
    +-----------------------+
    |                       |
    v                       v
Public server retrieval     Authenticated admin retrieval
    |                       |
    v                       v
Homepage published feed     Admin management dashboard
```

### Server versus browser responsibilities

**Browser:**

- Render forms and controls.
- Collect input.
- Display validation and operation state.
- Call authenticated server endpoints/actions.
- Refresh UI after a successful response.

**Server:**

- Verify session and administrator role.
- Validate and normalize all fields.
- Enforce consent and demo restrictions.
- Read/write database.
- Verify read-after-write/read-after-delete.
- Return only appropriate public/admin fields.
- Keep privileged keys and database credentials secret.

**Public retrieval:**

- Query only published, consented, non-demo, complete records.
- Never return private consent evidence or admin audit data.
- May use server-rendered retrieval and revalidation, with client refresh only where required.

## Proposed database model

Use separate relational tables for distinct content categories, with shared metadata conventions. Do not put every content type into one JSON blob or one overloaded table.

### `admin_users` or role mapping

Prefer Supabase Auth users as the identity source, with a small role mapping table if needed:

- `user_id` UUID primary key referencing `auth.users`
- `role` enum/text, initially `admin`
- `created_at`
- `updated_at`

Authorization should use immutable server-controlled role metadata or a protected role table, not user-editable metadata.

### `testimonials`

Recommended fields:

- `id` UUID primary key
- `text` text not null
- `attribution` text not null
- `name` text nullable
- `location` text nullable
- `rating` smallint with check 1–5
- `status` enum/text: `draft`, `published`
- `consent_confirmed` boolean not null default false
- `consent_recorded_at` timestamptz nullable
- `source` enum/text: `manual`, `google`, `other`
- `is_demo` boolean not null default false
- `display_order` integer not null default 0
- `created_at` timestamptz not null
- `updated_at` timestamptz not null
- `published_at` timestamptz nullable
- `created_by` UUID nullable
- `updated_by` UUID nullable

Recommended constraints:

- Published rows require `consent_confirmed = true`.
- Published rows require `is_demo = false`.
- Text and attribution must be non-empty after trimming; enforce in server validation and preferably a database check.
- Rating range must be enforced by database check.
- `display_order >= 0`.

### `research_items`

- `id`
- `title`
- `authors` JSON/text array or normalized author relation if needed
- `journal`
- `date`
- `abstract`
- `research_area`
- `doi`
- `external_url`
- `pdf_url`
- `status`
- `display_order`
- timestamps
- audit user IDs

### `perspectives`

- `id`
- `title`
- `excerpt`
- `body`
- `category`
- `tags`
- `cover_media_id`
- `publication_date`
- `status`
- timestamps
- audit user IDs

### `domain_news`

- `id`
- `title`
- `summary`
- `source`
- `source_url`
- `date`
- `category`
- `status`
- timestamps
- audit user IDs

### `doctor_profile`

A singleton profile row or versioned profile table:

- `id`
- verified identity fields
- tagline and biography fields
- contact fields
- public/private location fields separated deliberately
- timestamps
- updated_by

Private residential/contact data must not be included in public queries unless explicitly marked public.

### `media_assets`

- `id`
- `storage_path`
- `public_url` or generated URL strategy
- `type`
- `alt`
- `caption`
- `mime_type`
- `size_bytes`
- timestamps
- uploaded_by

### Indexes

At minimum:

- `testimonials(status, is_demo, consent_confirmed, display_order)` for public retrieval
- `testimonials(display_order)` for admin sorting
- status/display-order indexes on research, perspectives, and news
- foreign-key indexes for audit user IDs and media references

### Data never exposed publicly

- Consent evidence and internal consent notes
- Admin user IDs unless necessary
- Audit metadata
- Draft content
- Demo flags/records in public queries
- Private address/contact data
- Storage credentials
- Internal source moderation notes

## Security and privacy design

### Authentication

Use Supabase Auth with server-side session handling. The current localStorage flag is not an authentication boundary because any browser user can inspect or modify it.

### Authorization

Use both:

1. Server-side session and role verification in every admin mutation.
2. Postgres RLS policies with explicit roles and grants.

Supabase documentation warns that RLS does not replace grants and that `service_role` bypasses RLS. A privileged key must never be shipped to browser code.

### Public access

Public requests receive only complete, published, consented, non-demo rows. A safe public view or server query should omit private fields. If a view is used, it must be protected appropriately; Supabase documents that views can bypass RLS unless configured safely.

### Admin access

Authenticated administrators can read and mutate draft/published content according to role policies. Start with one admin role. Add editor/reviewer roles only if the workflow requires them.

### Input validation

Validate on the server using a schema validator or equivalent code:

- String lengths
- Required fields
- Rating range
- Status enum
- Display order range
- Consent transition rules
- Demo/publication rule
- URL and media metadata formats

No rich HTML should be rendered from testimonial text. Render text as text. If rich article content is later supported, sanitize it on the server.

### Rate limiting

Protect login and mutation endpoints with rate limiting. The exact mechanism depends on the eventual host and should be selected during implementation. Do not rely solely on client throttling.

### Audit logging

Record creator/updater IDs and timestamps. For publication-sensitive operations, consider an append-only audit table capturing publish, unpublish, delete, and consent-related changes.

### Secrets

Expected environment variable names only:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` or the project’s current publishable-key name
- `SUPABASE_SECRET_KEY` or server-only equivalent
- `NEXT_PUBLIC_SITE_URL`
- `ADMIN_EMAIL_ALLOWLIST` or a database role mapping instead

Exact names should be finalized against the selected Supabase key generation model and deployment host. Values must never be committed.

### Medical privacy

Testimonials should not contain protected health information unless there is a specific legal/privacy basis and explicit consent. The data model should support consent metadata without collecting unnecessary clinical details. The site should maintain a clear policy for demonstration content and real patient endorsements.

## Migration plan

No migration should be executed in this phase.

### Inventory

Potential browser-local sources:

- `dr_ghosh_admin_content_v2`
- `dr_ghosh_admin_content_v1`
- `src/data/doctorData.ts`
- `src/data/demoTestimonials.ts`

### Safe export

Add a future admin-only export workflow that:

1. Reads the current browser-local profile.
2. Produces a JSON export with a timestamp and schema version.
3. Downloads or copies it for backup.
4. Separately identifies demo records.
5. Does not publish anything automatically.

Because localStorage is origin- and browser-specific, exports must be performed in each browser containing content. There is no central automatic collection mechanism.

### Import rules

Before importing:

- Validate schema version.
- Deduplicate by stable ID where safe.
- Generate new IDs only when collision policy requires it.
- Preserve display order.
- Preserve drafts.
- Normalize status.
- Set incomplete consent records to draft.
- Force all demo records to remain `is_demo = true` and unpublished.
- Produce an import report for rejected or changed rows.

### Seed handling

`doctorProfile` seed content should become an initial migration/seed only. The eleven demo fixtures must not be migrated as genuine testimonials.

## Cost and operations assessment

### Supabase

For this small site, the Free plan may be adequate for development or a low-traffic prototype, but it can pause after inactivity and has limited database/storage/egress quotas. Production continuity may justify the published Pro starting price of $25/month, subject to current pricing, taxes, and usage. Backups and higher operational guarantees may require paid plans or add-ons.

### Firebase

Firebase Spark offers meaningful no-cost quotas, but Blaze usage is pay-as-you-go and billing depends on Google Cloud services. Firestore reads/writes, storage, hosting, functions, phone SMS, and egress must be monitored. Firebase can remain low cost at this scale but is not a zero-cost guarantee.

### Custom managed PostgreSQL

Cost depends on the selected database, auth provider, hosting, backups, and monitoring. Although the database alone may be inexpensive, the engineering and operational cost is higher because this project would need separate auth, authorization, migrations, and backup solutions.

### Recommendation for cost posture

- Use Supabase Free for controlled development if inactivity pausing is acceptable.
- Budget for Supabase Pro for production continuity if the project owner requires non-pausing production service and backups.
- Monitor storage, egress, MAU, database size, and backup requirements.
- Do not store large images in database rows; use object storage and metadata.

## Phase 3 implementation roadmap

### Stage 1 — Confirm deployment and account decisions

- Confirm hosting target.
- Create separate development and production Supabase projects if appropriate.
- Decide administrator email/authentication method.
- Decide whether MFA is required at launch.

### Stage 2 — Add dependencies and server client boundary

- Add the minimum Supabase SSR/server packages after approval.
- Add server-only client utilities.
- Add environment variable validation.
- Ensure privileged credentials are server-only.

### Stage 3 — Create migrations and schema

- Add tables and enums/check constraints.
- Add timestamps and audit fields.
- Add indexes.
- Add RLS and explicit grants.
- Add policy tests.

### Stage 4 — Implement authentication/session handling

- Replace demo login with Supabase Auth.
- Add secure cookie/session handling.
- Protect admin routes at the server boundary.
- Add logout and expired-session handling.

### Stage 5 — Implement testimonial repository/API

- Add server-side list/create/update/delete operations.
- Centralize publication validation.
- Verify read-after-write and read-after-delete.
- Preserve consent and demo rules.
- Return safe error messages.

### Stage 6 — Connect admin testimonials UI

- Replace localStorage calls with authenticated server operations.
- Preserve the existing route and CRUD UX.
- Add loading/error states.
- Prevent success messages before verified responses.

### Stage 7 — Connect public retrieval

- Query only eligible published records from the shared repository.
- Decide revalidation strategy.
- Remove production dependence on browser-local storage.
- Keep development fixtures isolated and clearly marked.

### Stage 8 — Migrate existing browser-local data

- Export and back up local profiles.
- Review records manually.
- Import genuine records as drafts unless consent is complete.
- Exclude demo fixtures from genuine data.
- Produce an import report.

### Stage 9 — Expand other content categories

- Migrate research, perspectives, news, profile, and media incrementally.
- Keep category-specific schemas and shared publication conventions.
- Avoid rewriting unrelated UI during testimonial migration.

### Stage 10 — Verification and deployment

- Unit tests for repository rules.
- Integration tests for authenticated admin mutations.
- RLS policy tests.
- Public visitor tests from a separate session.
- Preview deployment tests.
- Production rollback and backup plan.

## Risks and unresolved questions

### Risks

- Existing browser-local records cannot be centrally discovered.
- A migration could accidentally publish incomplete-consent or demo content.
- RLS mistakes could expose drafts or allow unauthorized mutations.
- Public caching/revalidation could delay newly published content if misconfigured.
- Supabase free-project pausing may be unsuitable for production.
- Medical testimonial privacy and consent requirements need owner/legal review.
- Existing admin UI assumes synchronous localStorage and needs asynchronous loading/error states.

### Unresolved owner decisions

1. What hosting platform will be used for production? Vercel is compatible but not confirmed.
2. Is a Supabase account/project acceptable?
3. Should production use Supabase Free initially, accepting inactivity pausing, or paid Pro for continuity?
4. Which administrator email addresses should be authorized?
5. Is email/password sufficient, or is MFA required at launch?
6. Should real testimonials be reviewed by a second administrator before publication?
7. What retention/audit policy is required for consent records?
8. Which existing browser-local records, if any, should be migrated?
9. Should media files move to Supabase Storage or remain deployed static assets?

## Official documentation references

- Supabase pricing: https://supabase.com/pricing
- Supabase Auth overview: https://supabase.com/docs/guides/auth/overview
- Supabase Auth SSR: https://supabase.com/docs/guides/auth/server-side
- Supabase Row Level Security: https://supabase.com/docs/guides/database/postgres/row-level-security
- Supabase database connection: https://supabase.com/docs/guides/database/connecting-to-postgres
- Supabase database migrations: https://supabase.com/docs/guides/deployment/database-migrations
- Firebase pricing: https://firebase.google.com/pricing
- Firebase Authentication: https://firebase.google.com/docs/auth
- Firebase Firestore security: https://firebase.google.com/docs/firestore/security/get-started
- Firebase Firestore pricing: https://firebase.google.com/docs/firestore/pricing
- Vercel Functions: https://vercel.com/docs/functions
- Next.js Route Handlers: https://nextjs.org/docs/app/api-reference/file-conventions/route

## Repository integrity verification

This phase created only:

```text
docs/PHASE_2A_ARCHITECTURE_DECISION.md
```

No application source files were modified. No package was installed or removed. No configuration was changed. No branch was created. No commit or push was performed. All pre-existing working-tree changes remain preserved.
