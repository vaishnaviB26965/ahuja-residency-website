# 0004 — Shared CMS publication boundary

Accepted September 1; activated September 2, 2026.

## Decision and rationale

Protected Preview and Production share one PostgreSQL database and public Blob
store. Payload already supplies `_status`, drafts and retained versions; a second
CMS database with record promotion would add synchronization, identity and rollback
failure modes. There is no separate promotion status, publication CLI or sync job.
This supersedes the earlier separate-data-plane assumptions in decisions
[0001](0001-platform-stack.md) and [0002](0002-cms-content-and-api-boundary.md).

- Anonymous guests read published records. Authenticated Draft Mode may read latest
  drafts in Production, protected Preview and trusted local development; Draft Mode
  alone is not authorization. Production preview was enabled November 2, 2026 to
  make the native Save Draft → Preview flow usable without a second deployment
  login. It uses the existing authenticated draft-read permissions and bypasses
  published caches only for the signed-in request.
- Only a Production administrator may release, unpublish, restore public content,
  delete shared content, manage users/roles or edit existing unversioned Media
  metadata. Site Settings restores are Production-only even when restored as draft.
  Running releases there ensures Production cache invalidation executes.
- Preview/local reads bypass cross-request caches. Local releases require an
  explicit fixture opt-in and exact Docker database; shared-data localhost cannot
  publish or delete. Shared credentials go only to trusted protected Preview code.
- Preview can upload new non-sensitive Media for a draft. Blob URLs remain public;
  uploads must never contain confidential/embargoed material. Hosted replacement/
  deletion remains blocked pending independent object backup/restore.
- Schema changes use backward-compatible migrations, fresh backup and isolated
  restore rehearsal before one shared application. Users/password hashes are
  shared; application secrets remain environment-scoped.

Activation treated previously published Preview records as a content release,
after database and referenced Media backup/restore checks. That checkpoint does
not establish ongoing backup coverage or content-rights approval.

Editors use native Save Draft, Preview, Publish, Unpublish and version controls.
Authorized agent releases use authenticated Production Admin/API and verify detail,
aggregate and sitemap output. Code still owns public route topology.
[DEPLOYMENT.md](../DEPLOYMENT.md) owns executable operations and recovery;
[ROADMAP.md](../ROADMAP.md) owns remaining validation.
