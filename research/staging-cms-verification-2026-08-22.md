# Staging CMS verification — 2026-08-22

## Scope

This record captures the non-production verification performed for the Payload CMS,
Supabase and Vercel Blob foundation. It does not approve Production deployment,
media rights, a Property publication, or a frontend ownership cutover.

## Deployment and database evidence

- Vercel Preview built commits `7fd9fb0` and `4418eda` successfully with the
  Preview-only public Blob store connected. The reviewed deployment was `READY`,
  used Mumbai (`bom1`) functions, matched commit `4418eda`, and had no error or
  fatal runtime logs in the two-hour verification window. Production configuration
  was not changed.
- Commit `5d4ee7e` then deployed the reviewed hosted-media and rollback hardening as
  Preview deployment `dpl_5d4QP3wrbg2VFwXDb6ggdPebgP6P`. It reached `READY`, used
  Node.js 24 functions in Mumbai (`bom1`), and produced no error or fatal runtime
  logs during the verification window. The English and Japanese DLF routes returned
  `200`; anonymous Users access returned `403`; GraphQL and the disabled Vercel Blob
  client-upload route returned `404`. `/admin` returned to the first-user workflow.
  Production configuration and deployment were not changed.
- The English and Japanese DLF Crest guest pages rendered from the existing
  frontend snapshot without failed images or browser errors before any CMS
  ownership change.
- The Preview admin initially exposed two independent deployment defects. The
  missing Sharp shared library was fixed by tracing the Linux libvips runtime into
  Vercel functions. The remaining `users.role` database error correctly identified
  an unapplied staging migration rather than an application fallback.
- Supabase staging is on the Free plan and therefore had no provider-managed
  scheduled backup. Before migration, a non-public
  `cms_backup_20260821_pre_mvp` rollback schema copied all 12 existing public
  tables with exact row counts and captured columns, indexes, constraints, enums
  and sequence state. The only stored rows were the three existing Payload
  migration records; `users`, `properties` and both Property version tables were
  empty. This is a same-project in-database rollback copy, not an independent logical
  backup. Its row counts and schema metadata were checked, but restore was not
  rehearsed; it does not protect against project loss and is not a substitute for the
  independent backup and restore rehearsal required for Production. Retain it only
  through staging validation, then remove it explicitly.
- The exact `up` SQL from the two reviewed checked-in migrations was applied in
  transactions. The extracted SQL checksums were
  `9ed9c71382e5672c6a29726cb3a1342bef6ee79a9beb4d60f319a33a626259ad`
  for `20260821_202224_cms_mvp_foundation` and
  `c78321fc44401b769de8b031dbc3312149e91ce7bd02027ef699853b3ff4359f`
  for `20260821_212030_property_mvp`. The staging schema and Payload migration ledger
  then matched all five checked-in migrations, with both new names in batch 3. This
  was an exact transactional SQL application plus ledger update, not a claim that the
  Payload migration runner performed the two remote applications.
- `/admin` subsequently reached Payload's first-user workflow and the complete CMS
  navigation. A disposable staging-only administrator was created to prove the
  bootstrap hook and then deleted directly from staging; no CMS user credentials were
  retained. `/admin` returned to the first-user workflow afterward. A final read-only
  check found 5 migration rows with 5 unique names; zero users, sessions, preferences,
  preference relations, locks, lock relations, key/value rows, Media, Site Settings,
  Cities, Amenities, FAQs, Testimonials, Properties and every corresponding version
  table. The Property relationship table and `properties.city_id` exist, and the old
  localized city text column is absent.

## Hosted hardening verification

Before publication, the code review found that the adapter's authenticated direct
upload token route did not constrain object path, MIME type, or size, and remote-URL
paste bypassed Payload's safe-fetch guard. It also found that Blob object deletion
could not be recovered from the database rollback copy. The MVP fix keeps uploads
server-mediated with a 4 MB browser limit, disables remote-URL paste, keeps Payload's
pre-hook Blob file proxy uninstalled, gives objects unique names, and rejects no-file
creates, forged stored file data, hosted file replacement and Media deletion while
allowing metadata edits. Those destructive actions stay blocked until independent
Blob object backup and restore is proven. These controls and the migration down-guard
hardening were added after the `4418eda` verification and deployed in `5d4ee7e`.
The unauthenticated access and route checks passed; an approved authenticated Media
create, public Blob delivery and the rejection lifecycle still require the persistent
staging owner and explicit approval recorded below.
Only the migration `down` functions changed; the applied `up` SQL and recorded
checksums are unchanged.

The revised batch preflight was exercised against isolated local PostgreSQL temporary
tables: it passed when every root table was empty, rejected a version-only
`_properties_v` row, and rejected a foundation-only editor row before any migration
could run. After both expected failures, the real local database still had 5 ledger
rows with 5 unique names and retained Media, Site Settings, Property versions and
Property relationship tables. The earlier empty local down/up rehearsal remains
recorded separately; these tests do not claim a remote staging rollback.

## DLF draft evidence

The single-record dry run for `dlf-crest-sector-54-gurgaon` remains conflict-free.
It plans one Property, one City, 12 Amenities and 28 Media records: one hero, one
SEO, one listing, 12 amenity icons and 13 floor plans. It does not publish or delete
anything.

The draft was intentionally not applied to staging. The importer still refuses
non-local apply, and the 28 current remote files remain reconstruction candidates
rather than approved masters. Uploading them to the durable Preview Blob store would
cross the recorded media-rights boundary. No fake or temporary Property media was
substituted.

## Remaining staging gates

1. From a trusted shell with the staging connection secret, run
   `pnpm payload migrate:status`; the direct ledger, uniqueness and schema checks are
   complete, but this canonical runner check has not yet been executed remotely.
2. An approved owner creates the persistent staging administrator separately from
   Production.
3. With explicit approval for the authenticated external upload, run a synthetic
   Media create and public-URL delivery through Payload. Also prove direct client
   upload, remote-URL paste, forged file data, oversize upload, file replacement and
   Media deletion are unavailable.
4. Obtain approved DLF media masters plus credit, rights and localized alt-text
   decisions. Then add the smallest explicit staging import path, capture before
   and after counts, and import the DLF record as a draft only.
5. Review both localized draft previews, editing, booking/enquiry, SEO and responsive
   behavior; then run the publish, edit, unpublish and cache-refresh lifecycle.
6. Only after those gates pass may a reviewed code slice add DLF Crest to the
   ownership manifest and remove its frontend runtime data. Missing or invalid CMS
   content must remain visible and must never revive a snapshot fallback.
7. Remove `cms_backup_20260821_pre_mvp` after staging validation; before the first
   content import, capture a fresh recovery point whose restore procedure is actually
   rehearsed.
