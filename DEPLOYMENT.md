# Deployment operations

This file owns the durable Vercel and Supabase topology and release procedure.
Never add credentials, connection strings, database exports, or guest data.

## Topology

| Environment | Application | Database |
| --- | --- | --- |
| Local | Developer machine | Docker PostgreSQL on `127.0.0.1:5433` |
| Preview | Protected Vercel deployment from a non-production branch | Supabase `ahuja-residences-staging` |
| Production | [ahuja-residences-website.vercel.app](https://ahuja-residences-website.vercel.app) from `main` | Supabase `ahuja-residences-production` |

- GitHub: `akshay-patel-y/ahuja-residency-website`
- Vercel: `akshaypatelys-projects/ahuja-residences-website`
- Vercel Functions run in Mumbai (`bom1`) through [`vercel.json`](vercel.json).
- The existing `ahujaresidences.com` domain has not been cut over.
- Preview and Production have separate databases, secrets, CMS users, and data.

## Environment contract

Each Vercel environment requires server-only `DATABASE_URL`, `PAYLOAD_SECRET`, and
`BLOB_READ_WRITE_TOKEN` values. Preview and Production use separate public Vercel
Blob stores and tokens. Connect each store only to its intended environment; Vercel
adds the token automatically and the application derives that store's exact public
image hostname at build time.

The application refuses to start on a hosted Vercel deployment when the Blob token
is missing so uploaded media cannot silently land on an ephemeral filesystem. Local
development omits the token and uses the ignored `media/` directory instead.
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
Keep Preview branch scoping and Production scoping separate. Migration, backup and
restore tools instead use the non-pooling connection because those operations need a
stable session. Do not reuse the application pooler URL for them.

This split is also required for prerendering: the session pooler's 15-client limit was
exhausted by a 286-page parallel build, while the same build completed through the
transaction pooler. Treat a successful direct-connection migration check as database
evidence, not as approval to use that URL for the application runtime.

## Release

1. Review the intended commit and `git status --short --branch`. Exclude secrets,
   local tooling, and unrelated work.
2. Run the install and verification commands in [`AGENTS.md`](AGENTS.md).
3. Before the CMS foundation deploys, provision a public Vercel Blob store in the
   environment's region and connect it only to that Vercel environment.
4. Push a non-production branch and verify its protected Preview against the
   staging database.
5. Review new Payload migrations, apply them to staging, and confirm their status.
6. For an approved release, apply the same migrations to Production before
   activating application code that depends on them.
7. Push the approved commit to `main`, wait for the Git-triggered Production
   deployment, and complete the checks below.

Run migrations from a trusted shell with the target Supabase non-pooling URL provided
as `DATABASE_URL` and a strong ephemeral `PAYLOAD_SECRET`:

```bash
pnpm payload migrate
pnpm payload migrate:status
```

Never test migrations against Production. Development schema push remains
disabled.

## Verification

Confirm that:

- `/` and `/admin` return `200`.
- Unauthenticated `/api/users?limit=1` returns `403`.
- Unauthenticated Site Settings and valid preview requests return `403`; an
  authenticated editor can enter and exit preview only for an allowlisted local
  route.
- An editor can create and update drafts but cannot publish or manage users; an
  administrator can publish and manage roles.
- An authenticated Media upload through Payload lands in the environment's Blob
  store with a unique object name, and its resulting public Blob URL loads. Direct
  client-token uploads and remote-URL paste are unavailable.
- A file above 4 MB and a create/update that forges stored file URL, name, prefix,
  focal or derived-image data are rejected before Payload fetches or processes them.
- Hosted Media file replacement and deletion are rejected while metadata edits
  remain available. Keep those destructive operations disabled until an independent
  Blob object backup and restore has been rehearsed.
- `/api/graphql` and `/api/graphql-playground` return `404`.
- Desktop and 390 px mobile views have no overflow, hydration error, framework
  overlay, or console error.
- Vercel reports the intended commit, Production target, Ready status, aliases,
  and `bom1` functions, with no unexpected runtime errors.

Use `vercel ls` to find a deployment and
`vercel inspect <deployment-url> --wait` to inspect it. Preview URLs are generated
and protected, so do not record a particular Preview URL here.

## CMS bootstrap

CMS credentials are neither seeded nor copied. An approved owner creates the first
user through `/admin` separately in staging and Production. The CMS foundation
migration backfills existing Payload users as administrators to preserve their prior
authority; an approved owner then assigns draft-only editor roles deliberately.

## Rollback and recovery

- When a staging database has no scheduled provider backup, retain a reviewed,
  same-project in-database rollback copy of its existing public tables and schema
  metadata until the migration and validation checks pass, then remove it explicitly.
  Such a copy protects only against the reviewed staging changes: it is not
  independent, its restore must be rehearsed before relying on it, and it does not
  survive project loss or satisfy the Production backup and restore requirement.
  A schema copied with table defaults can still depend on live public sequences;
  remove that reviewed copy before a clean logical restore and rehearse the exact
  command against the real schema topology.
- If Payload reports that the configured database tenant cannot be found, inspect the
  exact Supabase resource and environment state before changing secrets. With approval,
  resume the existing environment-specific project and wait for both its HTTP and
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
