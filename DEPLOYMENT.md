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

Each Vercel environment requires server-only `DATABASE_URL`, `PAYLOAD_SECRET`,
`R2_BUCKET`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, and `R2_ENDPOINT` values,
plus the public HTTPS `R2_PUBLIC_URL`. Preview and Production use separate R2
buckets and credentials. Configure each bucket's CORS policy for authenticated
browser uploads from its exact admin origins. `R2_ENDPOINT` is the S3-compatible API
endpoint; `R2_PUBLIC_URL` is the guest-facing media origin and is added to the
Next.js image allowlist at build time.

The application refuses to start on Vercel when any R2 value is missing so uploaded
media cannot silently land on an ephemeral filesystem. Local development may omit
the R2 values and uses the ignored `media/` directory instead.

The Supabase Marketplace integration manages its additional `POSTGRES_*` and
`SUPABASE_*` values. Keep all values in the provider secret stores and inspect only
names and scopes with:

```bash
vercel env ls preview
vercel env ls production
```

## Release

1. Review the intended commit and `git status --short --branch`. Exclude secrets,
   local tooling, and unrelated work.
2. Run the install and verification commands in [`AGENTS.md`](AGENTS.md).
3. Before the CMS foundation deploys, provision the environment's R2 bucket,
   credentials, public media origin, and exact-origin CORS rules.
4. Push a non-production branch and verify its protected Preview against the
   staging database.
5. Review new Payload migrations, apply them to staging, and confirm their status.
6. For an approved release, apply the same migrations to Production before
   activating application code that depends on them.
7. Push the approved commit to `main`, wait for the Git-triggered Production
   deployment, and complete the checks below.

Run migrations from a trusted shell with the target Supabase non-pooling URL
provided as `DATABASE_URL` and a strong ephemeral `PAYLOAD_SECRET`:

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
- A Media upload succeeds, its browser upload targets the environment's R2 bucket,
  and its resulting public URL loads from `R2_PUBLIC_URL`.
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

- If Payload reports that the configured database tenant cannot be found, inspect the
  exact Supabase resource and environment state before changing secrets. With approval,
  resume the existing environment-specific project and wait for both its HTTP and
  database endpoints to recover; then check migration status. Do not create a
  replacement database or rotate working connection values merely to clear a pause.
- Use `vercel rollback <deployment-url-or-id>` only when the previous application
  is compatible with the current database schema.
- Vercel rollback does not reverse migrations or restore Supabase data.
- Use a reviewed corrective migration or a verified database restore plan for
  Production data or schema recovery.

Automated migration gating, backup and restore rehearsal, external error
monitoring, and custom-domain cutover remain launch requirements.
