# 0004 — Shared CMS publication boundary

Status: Accepted and activated 2026-09-02

Date: 2026-09-01

## Context

Payload already versions public content and distinguishes drafts from the published
document with `_status`. Maintaining a second CMS database and copying records between
environments would add synchronization, identity and rollback failure modes without
improving the editorial workflow.

Preview contained migrated content that was published for protected review before the
shared data plane was activated. Connecting Production to that database was therefore
treated as a content release, not merely an infrastructure change.

## Decision

Protected Preview and Production use one durable
PostgreSQL database and one public Blob store. Payload `_status` and retained versions
are the only content-release state; there is no separate `pushedToProd` field, staging
sync job, promotion table, publication CLI or second CMS service.

- Anonymous requests always read published records.
- Authenticated Next.js Draft Mode in protected Preview or trusted local review reads
  the latest versions without a published cache. Draft Mode alone is not authorization.
- Published cross-request caches run only in Production. Preview and local reads are
  direct so Production revalidation cannot leave another deployment stale.
- Only an administrator using the Production Payload runtime may publish, unpublish,
  restore a version into public state, delete shared CMS content, manage other users
  or roles, or edit existing unversioned Media metadata. Payload global restores are
  also Production-only because even a draft restore rewrites the live Site Settings
  row. These actions must run through Production so its cache hooks execute.
- Protected Preview and trusted localhost sessions may create and edit drafts. Local
  publication requires an explicit fixture opt-in and the exact loopback Docker
  database; localhost connected to the shared database cannot release or delete.
- Media remains unversioned. Preview may upload a new Media record for selection by a
  parent draft, but existing shared Media metadata is a live change and uses the
  Production release boundary. Blob URLs are public if known, so draft uploads must
  never contain confidential or embargoed material.
- Local Docker PostgreSQL remains the default schema and migration workspace. Shared
  schema changes use backward-compatible expand/migrate/contract steps, a fresh
  backup, and an isolated restore rehearsal before one reviewed shared-database
  migration.
- Shared credentials are available only to a protected trusted Preview target, never
  arbitrary pull-request code. Environment-scoped `PAYLOAD_SECRET` values may remain
  separate; users and password hashes live in the shared database.

Brand-new indexed URLs still require the reviewed route-manifest and URL-migration
outcome. Sharing content storage does not transfer route ownership to editors.

The shared data plane was activated on 2026-09-02 after the database and all referenced
Blob objects were independently backed up and restore-checked, the migration ledger and
record counts were verified, and the reviewed application passed protected Preview and
Production deployment checks. The dated evidence is in
[shared-cms-production-activation-2026-09-02.md](../research/shared-cms-production-activation-2026-09-02.md).

## Consequences

Editors use the native Save Draft, Preview, Publish, Unpublish and version controls.
An agent may perform an explicitly authorized release through authenticated Production
Payload Admin or REST and then verify detail, aggregate and sitemap consumers; no
repository publication helper is required.

This decision now supersedes the environment-separated database, Blob and CMS-user
clauses in [0001](0001-platform-stack.md) and the environment-separated
hosted-media/import clauses in [0002](0002-cms-content-and-api-boundary.md).
