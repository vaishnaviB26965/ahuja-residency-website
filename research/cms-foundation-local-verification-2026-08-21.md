# CMS foundation local verification

Captured: 2026-08-21

Scope: local application and Docker PostgreSQL only. No WordPress, Supabase, Vercel,
staging, Production, or hosted object-storage state was changed.

## Schema and migration

- Generated one migration for User roles, Media, and Site Settings.
- Applied the migration locally, rolled it back, confirmed the prior three
  migrations remained applied, and applied it again.
- Fixed the generated rollback order after the first rollback attempt exposed a
  Media foreign-key dependency. The failed attempt was transactional and did not
  leave a partial rollback.
- Confirmed the migration preserves existing Payload users as administrators.

## Runtime checks

The local guest homepage rendered meaningful content without a framework overlay or
browser console error. Local API checks confirmed:

| Check | Result |
| --- | --- |
| First local user registration | Administrator role |
| Administrator creates editor | Allowed |
| Anonymous Users and Site Settings reads | `403` |
| Anonymous preview request | `403` |
| External preview destination | `400` |
| Authenticated allowlisted preview | Local redirect with Draft Mode enabled |
| Editor creates or updates a draft | Allowed |
| Editor updates published Property or Site Settings without draft mode | `403` |
| Editor updates the same records with explicit draft mode | Allowed |
| Editor publishes Property or Site Settings | `403` |
| Administrator publishes Property or Site Settings | Allowed |

Temporary users, documents, cookies, and response files created for these checks were
removed. Local Users and Properties counts were both zero afterward.

## Repository checks

Payload types and the admin import map were regenerated with Node.js 24. Lint,
TypeScript, all 64 Node tests, the locale audit, the route audit, the production
Next.js build, and `git diff --check` passed. Migration status reported all four
checked-in migrations applied to the local database.

## Remaining gate

At the time of this local verification, the R2 integration was configured but not
exercised. The hosted-media revision later recorded in decision 0002 replaced it
with Vercel Blob before any hosted upload or public cutover. Do not deploy the
migration or import content until the current staging storage and upload checks in
`DEPLOYMENT.md` pass.
