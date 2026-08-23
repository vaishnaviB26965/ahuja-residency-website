# Staging CMS verification — 2026-08-22

## Scope

This record captures the non-production verification performed for the Payload CMS,
Supabase and Vercel Blob foundation, including the first DLF Crest Preview-backed
cutover trial on 2026-08-23. It does not approve Production deployment, media rights,
or the reconstructed DLF facts as Production content.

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

## DLF Preview import and cutover evidence

The owner first instructed this slice to download the images from the current public
DLF links and migrate this one Property, then explicitly asked to publish and try the
cutover in Preview on 2026-08-23. That authorizes this non-production trial; it does
not establish durable media rights, approve the reconstructed facts, or authorize a
Production change.

The import used an exact hosted boundary: Preview environment, staging Supabase
project `qxxilaxnebqulmqqlrpd`, Preview Blob store `szzzqg36h065fkow`, and only
`dlf-crest-sector-54-gurgaon`. It had no Production or bulk target and could not
publish or delete. The canonical Payload migration-status command reported all five
checked-in migrations as run. Before content, staging and the Preview Blob store both
had zero CMS content/files. The one-time hosted import target was removed from the
working cutover slice after the source record moved; the retained importer is again
local-only.

A 328,803-byte custom-format public-schema dump was captured outside the repository
before import with SHA-256
`e4499e208a87dce8e26df56f95079b5c38b0fa83df50aa754606979fded7a456`.
Restoring it into an isolated PostgreSQL 17 database reproduced five migrations and
zero Users, Media, Cities, Amenities, Properties or version rows. A later atomic clean
restore against staging correctly made no change because the retained
`cms_backup_20260821_pre_mvp` schema still depends on live public sequences. Recovery
of the first import attempt therefore used one transaction that removed only the
expected provenance-owned rows and rechecked five migrations plus zero content. A
separate 596,809-byte pre-publication custom-format dump then completed with SHA-256
`b54005232b3cb3eba1b4b87d592cd41a6b8452a2b3619208f9d48bb220fda46f`.
PostgreSQL 17 parsed all 1,318 archive entries, and an isolated public-schema restore
reproduced five migrations, 28 Media, one City, 12 Amenities, one draft Property, two
Property versions and zero published Properties. This is the fresh database recovery
point for the imported draft state; Blob still has no independent restore path.

The first apply exposed an adapter defect: with generated image sizes plus random Blob
suffixes, adapter v3.86 does not persist each randomized size filename and can race a
resized filename into the main Media metadata. The corrected local slice removes
generated upload sizes, regenerates Payload types, and keeps one random-suffixed,
immutable original per Media record. That hardening and the cutover code are not in a
new hosted Preview deployment yet. The corrected import created exactly 28 Media, one
City, 12 Amenities and one Property. The 28 roles are one hero, one SEO, one listing,
12 amenity icons and 13 floor plans. All 28 referenced Blob originals returned image
responses from the exact Preview hostname. The failed first attempt left 56 public,
unreferenced Blob objects; they remain isolated from every Media record until their
exact deletion is explicitly approved.

The immediate import rerun reported all 28 Media, one City, 12 Amenities and one
Property unchanged. Publication then promoted the provenance-owned City, 12 Amenities
and DLF Property in both locales. A final anonymous Payload read found exactly one
published DLF record, 12 populated Amenities and 13 floor plans in English and
Japanese. The record remains enquiry-only and has no booking-provider identifiers.

The local cutover code adds only DLF Crest to the ownership manifest and physically
removes its shared facts, English/Japanese detail records, serviced-apartment listing
source and English/Japanese listing copy. The remaining snapshot contains 40 disjoint
Properties. Guest detail, listing, city-filter, search, sitemap and structured data
now read DLF through the server-only Payload query boundary; there is no browser-side
CMS fetch and no deleted snapshot fallback. Explicit historical sort orders keep DLF
before Mahindra Luminare after the physical deletion.

The first visual comparison after cutover found that the reconstructed single hero
did not match the current public page. Production uses seven desktop slider images in
this exact order: `Crest-FACAD.webp`, `Pool-1.webp`, `reception.webp`, `Room2.webp`,
`Rest2.webp`, `Rest.webp`, and `Kitchen.webp`. All seven 2560-by-1707 WebP files were
downloaded from those observed public URLs, inspected, hashed, and added as new,
immutable Preview Media records without replacing or deleting any existing object.
Their English and Japanese alt text describes the visible scene rather than relying
on misleading source filenames. The prior `5197.jpg` record is now the single gallery
image, matching its separate Production slideshow role.

The comparison also found three related cards before floor plans. A sixth migration,
`20260823_225038_property_related_cards`, adds an editor-ordered maximum of three
type-and-slug identities to Property base and version tables. Its up path refuses to
drop any populated deprecated thumbnail metadata, and its first down guard refuses a
partial batch rollback when related selections exist. In an isolated database, all
six migrations ran, clean down/up passed, and an inserted version-only related row
blocked down with the ledger and schema intact. Preview had zero thumbnail metadata,
so the migration ran there as batch 4 and the canonical ledger now reports six of six.

Before that Preview schema/data repair, a 727,205-byte custom-format dump was captured
outside the repository at
`/Users/akshay/Desktop/akshay-os-code/projects/.ahuja-private-backups/preview-pre-dlf-qa-fix-20260823.dump`
with mode `0600` and SHA-256
`b008b0e436fb664522c0ee283d16314339afe4c8eaa09ab452c634dc3c82d761`.
PostgreSQL 17 parsed its catalog and restored the public schema into an isolated local
database. The restore reproduced five unique migrations through batch 3, 28 Media,
one published DLF Property, three Property versions, and no related-card tables; the
isolated database and container copy were then removed. This is a database recovery
point from before the sixth migration and seven new objects, not an independent Vercel
Blob backup. Restoring it would intentionally leave those immutable objects orphaned
until a separately approved cleanup.

A production build against the Supabase session pooler exhausted its 15-client limit
during prerendering. The same 286-page build passed with the transaction-pooler URL,
so Preview `DATABASE_URL` is now set only for `codex/cms-mvp-schema` from the provider's
transaction-pooled `POSTGRES_URL`; Production was not changed. The full 93-test suite,
lint, strict typecheck, locale audit and 140-route audit passed. Preview-backed local
browser checks passed for the English and Japanese detail pages, all seven hero
controls and their circular order, the exact three related cards and their images, the
root serviced-apartment listing, search consumer, and generated sitemap membership.
The enquiry action appears before related cards, related cards before all 13 floor
plans, and the DLF listing remains before Mahindra Luminare. The homepage does not
show DLF because it has a separate curated featured-apartment list; that editorial
selection was intentionally unchanged. The in-app browser rejected the automated
390 px harness, so a manual narrow-viewport visual pass remains a hosted Preview gate;
the built document order and existing responsive breakpoints preserve the same section
sequence.

## Remaining staging gates

1. Review and commit this slice, deploy that exact commit to protected Preview, and
   repeat the guest, cache, sitemap and runtime-log checks on the hosted deployment.
2. An approved owner creates the persistent staging administrator separately from
   Production. Use it to prove browser Media create/public delivery and rejection of
   direct client upload, remote-URL paste, forged file data, oversize upload, file
   replacement and Media deletion.
3. Explicitly approve and remove only the 56 recorded unreferenced failed-attempt Blob
   objects.
4. Before Production, replace or approve the current DLF media candidates with credit,
   rights and localized alt-text decisions. Approve the flagged floor-plan labels,
   areas, amenities, view, transport, distance and SEO claims.
5. Run the hosted publish, edit, unpublish, republish and cache-refresh lifecycle. If
   the trial must be reversed, unpublish DLF and deploy the matching reviewed snapshot
   rollback together; never revive a hidden fallback.
6. Remove `cms_backup_20260821_pre_mvp` after staging validation and rehearse a clean
   logical restore against the real schema topology. Prove independent Blob backup and
   restore before Production content work or destructive Media operations.
