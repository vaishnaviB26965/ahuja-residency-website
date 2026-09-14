# Deployment operations

This file owns the durable Vercel and Supabase topology and release procedure.
Never add credentials, connection strings, database exports, or guest data.

## Current topology

| Environment | Application | CMS data plane |
| --- | --- | --- |
| Local | Developer machine | Docker PostgreSQL on `127.0.0.1:5433` and ignored local media |
| Preview | Protected Vercel deployment from a trusted non-production branch | Shared durable PostgreSQL database and public Blob store |
| Production | [ahuja-residences-website.vercel.app](https://ahuja-residences-website.vercel.app) from `main` | Shared durable PostgreSQL database and public Blob store |

- GitHub: `akshay-patel-y/ahuja-residency-website`
- Vercel: `akshaypatelys-projects/ahuja-residences-website`
- Vercel Functions run in Mumbai (`bom1`) through [`vercel.json`](vercel.json).
- The existing `ahujaresidences.com` domain has not been cut over.
- Preview and Production share CMS records, users, versions and Media objects. Their
  application secrets remain environment-scoped.

## Shared-CMS publication boundary

[Decision 0004](decisions/0004-shared-cms-publication-boundary.md) replaced the
separate CMS data plane on 2026-09-02: protected Preview and Production use one
durable PostgreSQL database and one public Blob store.
Payload `_status` and versions are the release boundary; there is no record-copy
step or second promotion status. This file remains the authority for the current
topology and the executable release and rollback procedure.

## Environment contract

Each Vercel environment requires server-only `DATABASE_URL`, `PAYLOAD_SECRET`, and
`BLOB_READ_WRITE_TOKEN` values. Preview and Production database and Blob targets
match while `PAYLOAD_SECRET` remains environment-scoped. Vercel stores the Blob token
as a sensitive environment value, and the application derives the exact public image
hostname at build time.

Normal localhost uses the `.env.example` Docker identity and
`CMS_ALLOW_LOCAL_RELEASES=1` for disposable fixtures. A trusted localhost review of
shared data must omit that flag and every Blob write token; set only the non-secret
`BLOB_PUBLIC_HOSTNAME` so existing public images render without granting storage
write access.

The application refuses to start on a hosted Vercel deployment when the Blob token
is missing so uploaded media cannot silently land on an ephemeral filesystem. Local
development omits the token and uses the ignored `media/` directory instead.
New local file uploads store an empty `prefix`; public image mapping preserves their
Payload file URLs even when `BLOB_PUBLIC_HOSTNAME` enables shared-media reads.
Existing shared Media keeps its `media` prefix and public Blob URL. Do not copy local
file records into the shared CMS; upload approved originals through its release flow.
Hosted browser uploads remain server-mediated and are capped at 4 MB below Vercel's
request limit. The adapter's unconstrained direct-upload token route and remote-URL
paste feature are disabled. Public object URLs are served directly, so the adapter's
pre-hook file proxy is not installed; no-file and forged file-metadata requests are
rejected before Payload file generation. Larger approved masters require the
reviewed import workflow. Payload reserves a unique filename before each upload and
Vercel Blob adds a random suffix so replacements never overwrite a long-cached public
URL. Generated upload sizes stay disabled because adapter v3.86 does not persist their
randomized filenames; the CMS and guest UI use the stored original instead.

The Supabase Marketplace integration manages its additional `POSTGRES_*` and
`SUPABASE_*` values. Keep all values in the provider secret stores and inspect only
names and scopes with:

```bash
vercel env ls preview
vercel env ls production
```

Use the Supabase transaction-pooler connection for the hosted application's
`DATABASE_URL`; the Marketplace `POSTGRES_URL` is the source for that runtime value.
Keep Preview branch and Production secret scopes explicit although their data targets
are shared. Migration, backup and restore tools use the non-pooling connection
because those operations need a stable session. Do not reuse the application pooler
URL for them.

This split is also required for prerendering: the session pooler's 15-client limit was
exhausted by a 286-page parallel build, while the same build completed through the
transaction pooler. Treat a successful direct-connection migration check as database
evidence, not as approval to use that URL for the application runtime.

## Release

1. Review the intended commit and `git status --short --branch`. Exclude secrets,
   local tooling, and unrelated work.
2. Install dependencies when needed. For an application release, run `pnpm lint`,
   `pnpm typecheck`, `pnpm build` and `git diff --check`; the build already runs Node
   tests and locale/route audits. Use the task-specific verification guidance in
   [AGENTS.md](AGENTS.md) for documentation-only changes.
3. Push a non-production branch and verify its protected Preview. Draft review may
   use shared data with decision 0004's active credential and release guards intact.
4. Rehearse every migration against a fresh isolated restore. Use
   expand/migrate/contract sequencing so the old and new application remain
   compatible during deployment.
5. Back up and apply each reviewed migration once to the shared database; never replay
   the same migration as a content-promotion mechanism. Before
   changing connections, verify both environment Blob tokens resolve to the selected
   store and every persisted Media URL belongs to that retained store and delivers.
6. Push the approved commit to `main`, wait for the Git-triggered Production
   deployment, and complete the checks below.
7. Review drafts in protected Preview. Publish, unpublish or restore public content
   only through authenticated Production Payload Admin/API. Restore Site Settings
   versions there as well because Payload global restores rewrite the live row even
   when restored as draft. Then verify detail, aggregate and sitemap output
   immediately.

Run migrations from a trusted shell with the target Supabase non-pooling URL provided
as `DATABASE_URL` and a strong ephemeral `PAYLOAD_SECRET`:

```bash
pnpm payload migrate
pnpm payload migrate:status
```

Never use the shared database as the first migration test. Development
schema push remains disabled.

## Verification

Confirm that:

- `/` and `/admin` return `200`.
- Unauthenticated `/api/users?limit=1` returns `403`.
- Unauthenticated Site Settings and valid preview requests return `403`; an
  authenticated editor can enter and exit preview only for an allowlisted local
  route.
- An editor can create and update drafts but cannot release or manage users. A
  Preview administrator is also blocked from publish, unpublish, public restore,
  deletion, cross-user management and existing Media metadata edits. A Production
  administrator can perform those actions, and a loopback Docker administrator can
  manage disposable fixtures.
- An authenticated Media upload through Payload lands in the environment's Blob
  store with a unique object name, and its resulting public Blob URL loads. Direct
  client-token uploads and remote-URL paste are unavailable.
- A file above 4 MB and a create/update that forges stored file URL, name, prefix,
  focal or derived-image data are rejected before Payload fetches or processes them.
- Hosted Media file replacement and deletion are rejected. Preview may create new
  non-sensitive Media, while existing shared Media metadata edits require the
  Production release boundary. Keep destructive operations disabled until an
  independent Blob object backup and restore has been rehearsed.
- `/api/graphql` and `/api/graphql-playground` return `404`.
- Desktop and 390 px mobile views have no overflow, hydration error, framework
  overlay, or console error.
- Vercel reports the intended commit, Production target, Ready status, aliases,
  and `bom1` functions, with no unexpected runtime errors.

Use `vercel ls` to find a deployment and
`vercel inspect <deployment-url> --wait` to inspect it. Preview URLs are generated
and protected, so do not record a particular Preview URL here.

## CMS bootstrap

CMS credentials are neither seeded nor copied. The shared database owns one user set;
an approved owner assigns administrators and draft-only editors. User creation,
deletion and role changes run only through Production.

## Rollback and recovery

- For an isolated migration rehearsal without a scheduled provider backup, retain a
  reviewed same-project in-database rollback copy of its existing public tables and schema
  metadata until the migration and validation checks pass, then remove it explicitly.
  Such a copy protects only against the reviewed staging changes: it is not
  independent, its restore must be rehearsed before relying on it, and it does not
  survive project loss or satisfy the Production backup and restore requirement.
  A schema copied with table defaults can still depend on live public sequences;
  remove that reviewed copy before a clean logical restore and rehearse the exact
  command against the real schema topology.
- If Payload reports that the configured database tenant cannot be found, inspect the
  exact Supabase resource and environment state before changing secrets. With approval,
  resume that project and wait for both its HTTP and
  database endpoints to recover; then check migration status. Do not create a
  replacement database or rotate working connection values merely to clear a pause.
- Use `vercel rollback <deployment-url-or-id>` only when the previous application
  is compatible with the current database schema.
- Vercel rollback does not reverse migrations or restore Supabase data.
- Vercel Blob has no native backup for deleted objects. A database restore can still
  reference a missing file, so hosted Media replacement and deletion remain disabled
  until an independent object copy and restore procedure is proven.
- Use a reviewed corrective migration or a verified database restore plan for
  Production data or schema recovery.

Automated migration gating, backup and restore rehearsal, external error
monitoring, and custom-domain cutover remain launch requirements.
