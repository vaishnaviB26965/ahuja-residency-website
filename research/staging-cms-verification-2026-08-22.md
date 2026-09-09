# Staging CMS verification — 2026-08-22

## Scope

This historical record covers 2026-08-22 through 2026-09-01: the CMS foundation,
all 41 Property cutovers, Posts, resource Pages, Venues and Web Stories. Its dated
counts, temporary importers and separate-environment procedures describe those
checkpoints. Shared-CMS activation followed on September 2; use
[DEPLOYMENT.md](../DEPLOYMENT.md) for current operations and
[ROADMAP.md](../ROADMAP.md) for outstanding approvals. Migration verification did
not approve media rights or reconstructed business facts.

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

1. Review and commit the two-Property slice, deploy that exact commit to protected Preview, and
   repeat the guest, cache, sitemap and runtime-log checks on the hosted deployment.
2. An approved owner creates the persistent staging administrator separately from
   Production. Use it to prove browser Media create/public delivery and rejection of
   direct client upload, remote-URL paste, forged file data, oversize upload, file
   replacement and Media deletion.
3. Explicitly approve and remove only the 56 recorded unreferenced failed-attempt Blob
   objects.
4. Before Production, replace or approve the current DLF and Sunder media candidates
   with credit, rights and localized alt-text decisions. Approve their flagged facts,
   facility, distance, review and SEO claims.
5. Run the hosted publish, edit, unpublish, republish and cache-refresh lifecycle for
   both owned Properties. If a trial must be reversed, unpublish that Property and
   deploy the matching reviewed snapshot rollback together; never revive a hidden
   fallback.
6. Remove `cms_backup_20260821_pre_mvp` after staging validation and rehearse a clean
   logical restore against the real schema topology. Prove independent Blob backup and
   restore before Production content work or destructive Media operations.

## Sunder Nagar schema preparation — 2026-08-23

Before the second Property import, a 361,759-byte custom-format Preview public-schema
dump was captured outside the repository at
`/Users/akshay/Desktop/akshay-os-code/projects/.ahuja-private-backups/preview-pre-sunder-schema-20260823.dump`
with mode `0600` and SHA-256
`a6d1a462a9d7804960272d932f78b7b4de039dc36f182fd9d944bea9763bedd3`.
PostgreSQL 17 parsed 899 archive-list lines. A clean restore into an isolated local
database reproduced six unique migrations, 35 Media records, one published DLF
Property and the related-card tables; the isolated restore database was then removed.
This recovery point still cannot restore Vercel Blob objects.

Migration `20260823_235009_property_homepage_media` adds one optional Media
relationship to Property base and version tables for the curated homepage card image.
Its clean seven-migration down/up path passed in an isolated database, and a synthetic
version-only homepage selection blocked rollback while leaving all seven ledger rows
and the schema intact. The exact Preview database then ran only this migration as
batch 5; canonical status reports seven of seven. No Property or Media content was
created, changed, published or deleted by this schema step.

The Sunder Nagar dry run now has zero structural conflicts and plans 50 unique Media,
one City, 27 Amenities, four FAQs, five Testimonials and one Property. Its current
public source claims, review attributions and media rights/credits remain unapproved,
so no Sunder Nagar record or Blob object has been written to Preview and the ownership
manifest remains unchanged.

The configured SynXis hotel `96788` / chain `34682` was inspected read-only for
September 15, 2026 and January 15, 2027 stays. Across the available results it lists
all four public room types with one king bed and capacity for two: Deluxe at 220–225
sq ft, Premium at 225–255 sq ft, Executive Suite at 275–300 sq ft and Maharani Suite
at 375 sq ft. These provider-owned values replace the contradictory reconstructed
“1 Adult”, single-bed/double-bed and smaller room-size copy in both locales. No rate
was copied into CMS content and no booking was started.

The source also repeated power backup twice with the same icon under equivalent
labels. That duplicate was removed in both locales. SynXis independently records 25
climate-controlled rooms, free Wi-Fi, soundproofing, minibars, flat-screen TVs, rain
showers and work desks; those observations support existing claims but do not prove
the broader facility list. The remaining uncorroborated amenities stay in the owner
approval gate rather than being silently removed.

The same plan was applied twice to a disposable local database after all seven
migrations ran cleanly. The current run created exactly 50 Media, 27 Amenities, five
Testimonials, four FAQs, one City and one draft Property; the second run reported
every record unchanged and created or updated nothing. Direct SQL then confirmed two
draft versions per versioned record (one per locale write), zero published versions,
English and Japanese rows for the latest Property, 100 localized Media rows, and all
50 distinct Media linked through the Property, room or Amenity graph. Anonymous
published Property reads returned zero. The 50 local files and the disposable
database were removed after verification. This proves importer completeness and
resume behavior locally; it is not evidence of a hosted Blob upload or publication.

A second disposable test restored the verified pre-Sunder Preview dump, applied the
seventh migration and then imported Sunder. It preserved the existing published DLF
Property and every existing dependency without updates, reused one identical Media
record, and created 49 new Media plus the Sunder-only draft dependency graph. The
clone ended with both Property records, DLF still published, Sunder still draft and
84 total Media. The clone, its 49 local files and the temporary in-container dump
copy were removed. This closes the shared-dependency regression case without writing
to Preview.

## Sunder Nagar Preview cutover — 2026-08-23

The owner approved the current public Sunder content and media candidates for the
Preview migration only. This covered copying the candidate files into the public
Preview Blob store and using reconstructed claims for staging QA; it did not approve
Production rights, credits or final facts.

Before content import, the 612,556-byte custom-format database recovery copy
`preview-pre-sunder-content-20260823.dump` was stored outside the repository with
mode `0600` and SHA-256
`ecb9c3099d867f0975ac8e0eb577a64336b0afac974a801987de7afc79b8009d`.
Its full archive and public-schema restore were rehearsed. After the idempotent draft
import and before publication, `preview-pre-sunder-publication-20260823.dump` was
captured at 644,412 bytes with mode `0600` and SHA-256
`0fb9be25a7ab0f7385c6bcefc7571419eaf7b6df5867a6674bac1f5d702dc76d`;
an isolated PostgreSQL 17 restore reproduced DLF published, Sunder draft, 84 Media
and seven unique migrations. These database copies do not independently restore Blob
objects, so Media replacement and deletion remain disabled.

The guarded one-slug Preview import created 49 new Media and reused one identical DLF
Media record. It created one City, 27 Amenities, four FAQs, five Testimonials and one
draft Property, then reported every record unchanged on an immediate rerun. All 50
linked originals resolved from the exact Preview Blob hostname and returned image
responses. Publication promoted the 37 referenced versioned dependencies before the
Property and preserved English and Japanese localized rows. A second publish changed
nothing. The final Preview database has seven unique migrations, 84 Media, two
published Properties, and the latest Sunder version links 50 distinct Media, 27
Amenities, four FAQs and five Testimonials.

The cutover manifest now contains Sunder Nagar and DLF Crest only. Sunder's shared
facts, English and Japanese detail copy, hotel listing row and localized listing copy,
frontend booking configuration and homepage image override were physically removed.
Explicit sort orders preserve Sunder as the fifth hotel between City Centre and
Noida. Its SynXis booking contract now comes from Payload. During a real Preview
unpublish rehearsal, both detail locales returned 404 while root and city listings,
search, English and Japanese homepages and sitemap stayed 200 and omitted Sunder; no
deleted snapshot text returned. Republish restored every surface and both sitemap
URLs.

Local browser checks passed the English and Japanese detail pages with 12 hero images,
four gallery images, four room types and 12 room images, 27 feature relationships,
four FAQs, five Testimonials, booking controls, exact Preview Blob sources and no
broken images. Root and Delhi hotel listings, search, homepages and sitemap passed.
The build first caught and fixed localized CMS City names being used as unstable
listing identifiers; listings now map the stable City slug to the canonical filter
key. The lifecycle also caught and fixed aggregate pages crashing on an unpublished
owned Property; those surfaces now omit it without fallback.

Published listing reads were initially request-only memoized and took 3–6.6 seconds
against remote Preview. They now use one tagged Next data-cache entry invalidated by
the same Property and dependency hooks as the affected paths. In the rebuilt local
production server, the first English Hotels response was 0.30 seconds and subsequent
English and Japanese listing and search responses were 0.01–0.03 seconds. The full
98-test suite, lint, strict typecheck, locale audit, 140-route audit and all 286
production pages passed against Preview.

After publication, a third private recovery copy,
`preview-post-sunder-publication-20260823.dump`, was captured at 405,635 bytes with
mode `0600` and SHA-256
`568ab15ce2fa26443e52f334e6c1052950c1f2281d6312727e04dbe588b46957`.
PostgreSQL 17 listed 903 archive entries; a clean isolated restore reproduced all
seven migrations, all 84 Media and both published Properties. The disposable restore
database was deleted after verification.

## Ahuja Residency Noida Preview cutover — 2026-08-23

The owner approved using the current public Noida content and media candidates for
the incremental Preview migration only. This authorizes staging review, not
Production rights, credits, testimonial use or final fact approval.

The dated source snapshot was stale at the media boundary: it treated four gallery
images as the complete hero set and exposed no gallery. A fresh read-only production
audit found 11 ordered hero images plus the separate four-image gallery. All 15 were
downloaded and visually inspected; localized hero, gallery and room-photo alt text was
made descriptive. The shared Property template now renders the gallery with the same
accessible slider implementation as the hero, without adding another carousel
system. For Properties without floor plans, FAQs and Testimonials stay in the main
content column and the related cards follow the action card, preserving Noida's
production section order. The related-card order is stored on the Property as AR
Suites Sohna Road, HAYs AIR and Ahuja Residences GCR.

Noida originally overlapped 25 published Sunder Nagar Amenities. Six Japanese labels
differed even though their stable keys, categories and icons represented the same
Amenities. Those labels were normalized to the already-published canonical Japanese
copy, and the duplicate `24 hrs power backup` row plus its matching icon slot were
removed in both locales. This is an approved Preview normalization rather than an
exact reproduction of the duplicated production row. The importer now treats a
different import hash on an existing City or Amenity as a hard preflight conflict, so
another Property cannot silently create a draft mutation of a shared published
dependency.

Before the first write, `preview-pre-noida-content-20260823.dump` was captured at
657,173 bytes with mode `0600` and SHA-256
`6de0408d085c9187038f3624bd5c765243a55d62e0a2ef864322680a812fd4ce`.
Its 1,348-entry archive and public-schema restore were rehearsed and reproduced all
seven migrations, 84 Media and the two previously published Properties. After the
draft import and before publication,
`preview-pre-noida-publication-20260823.dump` was captured at 428,455 bytes with mode
`0600` and SHA-256
`76d0d42713cf23069fbb410db41f1e760dec33c63a69043ae291f38e4687fd3c`;
an isolated restore reproduced 107 Media, three Properties, and Noida still draft.

The corrected one-slug plan contained one Property, one City, 26 Amenities, four
FAQs, four Testimonials and 42 unique Media. The Media graph covers 11 heroes, four
gallery images, six room images, 26 Amenity icons, and the listing, homepage and SEO
roles; repeated role use is intentionally deduplicated. The guarded Preview import
reused 19 existing Media and 25 canonical Amenities, created 23 Media, one Amenity,
one City, four FAQs, four Testimonials and the Noida Property, and did not update DLF
Crest or Sunder Nagar. An interrupted first process was safely resumed through the
stored pending-import marker. A final rerun reported all 42 Media, 26 Amenities, one
City, four FAQs, four Testimonials and the Property unchanged, with zero creates or
updates and all 42 public Blob originals delivered as images.

Publication promoted the 35 referenced versioned dependencies before Noida and
verified the English name `Ahuja Residency NOIDA` and Japanese name
`Ahuja Residency ノイダ`. A second publication attempt was a no-op. Preview then held
107 Media, three Cities, 40 Amenities, eight FAQs, nine Testimonials and three
published Properties. The ownership manifest now contains DLF Crest, Sunder Nagar
and Noida only. Noida's shared facts, paired detail copy, localized listing copy,
hotel listing row, booking configuration and homepage override were physically
removed from the frontend. Its BookMyStay property identifier `41408`, localized
content and media now come from Payload; explicit sort orders preserve Noida as the
sixth Hotel after Sunder Nagar.

The unpublish rehearsal left DLF and Sunder published and changed Noida to draft.
After a clean generated build, both Noida detail locales returned 404, while English
and Japanese root listings, Noida city listings, search, homepages and sitemap stayed
200 and contained zero Noida identities. No deleted snapshot content returned. The
first ordinary rebuild exposed the prior published listing data cache because the
guarded CLI deliberately disables request-bound revalidation; moving the generated
cache aside proved the underlying unpublished query behavior. The actual admin
workflow remains covered by the Property and dependency invalidation hooks. Republish
restored Noida to every surface and both sitemap locales.

The final clean local production build rendered both Noida detail locales and every
aggregate surface with 200 responses. The serialized page data contained all 11 hero
and four gallery Media records from the exact Preview Blob store, the audited booking
identifier, and the production related-card order. The root Hotel listing kept Noida
sixth in both locales; the Noida city filter and search each returned one result.
The 100-test suite, lint, strict typecheck, locale audit (147 messages and 10,055
paired content values), 140-route audit and all 286 production pages passed against
Preview. A hosted narrow-viewport visual pass remains part of the protected Preview
deployment gate.

Known Production approval items remain: reconcile hotel versus serviced-apartment SEO
wording, Studio kitchenette copy versus appliances shown for every room, one-adult
occupancy versus single-and-double-bed copy, the car-rental promise, the New Delhi
FAQ wording, five missing attraction distances, all four testimonial attributions,
and durable rights and credits for the current public media candidates.

After the republish lifecycle, `preview-post-noida-publication-20260823.dump` was
captured outside the repository at 686,138 bytes with mode `0600` and SHA-256
`15c0b6f3c472c09c26c758ffaa42ef3fa9f84cf6a313e8d69a0cb1b7d45b00c0`.
PostgreSQL 17 listed 1,348 archive entries. A public-schema restore in an isolated
PostgreSQL 17 database reproduced seven migrations, 107 Media, three Cities, 40
Amenities, eight FAQs, nine Testimonials and all three Properties published,
including Noida. The disposable restore database was deleted. These database copies
do not independently restore Blob objects, so hosted Media replacement and deletion
remain disabled.

## AIR by Ahuja Residences Preview cutover — 2026-08-24

The owner approved the current public AIR content and media candidates for this
incremental Preview migration only. This does not approve Production rights,
credits, testimonial use or the unresolved factual claims below.

The dated source snapshot had confused two independent media systems: it stored four
March gallery images as the complete hero set and exposed no gallery. A fresh
read-only production audit found 13 ordered manual banner slides, a separate
four-image manual gallery, and three room types with three lightbox images each. All
26 Property photographs were downloaded and visually reviewed. English and Japanese
scene-specific alt text replaced filename-like room labels. The shared Property
template now keeps the hero manual, renders the secondary gallery one-up below 960 px
and two-up from 960 px, and renders room images two-up on mobile and three-up from
640 px. Both galleries use the same keyboard-accessible native dialog lightbox. AIR's
production related-card order is AR Suites Sohna Road, HAYs AIR and Ahuja Residences
GCR; AIR remains intentionally absent from the curated homepage list.

AIR overlapped 23 already-published Amenities. Six Japanese labels differed despite
matching stable keys, categories and icon identities, so the AIR source was
normalized to the already-published canonical Japanese copy before import. The
shared records were then reused without creating drafts or changing DLF Crest,
Sunder Nagar or Noida. The corrected one-slug plan contained one Property, one City,
31 Amenities, four FAQs, 12 Testimonials and 54 unique Media. Its role graph covers
13 heroes, four gallery images, nine room images, 31 Amenity icons, and listing and
SEO images; repeated source URLs are deduplicated.

Before the first AIR write, the public schema was captured outside the repository as
`preview-pre-air-content-20260823.dump` at 430,080 bytes with mode `0600` and
SHA-256 `f8ce3cfa134934b9fb96fb446060cd7c3d816b1715c6749b185445dd3eed4c71`.
PostgreSQL 17 listed 888 archive entries. An isolated restore reproduced seven
migrations, 107 Media, three Cities, 40 Amenities, eight FAQs, nine Testimonials and
the three prior Properties published, with no AIR record.

The guarded Preview import reused 19 existing Media, 23 Amenities and the Gurugram
City; it created 35 Media, eight Amenities, four FAQs, 12 Testimonials and one AIR
draft. It performed no updates. All 54 public Blob originals returned image content,
both locales were present, and anonymous Property reads returned zero while AIR was
draft. An immediate second run reported all 54 Media, 31 Amenities, the City, four
FAQs, 12 Testimonials and the Property unchanged, with zero creates or updates.
Direct relationship checks found 13 heroes, four gallery images, 22 hotel Amenities,
nine room Amenities, three rooms with three images each, four FAQs, 12 Testimonials,
three nearby groups with 12 places, and three related cards. The booking contract is
Sabre SynXis Hotel `96784`, Chain `34682`.

First publication promoted AIR plus 24 new dependencies and reused 24 already-
published dependencies. The verified English name is `AIR By Ahuja Residences –
Gurugram`; the Japanese name is `AIR by Ahuja Residences – グルグラム`. A complete
unpublish and republish rehearsal then changed only AIR, leaving all 48 dependencies
published. Preview now holds 142 Media, three Cities, 48 Amenities, 12 FAQs, 21
Testimonials and four published Properties. Hashes for the DLF Crest, Sunder Nagar
and Noida Property base and version rows remained unchanged across the import.

After publication, AIR's shared facts, paired detail copy, localized listing copy,
hotel listing row and frontend booking configuration were physically deleted. The
ownership manifest now contains DLF Crest, Sunder Nagar, Noida and AIR only, leaving
37 snapshot-owned Properties. AIR's text, media relationships, listing sort order
zero and SynXis configuration now come from Payload. English and Japanese root and
Gurugram Hotel listings keep AIR first; search contains AIR; the curated homepages
remain unchanged; and both sitemap locales contain the canonical AIR route.

The post-cutover lifecycle used a fresh generated cache while AIR was unpublished.
Both detail locales returned 404. English and Japanese Hotel roots, Gurugram
listing, search, homepage and sitemap stayed 200 and contained no AIR identity; no
deleted snapshot content returned. Republish restored the single Property while all
48 dependencies remained unchanged. Browser QA against the exact Preview database
and Blob store found zero broken images, correct desktop and 390 px layouts, no
horizontal overflow, a working Japanese lightbox and Escape close, and the audited
related-card order. A restored database paired with a local filesystem cannot serve
reused hosted Media by itself; the exact Preview Blob adapter was therefore used for
the final media check.

The final 101-test suite, lint, strict typecheck, locale audit (150 messages and
9,912 paired content values), 140-route audit and clean production build all passed
against Preview. The build generated all 286 static pages and included both AIR
detail locales from Payload.

The final post-publication public-schema copy,
`preview-post-air-publication-20260824.dump`, was captured outside the repository at
471,641 bytes with mode `0600` and SHA-256
`f2c44a46a4c1da8617ad40fdb9b10ad69e4c72d9bccefcc23c7329e87bf035b4`.
PostgreSQL 17 listed 888 archive entries. A clean isolated restore reproduced seven
migrations, 142 Media, three Cities, 48 Amenities, 12 FAQs, 21 Testimonials and four
published Properties, including AIR. These database copies still do not independently
restore Blob objects, so hosted Media replacement and deletion remain disabled. The
three disposable AIR rehearsal databases were deleted after verification.

Known Production approval items remain: AQI Index has no value; Green Building and
sustainability claims are unsupported; Deluxe is structured as 255 square feet but
body copy says 253; all structured rooms say one adult and list both single and
double beds while the body says queen or king; airport distance differs between body
and nearby copy; air purifiers, blackout curtains, smart TVs, soundproofing,
balconies, views, Alexa, touch panels, dining, rooftop, banquet and meeting claims
need confirmation; two nearby distances are missing; and all 12 testimonial quotes
and attributions require public-use approval. Durable rights and credits are also
required for the current Ahuja and digitactix media candidates.

## AR Suites KLJ Square local preflight — 2026-08-24

During this initial local preflight, no Preview write was attempted. The Preview
database credential had appeared in terminal process output during the prior backup
check, so the hosted operation was gated on rotating that password and refreshing
the reviewed Preview environment. The later Preview section records how that gate
was cleared before import.

A read-only configuration audit rechecked the boundary before rotation. Supabase
project `qxxilaxnebqulmqqlrpd` is still named `ahuja-residences-staging`; the
separate Production project was opened only long enough to detect the mismatch and
was not changed. The branch-scoped Vercel Preview environment retains a sensitive
`DATABASE_URL` override, while `POSTGRES_URL`, `POSTGRES_PRISMA_URL`,
`POSTGRES_URL_NON_POOLING`, `POSTGRES_HOST` and `POSTGRES_PASSWORD` all identify the
staging project and share one current database-password generation. Their values
were inspected only through a mode-`0600` temporary file, which was deleted after
the sanitized identity check. The required rotation therefore covered the staging
password plus both Preview `DATABASE_URL` scopes and the four password-bearing
`POSTGRES_*` bindings before any import or deployment. Production bindings remained
out of scope.

The dated frontend capture was stale at the media boundary. It treated four March
gallery photographs as the complete hero set and had no gallery. A fresh read-only
desktop and 390 px production audit found 14 ordered manual Revolution Slider
slides, a separate four-image gallery source, and three room types with three
lightbox images each. The 27 Property photographs were downloaded and visually
reviewed. The source now preserves the exact 14-slide order, keeps the four gallery
images separate, and uses scene-specific English and Japanese alt text for the hero,
gallery and room photographs. The production related-card order is AR Suites Sohna
Road, HAYs AIR and Ahuja Residences GCR. Production has no horizontal overflow at
390 px; its room lightboxes use two columns on mobile and three from 640 px. The
local shared gallery retains the reviewed accessible native-dialog behavior instead
of carrying forward the WordPress slider plugins.

Six Japanese labels for shared Amenities were normalized to the already-published
canonical copy: power backup, daily housekeeping, trained staff, doctor on call,
electronic safes and the in-room tea/coffee maker. This makes reuse mutation-free.
The corrected one-slug plan contains one Property, the existing Gurugram City, 28
Amenities, five FAQs, four Testimonials and 49 unique Media. Its role graph covers
14 heroes, four gallery images, nine room images, 28 Amenity icons, and listing and
SEO images.

The verified post-AIR database copy was restored into a disposable PostgreSQL 17
database before any hosted operation. The first local apply reused 20 Media, 26
Amenities and the Gurugram City; it created 29 Media, the Lawn Facing and 24/7
Operational CCTV Amenities, five FAQs, four Testimonials and one KLJ draft. It made
no updates. The rehearsal totals became 171 Media, three Cities, 50 Amenities, 17
FAQs, 25 Testimonials and five Properties, with only KLJ still draft. An immediate
second run reported all 49 Media, 28 Amenities, the City, five FAQs, four
Testimonials and the Property unchanged.

Local publication traversed 38 dependencies, published KLJ plus its 11 new
versioned records and reused 27 published dependencies. The verified names were
`AR Suites KLJ SQUARE – Gurugram` and `AR Suites KLJ Square – グルグラム`. A full
unpublish and republish rehearsal then changed only KLJ; all dependencies remained
published.

The full code cutover was then rehearsed against a second disposable restore. KLJ
was added to the ownership manifest and physically removed from the generated
facts, paired detail source, Hotel listing source, paired listing copy and frontend
SynXis configuration. Both detail locales returned 200 from Payload; the English
and Japanese Hotel roots and Gurugram listings kept AIR, KLJ and Parklane in that
order; search included KLJ; the curated homepages remained unchanged; and the
sitemap contained both canonical KLJ routes. With KLJ unpublished and a fresh
generated cache, both detail locales returned 404 and every listing, search,
homepage and sitemap consumer omitted KLJ instead of restoring the deleted
snapshot. Republish restored the single Property while all 38 dependencies remained
unchanged.

Local browser QA covered desktop and 390 px Japanese mobile layouts, all 14 manual
hero slides, the separate four-image gallery, two-column mobile room grids, native
dialog lightbox open and Escape close, exact related-card order, metadata and JSON-LD,
zero horizontal overflow, and an automated WCAG 2 A/AA scan with zero violations.
The complete 102-test suite, lint, strict typecheck, locale audit (150 messages and
9,769 paired content values), 140-route audit and canonical Turbopack production
build passed; the build generated all 286 static pages. A local restore cannot serve
the 20 reused Blob objects from its filesystem, so only the 29 newly downloaded KLJ
objects rendered locally. Those expected missing shared icons are recovery-boundary
evidence, not hosted delivery evidence.

At this stage, the evidence covered local recovery, cutover and idempotency only. It
did not replace the fresh Preview backup, all-49 Blob delivery verification, hosted
lifecycle, deployed cutover or final Preview QA recorded below.

Known Production approval items remain: the public page markets the Sector 83
property as a Manesar hotel; Japanese Production says 300 square feet for Studio and
Premium Studio while English says 380, and both pair that value with 35 square
metres; every structured room says one adult and lists both single and double beds;
Kartomania has `Go Karting` where a distance is expected; the minibar, satellite TV,
rain shower, restaurant, café, Japanese restaurant and bar, fitness, banquet,
meeting, balcony, kitchenette, security, medical, travel-desk and Oasis 100-person
claims need confirmation; all nine surrounding distances and all four testimonial
quotes and attributions need approval. Durable rights and credits are required for
all current public media candidates, particularly the ten digitactix-hosted hero
assets, before Production use.

## AR Suites KLJ Square Preview migration and cutover — 2026-08-24

The staging database password was rotated before the hosted import. Both the
branch-scoped and general Preview `DATABASE_URL` bindings plus `POSTGRES_URL`,
`POSTGRES_PRISMA_URL`, `POSTGRES_URL_NON_POOLING` and `POSTGRES_PASSWORD` were
updated without changing Production. The exact staging connection then reported
all seven checked-in migrations as run. No credential value was committed.

Before the first KLJ write, a mode-`0600` custom-format database archive was created
at
`/Users/akshay/Desktop/akshay-os-code/projects/.ahuja-private-backups/preview-pre-klj-content-20260824.dump`.
Its SHA-256 is
`2521c2d1e574a9a1c289758ed41f056511cf73b58e60729bd76ffade2f239c0a`,
and its 471,641-byte catalog restored into an isolated PostgreSQL 17 database. The
restore reproduced seven migrations, 142 Media, three Cities, 48 Amenities, 12
FAQs, 21 Testimonials and four published Properties, with no KLJ record. The
disposable database was deleted.

The first hosted apply attempt stopped during the all-media download preflight after
16 of 49 sources because a source connection closed. The importer made zero writes;
the database remained at 142 Media, four Properties and no KLJ record. The retry
completed from the exact reviewed one-slug source: 29 Media, two Amenities, five
FAQs, four Testimonials and one draft Property were created; 20 Media, 26
Amenities and the Gurugram City were reused without mutation. It verified all 49
stored Media deliveries, both Property locales and zero anonymous published KLJ
records. The immediate second run reported all 49 Media, 28 Amenities, one City,
five FAQs, four Testimonials and the Property unchanged.

The guarded publication traversed 38 dependencies, published KLJ plus its 11 new
versioned records and retained 27 already-published dependencies. Staging totals
became 171 Media, three Cities, 50 Amenities, 17 FAQs, 25 Testimonials and five
published Properties. The latest KLJ version has 14 ordered heroes, four gallery
images, three rooms with three images each, 28 ordered Amenities, five FAQs, four
Testimonials, three related Properties, two locales and 49 distinct linked Media.
The prior four Property import hashes remained unchanged.

The first protected Preview deployment,
`dpl_FVyDCPpkca2764eUMPpgsFLPey2a`, passed its 102 tests, paired locale and route
audits, strict TypeScript check and production build. Hosted English and Japanese
detail pages used Payload text and all 49 delivered Media; the exact root, Gurugram,
search, homepage and related-card ordering matched the reviewed source. Both pages
had one H1 and JSON-LD block, correct canonical metadata, no broken images or
horizontal overflow, and the manual hero, separate gallery and lightbox controls
worked. Local 390 px QA against the same staging data had already proved the
two-column room grid, lightbox Escape behavior and zero automated WCAG 2 A/AA
violations.

Hosted unpublish correctly made both detail locales return 404 and removed KLJ from
the English and Japanese root listings, Gurugram listings and search without
restoring snapshot content. It exposed one cache defect: the special metadata
`/sitemap.xml` route stayed cached even though the Property hook called
`revalidatePath`. The smallest reliable fix makes the publication-aware sitemap a
request-time metadata route and removes the ineffective sitemap invalidation entry.
The focused regression test now asserts this route boundary.

The fixed protected Preview deployment,
`dpl_AfqWDpkFz6V879tQ25NoAWvoTE9M`, passed 103 tests, locale audit (150 messages and
9,769 paired content values), the 140-route audit, strict TypeScript and a complete
production build; its route table identifies `/sitemap.xml` as dynamic. A second
hosted lifecycle rehearsal proved both detail locales at 404 while unpublished,
zero KLJ property entries across all six EN/JA root, Gurugram and search consumers,
and no KLJ Property `<loc>` in a fresh sitemap. Republish restored both 200 detail
routes, every consumer and both canonical sitemap entries. The sitemap response
reported `age: 0`, `cache-control: public, max-age=0, must-revalidate` and
`x-vercel-cache: MISS`. Runtime logs recorded both EN/JA refresh sets and no errors.
Final hosted EN/JA checks found 51 images, zero broken images, zero missing `alt`
attributes, one H1, one JSON-LD block, correct locale/canonical metadata, zero
duplicate IDs, zero visibly unnamed links or buttons and no horizontal overflow.

The random lifecycle account remains the only staging administrator. Payload
correctly refused to delete the final administrator, so the protected account is
retained for the remaining migrations instead of leaving staging inaccessible. An
approved owner account must replace it before routine editor use; only then may the
migration account be deleted.

A post-KLJ archive could not be recorded during the initial KLJ recovery check
because version-matched PostgreSQL clients could not complete a pooler session; the
hung read-only attempts were stopped and their zero-byte placeholders were deleted.
That gate was later cleared before SAGE: the private custom-format
`preview-post-klj-publication-20260824.dump` is 750,766 bytes, mode `0600`, and has
SHA-256
`eeef4816295d4f4a0e84be4426a1019135a344603f7d0ed7492a26669b353713`.
PostgreSQL 17 listed 1,339 archive entries, and an isolated restore reproduced seven
migrations, 171 Media, three Cities, 50 Amenities, 17 FAQs, 25 Testimonials, five
published Properties and one User. The disposable cluster was deleted. The exact
corrected KLJ import source is also retained privately at
`/Users/akshay/Desktop/akshay-os-code/projects/.ahuja-private-backups/klj-import-source-20260824.tgz`.
The mode-`0600`, 953,326-byte archive contains 435 entries and has SHA-256
`990c9b5746b3e1c0c4fb79f0c44dd650a3f4bfaf0d285214498928e505369f45`.
A diagnostic process listing also exposed the current staging-only
database password. The operator accepted retaining that credential through the
remaining migration; rotate it once after the Property migration is complete and
before routine editor or Production work. These database archives still cannot
independently restore Vercel Blob objects, so hosted Media replacement and deletion
remain disabled.

The final local verification reran all 103 tests, lint, strict typecheck, the paired
locale audit and the route audit successfully under Node 24. A local production build
compiled and typechecked, but static generation of the ten CMS-owned locale routes
timed out on the same unavailable local-to-Supabase pooler session. It was stopped
instead of spending two more retries. The exact protected Vercel build above remains
the complete 285-page production-build proof for this tree.

## Ahuja Residency SAGE Preview migration and cutover — 2026-08-24

The owner directed that the current staging database password remain unchanged for
the rest of the Property migration and be rotated once at the end. The six Preview
database bindings updated for KLJ remain in use; no Production binding was changed,
and no credential value is committed. The verified post-KLJ archive above was the
fresh recovery point before SAGE.

The dated production evidence was rechecked before import. SAGE has eight ordered
manual hero images, a separate 13-image gallery, and three room types with three
images each. The frontend source now keeps those roles separate and supplies
scene-specific English and Japanese alternatives. Its exact related-card order is
AR Suites Sohna Road, HAYs AIR and Ahuja Residences GCR. The intentionally iconless
Wake-Up Service row is preserved as text instead of receiving an invented image;
the minimal schema and mapper change permits that current editorial case while
keeping icons optional for editors.

The corrected one-slug plan contains one Property, the existing Delhi City, 33
Amenities, 57 distinct Media, no FAQs and no Testimonials. The first guarded apply
stopped before writes on a Japanese `Green Building` label that differed from the
already-published canonical Amenity. SAGE was normalized to the retained canonical
`環境配慮型建築` value. The successful apply then created 32 Media, two Amenities and
one draft Property, while reusing 25 Media, 31 published Amenities and the Delhi City
without mutation. All 57 Blob originals delivered image content. An immediate
second run reported all 57 Media, 33 Amenities, the City and the Property unchanged,
with zero creates or updates.

The draft graph had both locales, eight heroes, 13 gallery images, 25 Hotel
Amenities, eight Room Amenities, three rooms with three images each, three related
Properties and 57 distinct linked Media. Publication traversed 34 dependencies,
published only the two new Amenities plus SAGE, and left the 32 shared published
dependencies unchanged. Staging totals became 203 Media, three Cities, 52
Amenities, 17 FAQs, 25 Testimonials and six published Properties.

After publication, SAGE was added to the ownership manifest and its generated facts,
paired detail source, Hotel listing row, paired listing copy and frontend BookMyStay
configuration were physically deleted. The BookMyStay contract remains Property ID
`41418`, now read from Payload. English and Japanese detail pages, Hotel roots,
Delhi listings, search and homepage use the published CMS record. The global Hotel
order keeps SAGE between Cyber City 1 and GCR, the Delhi archive keeps Sunder Nagar
before SAGE, and both sitemap locales retain the canonical route.

Protected deployment `dpl_HqesMZU4yF7ZTEV4jkXfPGzG2M6j` passed 106 tests, strict
TypeScript, the paired locale and 140-route audits, and its production build generated
285 pages with a dynamic sitemap. Hosted English and Japanese detail QA found 54
images with no failed requests, no missing `alt` attributes, one H1, one JSON-LD
block, correct language and canonical metadata, no horizontal overflow, and no
unlabelled image control. The eight-slide manual hero, separate gallery dialog,
Escape close, three three-image room grids and exact related-card order worked.
Local desktop and 390 px Japanese checks against the same Preview data covered the
narrow layout; local Next image optimization cannot fetch the Blob store through
this machine's NAT64 private-address guard, so direct delivered Blob URLs were used
only for that local visual check. No application bypass was added.

The hosted no-fallback lifecycle used a short-lived random administrator and the
real Payload REST update path so the deployed hooks—not a CLI substitute—performed
cache invalidation. One initial harness assertion expected the update document at
the wrong JSON level; the authenticated mutation had already made SAGE draft. The
corrected run immediately recovered it to published, then completed a fresh
unpublish and republish. While unpublished, both detail locales returned 404 and all
nine English/Japanese root, Delhi, search, homepage and sitemap consumers omitted
the SAGE slug. The first republish check restored both 200 details and all nine
consumers. Runtime logs recorded the full English and Japanese detail, archive,
city, search and homepage revalidation set with no error. The temporary account was
deleted; final database evidence is one User, six published Properties, SAGE
published, and seven SAGE versions.

Production approval remains separate. Define and substantiate the blank AQI value
and Green Building claim; verify the three one-adult room sizes and their
single-and-double-bed labels, all 33 Amenity rows, nine detail statements and 12
nearby distances; and complete a non-booking BookMyStay `41418` live-read check.
Durable rights and credits are still required for the current Ahuja and digitactix
media candidates. The database archive still cannot independently restore Vercel
Blob objects, so hosted Media replacement and deletion remain disabled.

## Ahuja Residences GCR Preview migration and cutover — 2026-08-24

The owner directed that the current staging database password remain unchanged
through the remaining Property migration and be rotated once at the end. No
credential value is committed, and Production was not changed.

Before the first GCR write, the private custom-format archive
`preview-post-sage-publication-20260824.dump` was created under
`/Users/akshay/Desktop/akshay-os-code/projects/.ahuja-private-backups/`. The
521,335-byte mode-`0600` archive has SHA-256
`68446e2b5162026178ed234f8bf528ec5cd4e2d0ec636583e46fd51abf907a43` and 888
catalog entries. An isolated PostgreSQL 17 restore reproduced seven migrations,
203 Media, three Cities, 52 Amenities, 17 FAQs, 25 Testimonials, six published
Properties and one User. The disposable database was deleted.

The live desktop page and dated media evidence were rechecked before import. The
current GCR boundary is six ordered manual hero images plus a separate 13-image
gallery; the reconstructed source had incorrectly treated those 13 gallery files as
the hero. All 19 files were downloaded to private temporary storage and visually
inspected. The corrected bilingual source uses the exact live role and order with
scene-specific alternatives. GCR has 17 Hotel Amenities, no Rooms, FAQs,
Testimonials or related cards, one Galleria Market distance, sort order 13 and the
BookMyStay Property ID `41419`. Current-public facts and media remain Preview
migration candidates, not Production rights or factual approval.

Five Japanese shared-Amenity labels were normalized to the already-published
canonical records without changing those dependencies. The first apply then stopped
with zero writes because the 13 gallery files already used by SAGE had
property-specific SAGE alt metadata. Those shared files were byte-compared against
their existing Preview Blob objects and all matched. Only their bilingual alt
metadata and provenance hashes were normalized to property-neutral scene
descriptions; zero files were replaced and zero records were deleted. Exact evidence
afterward is 13 Media, 26 locale rows and zero SAGE- or GCR-named alt rows.

The corrected one-slug plan contained one Property, the existing Gurugram City, 17
Amenities and 36 distinct Media. The guarded apply created ten Media, three
Amenities and one draft Property while reusing 26 Media, 14 published Amenities and
the City without mutation. It verified all 36 Blob deliveries, both locales and zero
anonymous published GCR records. The immediate second run reported all 36 Media, 17
Amenities, the City and the Property unchanged. Publication traversed 18
dependencies, published only the three new Amenities plus GCR, and retained 15
already-published records.

Staging then contained 213 Media, three Cities, 55 Amenities, 17 FAQs, 25
Testimonials, seven published Properties and one User. GCR is published at sort
order 13 with six hero and 13 gallery relationships, both base and latest-version
locale rows, BookMyStay `41419`, and no frontend fallback record. It was added to the
ownership manifest and physically removed from the generated facts, paired detail
source, Hotel listing row, paired listing copy and frontend booking configuration.
The remaining snapshot contains 34 Properties, including ten Hotels, while the
combined snapshot and CMS identities remain exactly 41 and disjoint.

Local browser QA against the exact Preview database proved both detail locales,
metadata, six-slide order, 13-image gallery order, desktop two-up gallery, dialog
lightbox, 17 ordered Amenities, booking form, root and Gurugram order, search,
homepage Blob listing image and both sitemap entries. The page reads Payload data;
the deleted snapshot and booking configuration contain no GCR identity. Local Next
image optimization cannot fetch the public Blob store through this machine's NAT64
private-address guard, so hosted delivery is the visual image authority and no
application bypass was added.

Protected deployment `dpl_D9mZsLfj2SHC16VmnTynQokhA46z` completed all 107 tests,
strict TypeScript, the paired locale audit (150 messages and 9,596 content values),
the 140-route audit and its complete production build with 285 generated pages and
a dynamic sitemap. After the operator opened the protected hostname once, hosted
English and Japanese detail QA found one H1, one JSON-LD block, correct language,
canonical and alternate metadata, 27 images with no failed request or missing `alt`,
20 delivered Preview Blob images, no duplicate IDs, no horizontal overflow and no
unlabelled visible control. The six-slide manual hero, separate 13-image gallery,
dialog lightbox and exact bilingual content worked at the in-app browser's 589 px
narrow viewport. English and Japanese Hotel roots, Gurugram archives, search and
homepage carousels all rendered the GCR card in the retained order; the request-time
sitemap retained both locale URLs.

The hosted no-fallback rehearsal used a short-lived random administrator and the
real Payload REST update path. A first attempt used Payload's draft-read query and
therefore created a draft version without changing the published base record; it
was rejected as an invalid unpublish proof, restored exactly and cleaned up. A
second run genuinely unpublished the base record. During that hold, both detail
locales returned 404 and browser checks proved that the English and Japanese Hotel
roots, Gurugram archives, search and homepage omitted GCR; a protected request also
proved the dynamic sitemap omitted it. The visual hold exceeded the harness's
three-minute signal window by a few seconds, so its `finally` recovery republished
GCR and deleted the temporary account. Both detail locales, all eight HTML consumers,
both homepage carousel cards and the sitemap were then observed restored.

Runtime-error review found an additional boundary that the aggregate-page checks did
not cover: while GCR was unpublished, already-migrated detail pages whose related-card
lists referenced GCR threw instead of omitting only that unavailable card. The local
fix keeps missing snapshot relationships as hard errors, omits only a missing
CMS-owned related card without fallback, and adds every CMS-owned detail route to
the bounded publication revalidation set.

Follow-up protected deployment `dpl_hjfMzQEiVQR4ddi1ZgoE3dH6KTZN` passed all 108
tests, strict TypeScript, the paired locale and route audits, and a complete 285-page
production build. Its final REST lifecycle checked 17 consumers in each state. While
GCR was unpublished, both detail locales were revalidated 404s; both Hotel roots,
both Gurugram archives, both search pages, both homepages and the dynamic sitemap
returned 200 without GCR. AIR, KLJ, Noida and SAGE detail pages in both locales also
remained revalidated 200s and omitted only the unavailable GCR related card. Republish
restored both 200 detail pages and all 17 consumers with GCR present. The exact final
record is published with its original listing title and 12 versions, the temporary
administrator was deleted in cleanup, and Vercel reported no runtime-error group in
the final ten-minute window. Local lint, strict TypeScript, the paired locale audit,
the route audit and all 108 tests passed again under Node 24.

After GCR publication, the private custom-format archive
`preview-post-gcr-publication-20260824.dump` was created from the exact Preview
application schema. The mode-`0600`, 529,421-byte archive has SHA-256
`5d6c962a37f9ed80136e8c0b37e3b1ea319f212d9f07ce545ccc6e5cbc57cebe` and 903
catalog entries. An isolated PostgreSQL 17 restore reproduced seven migrations,
213 Media, three Cities, 55 Amenities, 17 FAQs, 25 Testimonials, seven published
Properties and one User. The restored GCR record is published at sort order 13 with
BookMyStay `41419` and three versions. The disposable restore cluster was stopped
and deleted. As with the earlier database archives, this recovery point does not
independently restore Vercel Blob objects, so hosted Media replacement and deletion
remain disabled.

## HAYs AIR by Ahuja Residences Preview migration and cutover — 2026-08-24

The owner authorized batching the HAYs media download and upload against Preview.
Production was not changed, the current staging password was retained as directed,
and no credential value is committed. The live desktop page and dated media evidence
were rechecked before import. HAYs has nine unique ordered manual hero images (the
tenth live slide repeats the ninth), a separate ordered 13-image gallery, 15 retained
Amenities, three related Properties in the order AR Suites Sohna Road, Ahuja
Residences GCR and The Crest Velachery, and BookMyStay Property ID `41420`. The
duplicate `24 hrs power backup` row and its duplicate icon were removed. Production's
global stylesheet hides the gallery even though its slideshow exists in the document;
the rebuilt page intentionally renders that recoverable guest content.

All 22 HAYs-specific hero and gallery candidates were downloaded together to private
temporary storage and inspected before upload. The exact one-slug plan contained one
Property, the existing Gurugram City, 15 Amenities and 39 distinct Media: nine hero,
13 gallery, 15 Amenity icons, one listing image and one SEO image. A first full
hosted-media preflight reported all 13 shared gallery metadata conflicts together
instead of stopping at the first one. Those files were already byte-identical to
published bilingual Media used by earlier Properties, so HAYs retained the existing
property-neutral English and Japanese scene descriptions without changing or
replacing any shared Media. The importer now aggregates every hosted Media conflict
in that read-only phase so later one-Property runs can resolve a complete batch before
the first write.

The guarded apply created 13 Media, two Amenities and one draft Property while
reusing 26 Media, 13 published Amenities and the Gurugram City without mutation. It
verified all 39 stored Blob deliveries, both locales and zero anonymous published
HAYs records. The immediate second run reported all 39 Media, 15 Amenities, the City
and the Property unchanged, with zero creates or updates. Publication traversed 16
dependencies, published only the two new Amenities plus HAYs, and retained the 14
already-published records.

Before the first HAYs write, the private mode-`0600` public-schema archive
`preview-pre-hays-content-20260824.dump` was created outside the repository. Its
782,426 bytes have SHA-256
`93a8bab85d5c7e0ceae0fe0137c5a8d3a40557e1c0c013577c4e40b1dd191f49`; an isolated
PostgreSQL 17 restore reproduced seven migrations, 213 Media and seven published
Properties with no HAYs record. Before publication, the separate 788,741-byte archive
`preview-pre-hays-publication-20260824.dump` was captured with SHA-256
`10cf656fedfca9ca5e9e87365b162bf4a4dfbf8694fc524b57755fd90e7ad5c3`; its isolated
restore reproduced the 226-Media, eight-Property state with HAYs still draft. The
disposable restore databases were deleted.

After publication, HAYs was added to the ownership manifest and its generated facts,
paired detail source, Hotel listing row, paired listing copy and frontend BookMyStay
configuration were physically deleted. The record is published at sort order 14 with
nine hero, 13 gallery, 15 Amenity and three related-Property relationships. The
remaining snapshot contains 33 Properties; the CMS owns eight; the combined 41
identities remain exact and disjoint. Ordering remains intentionally distinct: the
Hotel root, Gurugram archive and search retain GCR before HAYs before AR Suites Sohna
Road, while the curated homepage retains HAYs before GCR. No snapshot or booking
fallback exists for HAYs.

All 109 unit tests, lint, strict TypeScript, the paired locale audit (150 messages and
9,547 content values), and the 140-route audit passed under Node 24. A local build
through Supabase session mode hit its 15-session cap; the same tree completed the
production build through the configured transaction pool with 285 generated pages.
Protected deployment `dpl_8QRXwfyfBeUVYEVBxj8fVKnXd88z` then passed the same 109
tests, audits, strict TypeScript and 285-page build. Production was not promoted.

Local and protected Preview checks covered English and Japanese detail pages, Hotel
roots, Gurugram archives, search, homepage, sitemap, all 39 delivered Blob Media,
booking ID `41420`, hero and gallery order, and related-card order. The final in-app
browser pass at 1,440 px English and 390 px Japanese found one H1, one JSON-LD block,
28 rendered images with zero failures or missing `alt` attributes, no duplicate IDs
or horizontal overflow, correct language and canonical metadata, and working hero
advance plus open/close gallery-dialog controls. The Japanese booking provider fields
remain in English to match the documented current provider boundary; the page warns
that booking continues in English.

The hosted no-fallback lifecycle used a short-lived random administrator and the real
Payload REST update path so the deployed hooks performed cache invalidation. One
initial harness assertion expected the update status at the wrong JSON level after
the API had already made HAYs draft. An immediate database check caught the state;
HAYs was republished through the same authenticated API and the temporary account was
deleted before the corrected run. The final rehearsal checked 21 public surfaces in
each state. While unpublished, both detail locales returned 404 and the English and
Japanese Hotel roots, Gurugram archives, search, homepages, dynamic sitemap, and five
already-migrated related-property pages remained 200 while omitting HAYs. Republish
restored both detail pages and all 19 consumers on the first check. HAYs finished
published with seven versions, staging retained exactly one User, and the final
30-minute deployment log window contained no error entries.

The private post-publication archive
`preview-post-hays-publication-20260824.dump` is 603,204 bytes, mode `0600`, has
SHA-256 `5e37e4d2e7beae33c0c35085eb57dcaecdec5526a536acbf8ae686b4cbe41926`, and contains
1,060 catalog entries. A clean isolated PostgreSQL 17 application-schema restore,
excluding only Supabase-specific ownership and ACL replay, reproduced seven
migrations, 226 Media, three Cities, 57 Amenities, 17 FAQs, 25 Testimonials, eight
Properties, one User, published HAYs, nine hero relationships and 13 gallery
relationships. The disposable cluster was stopped and deleted.

Production approval remains separate. Durable rights and credits are required for
the current media candidates. Verify the 38-room breakdown, wellness and
sustainability wording, 100-person banquet capacity, meeting-room, gym, sauna,
indoor-pool, outdoor-splash-pool, terrace-dining and all 15 Amenity claims, then make
a non-booking live-read check of BookMyStay `41420`. Database archives still cannot
independently restore Vercel Blob objects, so hosted Media replacement and deletion
remain disabled until that recovery boundary is proven.

## Fontana Bay Preview import and cutover — 2026-08-24

The current English and Japanese Production pages were inspected at desktop and
390-pixel mobile widths before import. The live Revolution Slider contains ten
ordered hero images and the separate property gallery contains four ordered images;
the old reconstruction source incorrectly treated those four gallery images as the
only heroes. The corrected source preserves all ten heroes and four gallery images,
two rooms with three images each, and the Production related-card order AR Suites
Sohna Road, HAYs AIR and Ahuja Residences GCR. BookMyStay Property ID `41411`
matches the repository and WordPress evidence. The duplicate `24 hrs power backup`
row and matching duplicate icon were removed, and shared Japanese Amenity labels
were normalized to the already-published canonical records.

The ten hero, four gallery and six room originals were downloaded together to
private temporary storage and inspected before upload. Scene-specific English and
Japanese alternatives replaced the old numeric and filename-like text. The exact
one-slug plan contained one Property, the new Pune City, 26 Amenities, five FAQs,
four Testimonials and 41 distinct Media: ten hero, four gallery, six room, 26
Amenity-icon roles, one listing image, one SEO image and one homepage image with
URL-based reuse.

Before the first Fontana write, the private mode-`0600` public-schema archive
`preview-pre-fontana-content-20260824.dump` was created outside the repository. An
initial zero-byte attempt was detected before any write and replaced; the retained
542,994-byte archive has SHA-256
`05c5dbe1bbae0dd6fb31ac01752cd931689ceb41319e5953fd6861dc37e79184` and 903 catalog
entries. A clean isolated PostgreSQL 17 restore reproduced seven migrations, 226
Media, three Cities, 57 Amenities, 17 FAQs, 25 Testimonials, eight Properties, one
User and no Fontana record. The disposable restore cluster was stopped and deleted.

The guarded apply created 22 Media, the Pune City, one Amenity, five FAQs, four
Testimonials and one draft Property while reusing 19 Media and 25 published
Amenities without mutation. All 41 Blob deliveries returned images, both Property
locales were present and anonymous published reads returned zero. The immediate
second run reported all 41 Media, 26 Amenities, the City, five FAQs, four
Testimonials and the Property unchanged, with zero creates or updates.

Before publication, the separate private mode-`0600` archive
`preview-pre-fontana-publication-20260824.dump` was captured at 560,672 bytes with
SHA-256 `cee03d91c2ef8fad4ade6ae4b6744333ebbf8f85d37ea2ce8398f8d74b561369` and 903
catalog entries. Its isolated PostgreSQL 17 restore reproduced 248 Media, four
Cities, 58 Amenities, 22 FAQs, 29 Testimonials, nine Properties, one User and
Fontana exactly in draft state. The disposable cluster was stopped and deleted.
Publication traversed 36 dependencies, promoted 11 new dependencies plus Fontana,
and left 25 already-published shared dependencies unchanged.

After publication, Fontana was added to the ownership manifest and its generated
facts, paired detail source, Hotel listing row, paired listing copy, frontend
BookMyStay configuration and homepage image override were physically deleted. The
remaining snapshot contains 32 Properties; the CMS owns nine; the combined 41
identities remain exact and disjoint. Fontana remains at Hotel sort order six,
between AR Suites City Centre and AR Suites Jewels, and its curated homepage image
now comes from the CMS relationship. No snapshot, booking or homepage-media fallback
exists for Fontana.

All 111 unit tests, lint, strict TypeScript, the paired locale audit (150 messages and
9,422 content values), the 140-route audit and a complete 285-page production build
passed under Node 24. Local English desktop and Japanese 390-pixel checks used the
exact Preview database and Blob store. Both locales had one H1, one JSON-LD block,
46 image elements with zero failures or missing `alt` attributes, no horizontal
overflow, correct language and canonical metadata, hero count ten, gallery count
four, the exact three-card related order, and working hero advance and gallery-dialog
open/close controls. Both detail routes, both Hotel roots, both Pune archives, both
search pages, both homepages and the dynamic sitemap returned 200 and contained
Fontana.

Protected deployment `dpl_6MwaRKekCsRmrSZLU5GPuw9RgKJi` passed the same 111 tests,
audits, strict TypeScript and 285-page build; Production was not promoted. Vercel's
authenticated Preview request path confirmed the deployed Fontana page and all
public consumers behind deployment protection. The hosted no-fallback lifecycle
used a short-lived random administrator and the real Payload REST update path so the
deployed hooks performed cache invalidation. While Fontana was unpublished, both
detail locales returned 404 and the English and Japanese Hotel roots, Pune archives,
search pages, homepages and dynamic sitemap remained 200 while omitting Fontana.
No published Property currently relates to Fontana, so there were no referring
detail consumers for this slice. Republish restored both detail pages and all nine
aggregate consumers on the first check. Fontana finished published with five
versions, staging retained exactly one User, and the final 30-minute deployment-log
window contained no error or fatal entries.

The private post-publication archive
`preview-post-fontana-publication-20260824.dump` is 567,157 bytes, mode `0600`, has
SHA-256 `712ef9656b5750708bfda24b591eac2a58c1cf54322036f3e5fe73546436b073`, and
contains 903 catalog entries. A clean isolated PostgreSQL 17 application-schema
restore reproduced seven migrations, 248 Media, four Cities, 58 Amenities, 22 FAQs,
29 Testimonials, nine Properties and one User. The restored Fontana record was
published at sort order six with BookMyStay `41411`. The live latest version retained
ten hero, four gallery, six room-image, 26 Amenity, five FAQ and four Testimonial
relationships. The disposable cluster was stopped and deleted.

Production approval remains separate. Durable rights and credits are required for
the current media candidates. Reconcile the body copy's 19 one-bedroom and five
two-bedroom suites with the structured Deluxe/Suite rooms; verify one-adult
occupancy, bed types, room sizes, kitchenette scope, restaurant and all 26 retained
Amenity claims; verify the duplicate Bund Garden distances and all other nearby
distances; approve the four testimonial quotes and attributions; and make a
non-booking live-read check of BookMyStay `41411`. Database archives still cannot
independently restore Vercel Blob objects, so hosted Media replacement and deletion
remain disabled until that recovery boundary is proven.

## AR Suites Jewels Royale Preview import and cutover — 2026-08-24

The current English and Japanese Production pages were inspected at desktop and
390-pixel mobile widths before import. The corrected source preserves the live order
of 11 Revolution Slider heroes, four gallery images and two rooms with three images
each. It also preserves the related-card order AR Suites Sohna Road, HAYs AIR and
Ahuja Residences GCR, and the SynXis contract Hotel `96787` / Chain `34682`. The
duplicate `24 hrs power backup` row and icon were removed, shared Japanese Amenity
labels were normalized to the published canonical records, and 21 current originals
were inspected before scene-specific English and Japanese alternatives replaced the
old numeric or filename-like text.

The exact one-slug plan contained one Property, the existing Pune City, 29 Amenities,
five FAQs, four Testimonials and 43 distinct Media. A dropped direct database session
after the first 18 Media writes was resumed safely through the transaction pool; the
idempotent importer reused those finalized records and completed the graph without
replacement or deletion. Across both attempts the import created 22 Media, one
Amenity, five FAQs, four Testimonials and one draft Property while reusing 21 Media,
28 published Amenities and Pune. All 43 Blob deliveries and both locales passed, the
anonymous published result was zero while draft, and the immediate rerun reported all
selected records unchanged with zero creates or updates.

Before the first write, the private mode-`0600` archive
`preview-pre-jewels-content-20260824.dump` was captured at 567,157 bytes with SHA-256
`c052fb9c5da033e7db143a8823479c18ced48e1122f144b09e4a9e6eb6bac8b8` and 903
catalog entries. Its isolated PostgreSQL 17 restore reproduced seven migrations, 248
Media, four Cities, 58 Amenities, 22 FAQs, 29 Testimonials, nine Properties, one User
and no Jewels record. The separate pre-publication archive
`preview-pre-jewels-publication-20260824.dump` is 582,527 bytes with SHA-256
`437490b656c778add0a46e780b90007be73ec04feb65070f525b58c03d9b862b`; its isolated
restore reproduced the complete imported graph with Jewels still draft. Both
disposable restore clusters were deleted.

Publication traversed 39 referenced dependencies, promoted the ten new dependencies
plus Jewels, and retained 29 already-published shared dependencies. The ownership
manifest now includes Jewels and its generated facts, paired detail source, Hotel
listing row, paired listing copy, frontend SynXis configuration and homepage override
are physically deleted. The remaining snapshot has 31 Properties; Payload owns ten;
the combined 41 identities remain exact and disjoint. Jewels remains at Hotel sort
order seven and its listing, detail, media, related cards and booking contract come
from Payload only.

The hosted lifecycle exposed two shared cache boundaries before commit. Concrete
localized `revalidatePath` calls marked the pre-rendered detail responses for
regeneration but did not replace the dynamic route variants reliably, so both
Property-detail route patterns are now invalidated as pages. Next's published-listing
data cache also persisted a previous deployment's result by design, so its key now
includes the Vercel deployment identity while the existing tag refreshes edits within
that deployment. Protected deployment `dpl_74AQNddEGGk5wmj5BpNJSc87FnKs` started
with Jewels unpublished: both details were 404, both Hotel roots omitted it and the
sitemap omitted it. The same authenticated Payload REST path then proved publish,
unpublish and republish. Each localized detail transition reported
`x-vercel-cache: REVALIDATED`; unpublished details were 404, all root/Pune/search/home
consumers remained 200 without a Jewels card, and republish restored details,
root/Pune/search cards and sitemap on the first check. No error or fatal runtime logs
were present.

All 114 unit tests, lint, strict TypeScript, the paired locale audit (150 messages and
9,296 content values), the 140-route audit and the complete 285-page build passed
under Node 24 locally and in the protected deployment. Local Preview-backed English
desktop plus English/Japanese 390-pixel checks found one H1 and one JSON-LD block,
49 images with zero failures or missing `alt` attributes, no horizontal overflow,
correct language/canonical metadata, all 11 heroes and four gallery images, the exact
related order, and working hero advance plus gallery-dialog open/close controls.

The authoritative final Preview state is seven migrations, 270 Media, four Cities,
59 Amenities, 27 FAQs, 33 Testimonials, ten Properties and one User. Jewels is
published at sort order seven with ten retained versions from import and lifecycle
proof, 11 hero, four gallery, six room-image, 29 Amenity, five FAQ, four Testimonial,
two room and three related-Property relationships. Three final post-publication dump
transports stalled locally; each incomplete archive was detected and removed, and no
canonical post archive is claimed. The two earlier
restore-tested checkpoints remain valid recovery points, but a fresh post-Jewels
archive and restore rehearsal is required before the next Preview content write.

Production approval remains separate. Confirm durable media rights and credits,
official four-star wording, Studio/Suite occupancy, bed types, sizes and kitchenette
claims, all 29 Amenities, the 6.7 km versus 8 km airport discrepancy and other nearby
distances, the five FAQ answers, and all four testimonial quotes and attributions.
Perform a non-booking live-read of SynXis `96787` / `34682`. Database archives still
cannot independently restore Vercel Blob objects, so hosted Media replacement and
deletion remain disabled until that recovery boundary is proven.

## Ahuja Residency PARKLANE Preview import and cutover — 2026-08-24

The current English and Japanese Production pages were inspected at desktop and
390-pixel mobile widths before import. The corrected source preserves ten ordered
Revolution Slider heroes, the separate four-image gallery, Deluxe and Suite rooms
with three images each, the related-card order AR Suites Sohna Road, HAYs AIR and
Ahuja Residences GCR, and BookMyStay Property `41405`. The four old numeric hero
records were moved to their actual gallery role, a separate Closest Airports group
was restored, filename-like media alternatives were replaced with paired scene text,
and six shared Japanese Amenity labels were normalized to the already-published
canonical records.

The one-slug plan contained one Property, the existing Gurugram City, 31 Amenities,
no FAQs, four Testimonials and 46 distinct Media: ten hero, four gallery, six room,
31 Amenity-icon, listing and SEO roles with URL-based reuse. The guarded apply
created 23 Media, two Amenities, four Testimonials and one draft Property while
reusing 23 Media, 29 published Amenities and the City without mutation. A later
source-redownload retry lost its upstream socket before writes; direct database and
Blob verification instead proved both locale rows, the exact relationship graph and
all 46 public image deliveries. Publication traversed 36 dependencies, promoted six
new dependencies plus Parklane, and retained 30 already-published dependencies.

Before Parklane, the private post-Jewels archive
`preview-post-jewels-publication-20260824.dump` was captured at 594,848 bytes with
mode `0600`, SHA-256
`5d8a50bc7562d48806315169d6ae605189ed142ab1649d6086d855729458ab59`
and 903 catalog entries. Its clean PostgreSQL 17 restore reproduced seven migrations,
270 Media, four Cities, 59 Amenities, 27 FAQs, 33 Testimonials, ten Properties and
one User, with Jewels published at sort order seven. This is the first full restore
rehearsal for the current batch.

Parklane was then added to the ownership manifest and its generated facts, paired
detail source, Hotel listing row, paired listing copy and frontend BookMyStay
configuration were physically deleted. The remaining snapshot has 30 Properties;
Payload owns 11; the combined 41 identities remain exact and disjoint. Parklane stays
at Hotel sort order two, remains intentionally excluded from ten-day search results
and the curated homepage, and now obtains all detail, listing, media, related-card
and booking data from Payload without a frontend fallback.

Local Preview-backed English desktop and Japanese mobile review found one H1 and one
JSON-LD block, no horizontal overflow, correct localized metadata, all ten heroes,
four gallery images, both rooms and six room images, 31 Amenities, four Testimonials
and the exact three-card related order. Hero advance, gallery navigation and dialog
open/close, testimonial advance, both detail locales, both Hotel roots, both Gurugram
archives, both search pages, both homepages, the ten-day exception and the sitemap
passed. All 115 unit tests, lint, strict TypeScript, the paired locale audit (150
messages and 9,179 content values), the 140-route audit and a complete 285-page
production build passed under Node 24 locally and in protected Preview deployment
`dpl_GYi694KN31SEeJvzFqz8GMqTRnWu`; Production was not promoted.

The hosted first-of-batch lifecycle used the persistent staging administrator and
Payload's real REST operations. A reversible English listing-title marker appeared
only on the English Hotel root, Gurugram archive and search, then the exact original
title was restored. The clean `unpublishAllLocales` action made both detail locales
404 and removed Parklane from both Hotel roots, Gurugram archives, searches and the
sitemap while every aggregate remained 200 and no snapshot content returned. The
general Gurugram venue page intentionally retained its editorial Parklane link to the
404 route; that separate cross-page content dependency is not a Property fallback.
Republish restored both details and all expected consumers on the first check.

The authoritative final Preview state is seven migrations, 293 Media, four Cities,
61 Amenities, 27 FAQs, 37 Testimonials, 11 Properties and one User. Parklane is
published at sort order two with BookMyStay `41405`, eight retained versions, paired
latest locale rows, ten hero, four gallery, six room-image, 31 Amenity and four
Testimonial relationships. The private post-publication archive
`preview-post-parklane-publication-20260824.dump` is 617,342 bytes, mode `0600`, has
SHA-256 `4f4d91d40f44966caa775b3aecfb3022e4a758c11e042aa93bdfda256094fd02`
and contains 903 PostgreSQL 17 catalog entries. Under the approved batch policy this
intervening checkpoint was verified without another redundant restore; the next full
restore is due by the end of the five-Property batch or immediately after a shared
contract change or suspicious result.

Production approval remains separate. Confirm durable media rights and credits and
the four testimonial attributions; reconcile Deluxe/Suite structured rooms with the
body's Deluxe/Studio wording and verify occupancy, bed types and sizes; verify
Strawn Park, balcony/view, linen, bathroom, solar-water, restaurant, banquet and
event claims; resolve the venue name `Pavillion` versus `Cafe Breeze`; and correct or
approve the malformed, duplicated and unverified nearby entries. Perform a
non-booking live-read of BookMyStay `41405`. Database archives still cannot restore
Vercel Blob objects independently, so hosted Media replacement and deletion remain
disabled until that recovery boundary is proven.

## Ahuja Residency CITY CENTRE Preview import and cutover — 2026-08-25

The current English and Japanese Production pages were inspected at desktop and
mobile widths before import. The stale four-image hero reconstruction was corrected
to the live ten-image Revolution Slider order, and the four March images were moved
to their separate gallery role. Fourteen originals were downloaded and inspected;
paired scene alternatives replaced generic media text. Five shared Japanese Amenity
labels were normalized to their already-published records, and the related-card order
AR Suites Sohna Road, HAYs AIR and Ahuja Residences GCR was restored. The source
retains BookMyStay Property `69869`, sort order three and no room or FAQ records.

The exact one-slug plan contained one Property, the existing Gurugram City, 34
Amenities, no FAQs, four Testimonials and 45 distinct Media: ten hero, four gallery,
31 unique Amenity-icon, listing and SEO roles with URL reuse. The guarded apply
created 27 Media, 15 Amenities, four Testimonials and one draft Property while
reusing 18 Media, 19 published Amenities and Gurugram without mutation. All 45 Blob
deliveries and both locale records passed, anonymous published reads returned zero
while draft, and the immediate rerun reported every selected record unchanged.
Publication traversed 39 dependencies, promoted 19 new dependencies plus City
Centre, and retained 20 already-published dependencies.

Before the first write, the private mode-`0600` archive
`preview-pre-city-centre-20260825.dump` was captured at 617,342 bytes with SHA-256
`afbe6249c993b870d309ee5f176a1c8ff483cadbbc8cb0a76f33217dc1092ecd`
and 903 PostgreSQL 17 catalog entries. The final private archive
`preview-post-city-centre-publication-20260825.dump` is 638,739 bytes, mode `0600`,
has SHA-256
`03b13e215cf41a9f800034196d165ddb31a38e71275f99afbcd5cbe3601d73d5`
and contains 903 catalog entries. Under the approved batch policy these intervening
archives were verified without another restore; the current batch's full restore
baseline remains the post-Jewels rehearsal, and another full rehearsal is due by the
end of five Properties or after any shared-contract change or suspicious result.

City Centre was added to the ownership manifest and its generated facts, paired
detail source, Hotel listing row, paired listing copy and frontend BookMyStay
configuration were physically deleted. The remaining snapshot has 29 Properties;
Payload owns 12; the combined 41 identities remain exact and disjoint. City Centre
stays fourth in Hotel order after AIR, KLJ and Parklane. It remains intentionally
absent from the rebuilt curated homepage. The existing bilingual Blog article about
the property retains its editorial link; during an unpublish that article remains
available while the property link correctly resolves to 404.

Local Preview-backed English desktop and Japanese 390-pixel review found one H1 and
one JSON-LD block, correct canonical and alternate metadata, no horizontal overflow,
no missing alternatives or delivered-image failures, all ten heroes, four gallery
images, Amenity groups 22/2/10, four Testimonials and the exact related order. Hero
and gallery navigation plus gallery-dialog open/close passed. Both details, Hotel
roots, Gurugram archives, normal and ten-day searches, homepages, sitemap and both
Blog article locales returned the expected results. The focused unpublish made both
details 404 and removed City Centre from listings, searches and sitemap without a
snapshot fallback; republish restored every expected consumer on the first check.
Ninety-seven focused tests, strict TypeScript and diff checks passed under Node 24.
The full suite, build and hosted deployment remain consolidated at the five-Property
batch boundary because this slice changed no shared runtime, schema or cache path.

The authoritative final Preview state is seven migrations, 320 Media, four Cities,
76 Amenities, 27 FAQs, 41 Testimonials, 12 Properties and one User. City Centre is
published at sort order three with BookMyStay `69869`, five retained versions, paired
latest locale rows, ten hero, four gallery, 34 Amenity, four Testimonial and three
related-Property relationships.

Production approval remains separate. Resolve the body copy's MG Road Metro Station
at 400 metres against the structured HUDA City Centre Metro entry at the same
distance; verify all 34 Amenity claims and 11 nearby distances; approve the neutral
English and Japanese descriptions and localized Japanese identity; confirm durable
rights and credits for the 14 property photos and 31 icon candidates; approve all
four testimonial quotes, attributions and Japanese translations; and perform a
non-booking live-read of BookMyStay `69869`. Property enquiry delivery remains
disabled and outside this content cutover. Database archives still cannot restore
Vercel Blob objects independently, so hosted Media replacement and deletion remain
disabled until that recovery boundary is proven.

## Ahuja Residency CYBERCITY-2 Preview import and cutover — 2026-08-25

The current English and Japanese Production pages were inspected before import.
The stale reconstruction's four March images were moved from the hero into their
actual gallery role, and the live seven-image Revolution Slider order was restored
from the current Ahuja-hosted originals. The one Deluxe Room retains its three
lightbox originals. All 14 Property photos were downloaded, checksummed and
visually inspected; paired scene alternatives replace blank, numeric and
filename-only source text. The current original `52690.jpg` now serves gallery,
listing and SEO roles instead of importing the stale resized derivative. The exact
related-card order is AR Suites Sohna Road, HAYs AIR and Ahuja Residences GCR.

The duplicated `24 hrs power backup` row and relationship were removed while the
single `24/7 Power Backup` record was retained. Six Japanese labels plus the Room
tea-and-coffee label were normalized to their already-published shared records.
The corrected one-slug plan contained one Property, the existing Gurugram City, 28
Amenities, five FAQs, four Testimonials and 36 distinct Media: seven hero, four
gallery, three Room and 22 unique Amenity-icon files, with listing and SEO reuse.
The guarded apply created 14 Media, five FAQs, four Testimonials and one draft
Property while reusing 22 Media, all 28 published Amenities and Gurugram without
mutation. All 36 Blob deliveries and paired locale records passed, anonymous
published reads returned zero while draft, and the immediate rerun reported every
selected record unchanged. Publication traversed 38 dependencies, promoted the
nine new dependencies plus Cybercity 2, and retained 29 published dependencies.

Before the first write, the private mode-`0600` archive
`preview-pre-cybercity-2-20260825.dump` was captured at 638,739 bytes with SHA-256
`6e36d08ecc2747bf0768754bdf8dc5a614388055d96b56a6c57f4e13ef75fde6`
and 903 PostgreSQL 17 catalog entries. The final private archive
`preview-post-cybercity-2-publication-20260825.dump` is 656,797 bytes, mode `0600`,
has SHA-256
`e8c6dfe597a6e7e0cb590f9880e2cf5218f5dd24ab223d425f938ab534415a70`
and contains 903 catalog entries. Under the approved batch policy these archives
were verified without another restore. The current batch's full restore baseline
remains the post-Jewels rehearsal; another full rehearsal remains due by the end of
five Properties or after any shared-contract change or suspicious result.

Cybercity 2 was added to the ownership manifest and its generated facts, paired
detail source, Hotel listing row, paired listing copy and frontend BookMyStay
configuration were physically deleted. The remaining snapshot has 28 Properties;
Payload owns 13; the combined 41 identities remain exact and disjoint. Explicit
sort order eight keeps Cybercity 2 after Jewels Royale and before DLF Phase 2. The
curated homepage continues to include the Property from the CMS listing. The
bilingual Gurugram venue content and Workation Blog article retain their independent
links; during unpublish those pages remain available while the Property link
correctly resolves to 404.

Local Preview-backed English desktop and Japanese 390-pixel review found one H1 and
one JSON-LD block, correct canonical metadata, no horizontal overflow, no browser
errors, no missing alternatives and no delivered-image failures. All seven hero,
four gallery and three Room images render in the audited order; hero and gallery
navigation plus the gallery dialog passed. The page retains Amenity groups 21/7,
five FAQs, four Testimonials, nearby groups 10/4/2, the exact related order and a
visible mobile booking action. Both details, Hotel roots, Gurugram listings, normal
and ten-day searches, homepages and sitemap returned the expected results. The
focused unpublish made both details 404 and removed Cybercity 2 from every aggregate
consumer without a snapshot fallback; republish restored every expected consumer on
the first check. The independent Gurugram and Blog pages remained 200 throughout.
Ninety-eight focused tests, strict TypeScript and diff checks passed under Node 24.
The full suite, build and hosted deployment remain consolidated at the five-Property
batch boundary because this slice changed no shared runtime, schema or cache path.

The authoritative final Preview state is seven migrations, 334 Media, four Cities,
76 Amenities, 32 FAQs, 45 Testimonials, 13 Properties and one User. Cybercity 2 is
published at sort order eight with BookMyStay `41413`, five retained versions,
paired latest locale rows, seven hero, four gallery, 28 Amenity, five FAQ, four
Testimonial, three Room-image and three related-Property relationships.

Production approval remains separate. Confirm durable rights and credits for the
14 Property photos and 22 icon candidates, especially the five hero files formerly
served by Digitactix; verify all 28 Amenity claims and 16 nearby labels/distances;
resolve one-adult occupancy against both Single and Double Bed; and substantiate the
premium-suite, city-view, family and long-stay FAQ claims against the one structured
Deluxe Room. Approve the first three testimonial quotes and translations and replace
or explicitly approve the fourth record whose quote contains only `Ujjesh Sinha`.
The localized Japanese identity and SEO copy remain an editorial approval item.
BookMyStay `41413` returned a successful non-booking read, while its exact Property
identity continues to rely on the captured WordPress mapping. Property enquiry
delivery remains disabled. Database archives still cannot restore Vercel Blob
objects independently, so hosted Media replacement and deletion remain disabled
until that recovery boundary is proven.

## Ahuja Residency DLF PHASE-2 Preview import and cutover — 2026-08-25

The current English and Japanese Production pages were inspected before import.
The stale reconstruction's four March images were moved from the hero into their
actual gallery role, and the live eleven-image Revolution Slider order was restored
from current Ahuja-hosted originals. Both Room records retain three inspected images
in their source order. The original `5905.jpg` now serves gallery, listing and SEO
roles instead of importing the stale resized rendition. Paired scene alternatives
replace blank, numeric and filename-only source text, and the exact related-card
order remains AR Suites Sohna Road, HAYs AIR and Ahuja Residences GCR.

Six Japanese shared-Amenity labels were normalized to their already-published
records. The corrected one-slug plan contained one Property, the existing Gurugram
City, 25 Amenities, five FAQs, six Testimonials and 40 distinct Media: eleven hero,
four gallery, six Room and 19 unique Amenity-icon files, with listing and SEO reuse.
The guarded apply created 21 Media, five FAQs, six Testimonials and one draft
Property while reusing 19 Media, all 25 published Amenities and Gurugram without
mutation. All 40 Blob deliveries and paired locale records passed, anonymous
published reads returned zero while draft, and the immediate rerun reported every
selected record unchanged. Publication traversed 37 dependencies, promoted the
eleven new dependencies plus DLF Phase 2, and retained 26 published dependencies.

Before the first write, the private mode-`0600` archive
`preview-pre-dlf-phase-2-20260825.dump` was captured at 656,797 bytes with SHA-256
`3feaeec9b3f5085243fded9ac5d696bb959f8a9a9919c484d2db041b967e9f2e`
and 903 PostgreSQL 17 catalog entries. The final private archive
`preview-post-dlf-phase-2-publication-20260825.dump` is 674,889 bytes, mode `0600`,
has SHA-256
`ae292b6abd464fe1d11f5c60ccc52ac8d1aa1d81260ff358187ab93e77a8423f`
and contains 903 catalog entries. Under the approved batch policy these archives
were verified without another restore. The current batch's full restore baseline
remains the post-Jewels rehearsal; another full rehearsal is due after the next
Property, the fifth in this batch, or immediately after a suspicious result or
shared-contract change.

DLF Phase 2 was added to the ownership manifest and its generated facts, paired
detail source, Hotel listing row, paired listing copy and frontend BookMyStay
configuration were physically deleted. The remaining snapshot has 27 Properties;
Payload owns 14; the combined 41 identities remain exact and disjoint. Explicit sort
order nine keeps DLF Phase 2 after Cybercity 2 and before Mayfield Garden. The
curated homepage continues to include the Property from its published CMS listing.
Two bilingual Blog articles retain independent editorial links; during unpublish
those articles remain available while the Property link correctly resolves to 404.

Local Preview-backed English desktop and Japanese 390-pixel review found one H1 and
one JSON-LD block, correct localized metadata, no horizontal overflow, no missing
alternatives and no delivered-image failures. All eleven hero, four gallery and six
Room images render in the audited order; hero advance, gallery advance and the
gallery dialog passed. The page retains Amenity groups 18/7, two Room records, five
FAQs, six Testimonials, nearby groups 7/3/2, the exact related order and a visible
mobile booking action. The BookMyStay handoff carried Property `41415`, dates,
occupancy and the default campaign source without starting a transaction.

The focused no-fallback rehearsal used the persistent staging administrator and
Payload's real REST operations. A first request saved a draft version without
unpublishing the public base record; public checks caught and rejected that result.
The actual all-locale unpublish made both detail locales 404. The long-running Next
development process retained its pre-unpublish in-memory listing query until a clean
restart, matching the previously recorded local development cache limitation; the
fresh process omitted DLF Phase 2 from both Hotel roots, Gurugram archives and search
pages with no snapshot fallback. Republish restored both details and every aggregate
consumer on the first clean-process check, including normal and ten-day searches,
the homepage carousel and both sitemap URLs. Ninety-nine focused tests, strict
TypeScript and diff checks passed under Node 24. The complete suite, build, protected
deployment and hosted cache lifecycle remain consolidated at the next Property's
five-Property batch boundary because this slice changed no shared runtime, schema or
cache path.

The authoritative final Preview state is seven migrations, 355 Media, four Cities,
76 Amenities, 37 FAQs, 51 Testimonials, 14 Properties and one User. DLF Phase 2 is
published at sort order nine with BookMyStay `41415`, six retained versions, paired
latest locale rows, eleven hero, four gallery, 25 Amenity, five FAQ, six Testimonial,
six Room-image and three related-Property relationships.

Production approval remains separate. Confirm durable rights and credits for the
21 Property photos and 19 icon candidates, especially the three hero files formerly
served by Digitactix; verify both one-adult Room records and their simultaneous
Single and Double Bed labels, all 25 Amenity claims and 12 nearby facts; reconcile
the FAQ's Deluxe-only inventory and serviced-apartment, equipped-kitchen, CCTV and
three-to-four-star comparisons with the structured Hotel record; and approve the six
testimonial quotes, attributions and Japanese translations. The localized Japanese
identity and SEO copy remain editorial approval items. Property enquiry delivery
remains disabled. Database archives still cannot restore Vercel Blob objects
independently, so hosted Media replacement and deletion remain disabled until that
recovery boundary is proven.

## Ahuja Residency Mayfield Garden Preview import and cutover — 2026-08-25

The current English and Japanese Production pages were inspected before import.
The stale reconstruction's four March images were moved from the hero into their
actual gallery role, and the live eight-image Revolution Slider order was restored
from current Ahuja-hosted originals. The Superior Room retains its three inspected
images in source order. The original `68549.jpg` serves gallery, listing and SEO
roles instead of adding a generated rendition. Paired scene alternatives replace
blank, numeric and filename-only source text, and the related-card order remains AR
Suites Sohna Road, HAYs AIR and Ahuja Residences GCR.

Six Japanese shared-Amenity labels were normalized to their already-published
records. The corrected one-slug plan contained one Property, the existing Gurugram
City, 31 Amenities, no FAQs, four Testimonials and 40 distinct Media: eight hero,
four gallery, three Room and 25 unique Amenity-icon files, with listing and SEO
reuse. The guarded apply created 16 Media, the new Clothes Rack Amenity, four
Testimonials and one draft Property while reusing 24 Media, 30 published Amenities
and Gurugram without mutation. All 40 Blob deliveries and paired locale records
passed, anonymous published reads returned zero while draft, and the immediate
rerun reported every selected record unchanged. Publication traversed 36
dependencies, promoted the five new dependencies plus Mayfield Garden, and retained
31 published dependencies.

The exact post-DLF archive was the pre-Mayfield recovery point because authoritative
Preview counts still matched. The final private archive
`preview-post-mayfield-publication-20260825.dump` is 688,794 bytes, mode `0600`, has
SHA-256
`bdf9f0b7ca76dbcfb4374e77f0b6d79060873c08f377bfa421a4483c78a47cc4`
and contains 903 PostgreSQL 17 catalog entries. The scheduled five-Property batch
rehearsal restored that archive into an isolated PostgreSQL 17 instance and
reproduced all seven migrations, the exact collection counts and the published
Mayfield record with sort order ten and BookMyStay `41416`.

Mayfield Garden was added to the ownership manifest and its generated facts, paired
detail source, Hotel listing row, paired listing copy and frontend BookMyStay
configuration were physically deleted. The remaining snapshot has 26 Properties;
Payload owns 15; the combined 41 identities remain exact and disjoint. Explicit sort
order ten keeps Mayfield after DLF Phase 2 and before Cyber City 1. The curated
homepage continues to include Mayfield from the published CMS listing. The
independent Gurugram event page and bilingual festival Blog article retain their
editorial Mayfield references rather than becoming Property fallbacks.

Local Preview-backed English desktop and Japanese 390-pixel review found one H1 and
one JSON-LD block, correct localized metadata, no horizontal overflow, no missing
alternatives and no delivered-image failures. All eight hero, four gallery and three
Room images render in the audited order; hero advance, gallery advance and the
gallery dialog passed. The page retains Amenity groups 21/10, one Room record, no
FAQs, four Testimonials, nearby groups 8/4/2, the exact related order and a visible
mobile booking action. The BookMyStay handoff reached the verified `41416` property
with dates, occupancy and the default campaign source without starting a
transaction. Both Hotel roots, Gurugram archives, normal and ten-day searches,
homepages, the sitemap and the independent event and Blog consumers passed in both
locales.

The focused no-fallback rehearsal used the persistent staging administrator and
Payload's real all-locale unpublish operation. Both detail locales became 404 and
Hotel roots, Gurugram archives, search, home and sitemap omitted Mayfield while the
independent event and Blog pages remained available; no deleted snapshot content
returned. Payload's generic REST publish request could not satisfy all localized
required fields from a status-only body, so the verified guarded publication command
restored the already-retained bilingual record without rewriting content. A clean
development process then confirmed both details and every aggregate consumer were
restored. The first restarted process exposed a malformed disposable `.next` cache
left by the interrupted server; repository JSON validation passed, moving the cache
aside and recompiling restored all routes, confirming that neither the database nor
the content was damaged.

The five-Property batch boundary then passed all 119 Node tests, lint, strict
TypeScript, the 150-message/8,762-value paired-locale audit and all 140 route
identities under Node 24. The full production build generated all 285 pages. The
protected Preview deployment `dpl_GBgvSArQJQxM4XXne6ofFnuyRD1R` reached Ready after
repeating the test, locale, route, type and build gates. Authenticated hosted review
passed the English desktop and Japanese 390-pixel Mayfield details, both Hotel roots,
both Gurugram archives, both searches and both homepages; the protected sitemap
contained both canonical Mayfield URLs. The deployment had no error-level runtime
logs after those requests. The batch's full hosted edit/unpublish/republish sweep was
already completed at Parklane, its first Property; the focused Mayfield lifecycle,
fresh deployment-scoped cache and successful isolated restore close the remaining
batch evidence without repeating that destructive sweep.

The authoritative final Preview state is seven migrations, 371 Media, four Cities,
77 Amenities, 37 FAQs, 55 Testimonials, 15 Properties and one User. Mayfield is
published at sort order ten with BookMyStay `41416`, four retained versions, paired
latest locale rows, eight hero, four gallery, 31 Amenity, four Testimonial, three
Room-image and three related-Property relationships.

Production approval remains separate. Confirm durable rights and credits for the
15 Property photos and 25 icon candidates, especially the three hero files formerly
served by Digitactix; reconcile the single structured Superior Room with Premium
and Studio claims, its one-adult and simultaneous Single/Double Bed labels, and the
hotel route with SEO that says “premium serviced apartments”; verify all 31 Amenity
claims and 14 nearby facts; and approve the four testimonial quotes, attributions
and Japanese translations. Localized Japanese identity and SEO remain editorial
approval items. Property enquiry delivery remains disabled. Database archives still
cannot restore Vercel Blob objects independently, so hosted Media replacement and
deletion remain disabled until that recovery boundary is proven.

## Ahuja Residency Cyber City 1 Preview import and cutover — 2026-08-25

The current English and Japanese Production pages were inspected before import.
The stale reconstruction's four March images were moved from the hero into their
actual gallery role, and the live nine-image Revolution Slider order was restored
from current Ahuja-hosted originals. The Superior Room retains its three inspected
images in source order. The original `4028-1.jpg` serves gallery, listing and SEO
roles. Paired scene alternatives replace blank, numeric and filename-only source
text. Five hero files intentionally reuse the exact published City Centre Media
records and their existing bilingual alternatives without mutation. Consequently,
those five relationships currently render alternatives that name City Centre on
the Cyber City 1 page. This known accessibility and SEO mismatch cannot be fixed
per relationship in the current Media model: resolution requires confirming the
image identity and then either approving context-neutral shared alternatives or
separate Cyber City 1 Media records. The related order remains AR Suites Sohna
Road, HAYs AIR and Ahuja Residences GCR.

The duplicate `24 hrs power backup` row was removed and retained shared Japanese
Amenity labels were normalized to their already-published records. The corrected
one-slug plan contained one Property, Gurugram, 22 Amenities, three FAQs, four
Testimonials and 33 distinct Media: nine hero, four gallery, three Room and 17
unique Amenity-icon files, with listing and SEO reuse. The guarded apply created 11
Media, three FAQs, four Testimonials and one draft Property while reusing 22 Media,
all 22 published Amenities and Gurugram without mutation. All 33 Blob deliveries and
paired locale records passed, anonymous published reads returned zero while draft,
and the immediate rerun reported every selected record unchanged. Publication
traversed 30 dependencies, promoted the seven new dependencies plus Cyber City 1,
and retained 23 published dependencies.

Cyber City 1 was added to the ownership manifest and its generated facts, paired
detail source, Hotel listing row, paired listing copy and frontend BookMyStay
configuration were physically deleted. The remaining snapshot has 25 Properties;
Payload owns 16; the combined 41 identities remain exact and disjoint. Explicit sort
order 11 keeps Cyber City 1 after Mayfield Garden and before SAGE. The curated
homepage continues to include it from the published CMS listing. Both root and
Gurugram Hotel archives, normal and ten-day search, home and sitemap use the same
published record without a frontend fallback.

Local Preview-backed English desktop and Japanese 390-pixel review found one H1 and
one JSON-LD block, correct localized metadata, no horizontal overflow, no missing
alternatives and no delivered-image failures. All nine hero, four gallery and three
Room images render in the audited order; hero advance and gallery dialog open/close
passed. The page retains Amenity groups 16/6, one Room record, three FAQs, four
Testimonials, nearby groups 5/5/4/2, the exact related order and a visible mobile
booking action. The anonymous API returned BookMyStay `41417` with no chain ID and
the complete English and Japanese graph.

The first Property in this batch repeated the complete gate: all 121 Node tests,
lint, strict TypeScript, the 150-message/8,650-value paired-locale audit and all 140
route identities passed under Node 24, and the full production build generated all
285 pages. Protected Preview deployment
`dpl_8A8AMShytS8jG7jZs7ZrpDZdZyxo` reached Ready after repeating 121 tests, the
locale and route audits, TypeScript and the 285-page build. Hosted checks returned
both detail locales and every Hotel root, Gurugram archive, normal and ten-day
search, homepage and sitemap consumer with Cyber City 1 present. The deployment had
no error- or fatal-level runtime logs after those requests.

The hosted first-of-batch lifecycle used the retained staging administrator and
Payload's real REST operations. A reversible English listing-title marker appeared
only on the English Hotel roots, Gurugram archive, searches and homepage; the exact
original title was restored and Japanese remained unchanged. The initial guarded
CLI unpublish exposed a tooling defect before any guest outage: it created a draft
version without requesting Payload's localized all-locale unpublish mode. The helper
now sets `unpublishAllLocales: true` and a regression check protects that contract.
The deployed all-locale operation then made both details 404 and removed Cyber City
1 from both Hotel roots, Gurugram archives, searches, homepages and the sitemap while
every aggregate remained 200 and no snapshot content returned. Republish restored
both details and every aggregate consumer on the first check with the exact title.

The authoritative final Preview state is seven migrations, 382 Media, four Cities,
77 Amenities, 40 FAQs, 59 Testimonials, 16 Properties and one User. Cyber City 1 is
published at sort order 11 with BookMyStay `41417`, ten retained versions, paired
latest locale rows, nine hero, four gallery, three Room-image, 22 Amenity, three FAQ,
four Testimonial and three related-Property relationships. The private final archive
`preview-post-cyber-city-1-publication-20260825.dump` is 710,569 bytes, mode `0600`,
has SHA-256
`30e0f7790aedd2c5294b83837141a3416dd30c45dcbfad984d046ae9ed7d5183`
and contains 903 PostgreSQL 17 catalog entries. The post-Mayfield archive already
passed the scheduled isolated restore at the preceding five-Property boundary, so
this intervening checkpoint does not repeat that restore without a suspicious
result or shared database/storage contract change.

Production approval remains separate. Confirm whether the five exact City
Centre-shared images intentionally depict Cyber City 1, resolve their currently
incorrect cross-property alternatives, and approve durable rights and credits for
all 16 Property photos and 17 icons. Reconcile the one structured
Superior Room with Deluxe-room prose and FAQs, its one-adult and simultaneous
Single/Double Bed labels, and the 500-square-foot size; verify kitchenettes, the
park-facing open restaurant, conference/business facilities, every Amenity and all
16 nearby facts; and approve the four testimonial quotes, attributions and Japanese
translations. Localized Japanese identity and SEO remain editorial approval items.
Property enquiry delivery remains disabled. Database archives still cannot restore
Vercel Blob objects independently, so hosted Media replacement and deletion remain
disabled until that recovery boundary is proven.

## AR Suites Sohna Road Preview import and cutover — 2026-08-25

The current English and Japanese Production pages were inspected before import.
The six property-specific October banner images now form the hero in their live
order. The thirteen April images that the reconstruction had mislabeled as the hero
remain as the separate gallery in their audited order and reuse the existing
property-neutral Media records shared by SAGE and HAYs AIR without mutation. The
original `AR-Suites-Sohna-Road-4-scaled.webp` is reused for hero, listing and SEO.
The duplicate `24 hrs power backup` row was removed, retained Japanese Amenity
labels were normalized to their already-published records, and related cards retain
the live HAYs AIR, Ahuja Residences GCR and The Crest Velachery order.

The corrected one-slug plan contained one Property, Gurugram, 14 Amenities, no
rooms, floor plans, nearby groups, FAQs or Testimonials, and 33 distinct Media:
six hero, thirteen gallery and fourteen Amenity-icon files with listing and SEO
reuse. The guarded apply created six Media and one draft Property while reusing 27
Media, all 14 published Amenities and Gurugram without mutation. All 33 Blob
deliveries and paired locale records passed, anonymous published reads returned
zero while draft, and the immediate rerun reported every selected record unchanged.
Publication traversed 15 dependencies, promoted only AR Suites Sohna Road, and
retained all 15 published dependencies.

The exact post-Cyber City 1 archive was the pre-Sohna recovery point because the
authoritative Preview counts still matched. The private mode-`0600` archive is
710,569 bytes, has SHA-256
`30e0f7790aedd2c5294b83837141a3416dd30c45dcbfad984d046ae9ed7d5183`,
contains 903 PostgreSQL 17 catalog entries and follows the successfully restored
post-Mayfield batch checkpoint. The final public-schema archive
`preview-post-sohna-road-publication-20260825.dump` is 718,502 bytes, mode `0600`,
has SHA-256
`7c7375c2be2677040bfe5d6d9a955abcf2e308c5f63325032242abe3255df40d`
and contains the same 903 PostgreSQL 17 catalog entries. The first unrestricted
attempt was rejected and deleted because it included Supabase-managed auth and
storage schemas outside the approved CMS recovery boundary. No live database or
Blob deletion was attempted.

AR Suites Sohna Road was added to the ownership manifest and its generated facts,
paired detail source, final Hotel listing row, paired listing copy and frontend
BookMyStay configuration were physically deleted. The remaining snapshot has 24
Properties; Payload owns 17; the combined 41 identities remain exact and disjoint.
All 16 Hotels are now CMS-owned and keep their original zero-through-fifteen sort
order. The Hotel reconstruction array and frontend booking map are intentionally
empty, while the typed bridge stays in place until the remaining serviced
apartments migrate. The curated homepage continues to begin with Sohna Road from
its published CMS listing.

Local Preview-backed English desktop and Japanese 390-pixel review found one H1 and
one JSON-LD block, correct localized metadata, no horizontal overflow, no missing
alternatives and no delivered-image failures. All six hero and thirteen gallery
images render in the audited order; hero and gallery advance and gallery-dialog
open/close passed. The page retains 14 Amenities, the audited details and map, no
empty data sections, the exact mixed Hotel/service-apartment related order and a
visible mobile booking action. The anonymous API returned BookMyStay `41421` with
no chain ID. Both Hotel roots, Gurugram archives, ten-day searches, homepages and
the sitemap were checked in both locales; Sohna Road remained last in the complete
Hotel order and first in the curated homepage order.

The focused all-locale unpublish made both detail routes 404 and removed Sohna Road
from both Hotel roots, Gurugram archives, ten-day searches, homepages and the
sitemap without restoring frontend content. HAYs AIR, an actual related-card
referrer, remained 200 and omitted only Sohna Road. The authoritative database
contains fourteen published referrers; attempting to exercise all 28 localized
pages concurrently overloaded the disposable local/Preview connection pool, so the
run was stopped rather than repeated. The saved referrer manifest, the focused HAYs
check and the resolver regression test cover that boundary, and this limitation is
not represented as exhaustive browser proof. Republish restored both details and
every sampled aggregate on the first clean-process check. A malformed disposable
`.next` cache created by the overloaded development processes was moved aside;
fresh compilation proved that repository content and Preview data were intact.
The final clean Node 24 process returned HTTP 200 for both localized detail routes
and the Hotel root, whose response contained the canonical Sohna Road link exactly
once; this supersedes the earlier saved 500 from the discarded cache.
The final Node 24 gate passed 103 focused tests, strict TypeScript, targeted lint,
JSON validation, diff checks and an added-line secret scan. The complete suite,
build and protected deployment remain consolidated at Cyber City 1, the first
Property in this batch, because Sohna Road changed no shared runtime, schema or
cache contract.

The authoritative final Preview state is seven migrations, 388 Media, four Cities,
77 Amenities, 40 FAQs, 59 Testimonials, 17 Properties and one User. AR Suites Sohna
Road is published at sort order 15 with BookMyStay `41421`, paired latest locale
rows, six hero, thirteen gallery, 14 Amenity and three related-Property
relationships.

Production approval remains separate. Confirm durable rights and credits for the
six banner photos, thirteen shared gallery photos and fourteen icon candidates;
confirm that the cross-Property SAGE/HAYs gallery truthfully represents Sohna Road;
verify the 33-suite count, Café Breeze, the five-minute Aria/Airia and Ellan mall
claim, named-road connectivity, free Wi-Fi and secure parking claims, and the
overlapping Room Service/In Room Dining and CCTV records. Production has no meta
description, so the reconstructed bilingual descriptions and Japanese localization
remain editorial approval items. BookMyStay `41421` still needs a named non-booking
identity check, and Property enquiry delivery remains disabled. Database archives
still cannot restore Vercel Blob objects independently, so hosted Media replacement
and deletion remain disabled until that recovery boundary is proven.

## Mahindra Luminare Preview import and cutover — 2026-08-25

The current English and Japanese Production pages were inspected at desktop and
390-pixel widths before import. The stale reconstruction's single `14375.jpg`
image was replaced by the live five-image hero order: `PQ1.webp`, `rest-1.webp`,
`Club.webp`, `room-1.webp` and `Bedroom-1.webp`. The legacy `14375.jpg` gallery
asset is hidden on Production and visibly depicts The Room at Central Park II, so it
was neither uploaded nor attached. Production's related-card wrapper is also hidden;
the CMS relation remains empty rather than exposing previously invisible content.
The original `luminare.webp` is one Media record reused for listing and SEO.

The corrected one-slug plan contained one Property, Gurugram, 12 Amenities and 17
distinct Media: five hero, one listing/SEO file and eleven Amenity icons. It has no
rooms, floor plans, map, FAQs, Testimonials or related records. Japanese labels for
Children's Play Area, Gated Community and Fire Fighting Systems were normalized to
the already-published shared records without mutation. The guarded apply created
seven Media, three Amenities and one draft Property while reusing ten Media, nine
Amenities and Gurugram. All 17 Blob deliveries and both locale records passed;
anonymous published reads returned zero while draft. The immediate rerun reported
all selected records unchanged. Publication traversed 13 dependencies, promoted the
three new Amenities plus Mahindra, and retained ten published dependencies.

The private public-schema archive
`preview-post-sohna-road-publication-20260825.dump` was the exact pre-Mahindra
checkpoint: 718,502 bytes, mode `0600`, SHA-256
`7c7375c2be2677040bfe5d6d9a955abcf2e308c5f63325032242abe3255df40d`
and 903 PostgreSQL 17 catalog entries. Authoritative pre-write counts were seven
migrations, 388 Media, four Cities, 77 Amenities, 40 FAQs, 59 Testimonials, 17
Properties and one User.

Mahindra was then added to the ownership manifest and its generated facts, paired
detail source, service-apartment listing row and paired listing copy were physically
deleted. It never had a frontend booking configuration. The remaining snapshot has
23 Properties; Payload owns 18; the combined 41 identities remain exact and
disjoint. Sort order one keeps the service-apartment sequence DLF Crest, Mahindra,
then Central Park, while Mahindra remains intentionally absent from the homepage.

Local Preview-backed English desktop and Japanese 390-pixel review found one H1,
one JSON-LD block, no horizontal overflow and all five inspected hero alternatives.
Hero navigation advanced in order. Both pages retain Amenity groups 8/4, all nine
detail blocks and nearby groups 6/1; the deferred nearby section rendered all seven
rows after scrolling. No hidden gallery, related cards or empty data sections were
introduced. The enquiry-only action exposes no provider IDs and retains the explicit
disabled-delivery notice. English and Japanese root and Gurugram listings, one-month
search and the sitemap all contained Mahindra in the expected order; both homepages
continued to omit it.

The focused all-locale lifecycle made both detail routes 404 and removed Mahindra
from both service-apartment roots, Gurugram filters, one-month searches and the
sitemap while DLF Crest and Central Park remained available and no frontend
snapshot returned. Republish restored both details and every aggregate consumer on
the first clean-process check. The local development listing cache is process-local,
so each lifecycle state used a fresh cache namespace; the database and sitemap state
changed immediately.

The final Node 24 gate passed all 104 focused importer, CMS mapping, content,
booking, locale and route tests, strict TypeScript, targeted lint, JSON parsing,
semantic source-removal comparison, diff checks and an added-line secret scan. The
complete suite, build and protected deployment remain consolidated at Cyber City 1,
the first Property in this batch, because Mahindra changed no shared runtime,
schema or cache contract.

The authoritative final Preview state is seven migrations, 395 Media, four Cities,
80 Amenities, 40 FAQs, 59 Testimonials, 18 Properties and one User. Mahindra is
published at sort order one in enquiry mode with null provider IDs, four retained
versions, paired latest locale rows, five hero, 12 Amenity and seven nearby-place
relationships. The attempted post-Mahindra archive was not usable: one pooler
connection stalled and another was dropped during catalog inspection. The zero-byte
artifact is marked `.failed-zero`; a later monitored attempt that hit a local
two-minute cutoff is marked `.failed-timeout` and was likewise rejected. The valid
pre-Mahindra archive remains unchanged.

After explicit retry approval, a fresh supported session-pooler connection first
proved the authoritative counts and confirmed zero waiting locks and zero long
transactions. The monitored PostgreSQL 17 public-schema dump then completed past
the previously failing catalog phase. The private custom archive
`preview-post-mahindra-publication-20260825.dump` is 729,818 bytes, mode `0600`, has
SHA-256
`d2be251d8d1de4ea8b110a11871260043b4aa6906a1f1863145140dbfb074f79`
and exactly 903 listing lines. A clean isolated PostgreSQL 17.6 restore reproduced
all seven migration names, 395 Media, four Cities, 80 Amenities, 40 FAQs, 59
Testimonials, 18 Properties and one User. The restored Mahindra record is published
at sort order one in enquiry mode with null provider IDs, paired English and
Japanese names, four versions, five hero relationships, Amenity groups 8/4 and two
nearby groups with seven places. The disposable cluster and temporary credential
files were removed. This closes the post-Mahindra no-write recovery gate.

Production approval remains separate. Replace the Medanta-focused SEO with approved
Sector 59 copy; verify the 3/4 BHK, 2,900–6,000-square-foot, Aravalli-view, private
lift, spa, sports, rainwater and all seven nearby claims; approve the polished
Japanese identity and copy; and confirm durable rights and credits for the five
Property photos, `luminare.webp` and eleven icon candidates. The hidden Central Park
gallery asset and hidden related cards remain recorded source evidence, not
published CMS content. Property enquiry delivery remains disabled. Database
archives still cannot restore Vercel Blob objects independently, so hosted Media
replacement and deletion remain disabled until that recovery boundary is proven.

## The Room – Central Park II read-only preflight — 2026-08-25

The current English and Japanese Production pages were inspected at desktop and
390-pixel widths before any Preview write. The visible page has one portrait
`The-Rooms-.webp` hero, three Amenity groups with 13, 10 and six rows, eight detail
blocks and one five-row nearby group. It has no gallery, rooms, floor plans, map,
FAQs or Testimonials. The original is reused for the listing and SEO image; the
paired replacement alt describes the exterior behind a palm tree. Production's
one-row Hotel Amenities group and its related-card slider exist only as hidden DOM
artifacts at every audited viewport, so both are omitted rather than newly exposed.

The corrected local source dry run contains one Property, Gurugram, 29 Amenities
and 29 distinct Media with no conflicts or writes. Intercom remains in Room
Amenities only. Both Japanese 24/7 Power Backup labels use the immutable shared CMS
wording `24時間・週7日の予備電源`. Local EN and JA at 390 pixels have one H1, no
horizontal overflow, the exact visible Amenity groups, the paired hero alt and no
related section. Fourteen Media are expected to reuse and 15 to be created. The
source's April `meeting-150x150.png` remains separate from the existing May file:
both are 150-pixel PNGs, but their hashes and visible designs differ. Forty-eight
focused tests and strict TypeScript pass.

A read-only private source freeze fetched all 29 selected assets and recorded their
URL and content hashes before any hosted operation. Every file is nonzero: 27 PNGs,
one SVG and one WebP, totaling 287,127 bytes. This evidence detects later source
drift but does not authorize publication or replace the importer's guarded download
and delivery checks.

The recovery-proven post-Mahindra checkpoint above was the exact pre-write state.
The guarded one-slug Preview apply created 15 Media, 15 Amenities and one draft
Property; it reused 14 Media, 14 Amenities and Gurugram without updating any shared
record. All 29 selected Media were imported and publicly delivered, both locale rows
were present, and anonymous published reads returned zero. The immediate idempotent
apply created or updated nothing and reused all 29 Media, 29 Amenities, the City and
the draft Property.

The first publication process was interrupted after promoting 14 of the 15 new
Amenities. A process and database-state check proved that writer had exited and that
The Room itself was still draft before the same idempotent publication graph resumed.
The resumed command published the remaining Amenity and Property, left 29 already
published dependencies unchanged, and reported 30 dependencies. No second writer
ran concurrently and Production was never addressed.

Only after publication, The Room was added to the CMS ownership manifest and its
generated facts, paired detail records, service-apartment listing row and paired
listing copy were physically deleted. It never had a frontend booking record. The
snapshot now contains 22 Properties, Payload owns 19, and the combined 41 identities
remain exact and disjoint. Sort order ten keeps The Room between DLF Primus and La
Lagune; the homepage still omits it.

The anonymous EN and JA API rows are published in enquiry mode with null provider
IDs, one shared hero/listing/SEO Media, Amenity groups 13/10/6, eight detail blocks,
one five-place nearby group and zero gallery, room, floor-plan, FAQ, Testimonial,
map, review and related relationships. Both detail routes, both service-apartment
roots, Gurugram filters, one-month searches and the sitemap returned 200 with the
Property present; both homepages remained intentionally unchanged. Each detail had
one H1 and the exact localized hero alternative.

The focused lifecycle unpublished exactly one Property. Both localized details then
returned 404, the dynamic sitemap omitted both URLs, and fresh-cache aggregate reads
omitted the card from both roots, Gurugram filters and one-month searches while DLF
Primus and La Lagune remained healthy. The first local aggregate check intentionally
exposed the known process-local `local` cache namespace; restarting with a new
deployment-scoped lifecycle key removed that stale result. Republish promoted only
the Property, left all 30 dependencies unchanged, and restored both details and all
aggregate consumers on the first fresh-cache check.

The final Node 24 gate passed 106 focused importer, CMS mapping, content, booking,
locale and route tests, strict TypeScript and targeted lint. The explicit locale
audit covered 150 messages and 8,472 content values across 26 pairs and 74 localized
source files; the route audit covered 140 identities. JSON parsing and diff checks
also pass. The complete suite, build and protected deployment remain consolidated at
the fifth Property in this batch because this fourth Property changed no shared
runtime, schema or cache contract.

The authoritative final Preview state is seven migrations, 410 Media, four Cities,
95 Amenities, 40 FAQs, 59 Testimonials, 19 Properties and one User. Publication
approval remains separate: confirm rights and credit for the exterior and new icon
candidates; approve the reconstructed Japanese identity and SEO; verify the
291-unit, unit-mix, retail, facility, five-star and travel-time claims; and resolve
the malformed first nearby distance. Enquiry stays explicitly unavailable until a
real delivery path is implemented. Database recovery still does not restore Vercel
Blob objects independently, so hosted Media replacement and deletion remain
disabled.

The fresh private post-publication archive
`preview-post-the-room-publication-20260825.dump` is 739,881 bytes, mode `0600`,
has SHA-256
`0e10f17a574ad65c45da3285c9951ffe07cb4c67bc621a36d4b88e76d85ca391`, and has
903 PostgreSQL 17 listing lines. It is a gzip-compressed custom archive dumped from
database 17.6 by `pg_dump` 17.6. A post-dump authoritative read confirmed the exact
counts above, all 95 Amenities published, and The Room published at sort order ten
with four retained versions. The archive is the pre-La Lagune recovery point. It was
not redundantly restored because the immediately preceding post-Mahindra archive was
fully restore-proven before this Property and neither schema nor storage contract
changed; the full isolated restore is due at the fifth Property batch boundary.

## La-Lagune Gurugram Preview migration and five-Property batch boundary — 2026-08-25

Current Production was rechecked in English and Japanese at 1440 and 390 pixels
before the Preview write. The visible Revolution Slider has 16 ordered May 2025
interior originals; the separate template image is hidden and is not a seventeenth
slide. The Hotel Amenities source group and the Sohna Road/HAYs AIR/GCR related
slider are also `display:none` with zero layout dimensions at both audited widths,
so neither is newly exposed in the CMS graph. The visible Property has Amenity
groups 14/10/6, eleven detail blocks, one eight-place nearby group and no gallery,
rooms, floor plans, map, FAQs, Testimonials, reviews or related cards. The original
`Copy-of-DSC01129-1-scaled.jpg` is reused for listing and SEO roles. Both Japanese
Power Backup relationships use the immutable shared wording
`24時間・週7日の予備電源`.

The corrected one-slug dry run reported one Property, Gurugram, 30 Amenities and
46 distinct Media, with role counts Amenity 30, hero 16, listing one and SEO one.
It found no conflicts or writes. The recovery-proven post-The Room archive was the
exact pre-write checkpoint. The guarded Preview apply created 25 Media, eight
Amenities and one draft Property; it reused 21 Media, 22 Amenities and Gurugram
without updating shared records. All 46 selected files were delivered publicly and
both anonymous locale reads remained empty while draft. The immediate idempotent
rerun created or updated nothing and reused the complete graph.

Publication promoted the eight new Amenities and Property, leaving the 23 already
published dependencies unchanged across a 31-dependency graph. Only after that
proof, La Lagune entered the CMS ownership manifest and its generated facts, paired
detail records, service-apartment listing row and paired listing copy were
physically deleted. It never had a frontend booking configuration. The boundary is
now 21 snapshot Properties and 20 Payload-owned Properties, with all 41 identities
exact and disjoint. Sort order eleven keeps La Lagune between The Room and Castle
Rock; the homepage continues to omit it.

The anonymous English and Japanese API rows expose the exact 16-image sequence,
localized neutral scene alternatives, feature groups 14/10/6, eleven detail blocks,
one eight-place nearby group, enquiry mode with null provider IDs and empty optional
relationships. Direct EN desktop and JA mobile checks found one H1, no horizontal
overflow, the correct initial media and counter, a disabled enquiry notice and no
hidden Hotel or related section. Japanese next/previous controls advanced to the
localized second alt and restored the first image. Both localized detail routes,
service-apartment roots, Gurugram filters and one-month searches contained the
Property once; ten-day hotel search and the homepage omitted it; the dynamic sitemap
contained both canonical locales.

The focused lifecycle unpublished exactly La Lagune. Both detail locales returned
404, fresh deployment-scoped aggregate reads removed it from both roots, the city
listing, one-month search and sitemap, and DLF Crest, The Room and Castle Rock stayed
healthy. No snapshot fallback appeared. Republish promoted only the Property, left
all 31 dependencies unchanged and restored both details and every checked aggregate
consumer on the first fresh-cache read.

The five-Property boundary passed 126 Node 24 tests, full lint, strict TypeScript,
the locale audit covering 150 messages and 8,387 values across 26 pairs and 74
localized source files, the 140-identity route audit and a 285-page production build.
Pinned Vercel CLI 59.5.0 also produced a successful local Preview build artifact
after repeating the 126 tests, locale and route audits and 285-page build. With
explicit approval for the prebuilt artifact only, the first file-by-file upload hit
Vercel's 5,000-item free-tier upload limit before creating a deployment. Retrying the
same `.vercel/output` as the CLI-recommended compressed archive succeeded without a
remote rebuild. Protected Preview deployment
`dpl_4ncDfUTbZuTQ7kwNN9WibLA69TR5` reached Ready at
`https://ahuja-residences-website-qj14r5ek5-akshaypatelys-projects.vercel.app`;
no Production flag, promotion or Production mutation was used.

Codex Browser then verified the canonical English and Japanese La Lagune detail
routes, both service-apartment roots, both Gurugram listings and both Gurugram
one-month searches. The Property appeared in each intended aggregate and remained
absent from the homepage. The English gallery advanced to the audited second scene;
the Japanese 390-by-844 viewport rendered the localized H1 and first alternative,
kept the next control visible, had no horizontal overflow and retained the disabled
enquiry submission. Neither locale exposed the Production-hidden related section.
The protected sitemap contained both canonical La Lagune locale URLs, and the
browser error log was empty across the hosted checks.

The authoritative Preview state is seven migrations, 435 Media, four Cities,
103 Amenities, 40 FAQs, 59 Testimonials, 20 Properties and one User. The canonical
private recovery archive
`preview-post-la-lagune-publication-20260825-recovery.dump` is 757,865 bytes, mode
`0600`, has SHA-256
`54396f531f4d23b07263f120626f41392b5e12398bf4cf44035c0a74557e6f7d`, and has
903 PostgreSQL 17 catalog lines. A full isolated PostgreSQL 17 restore reproduced
all counts and La Lagune as published at sort order eleven with four versions. A
same-state 818,075-byte archive retaining 157 Supabase ACL/default-ACL entries was
kept out of the canonical recovery evidence; the ACL-neutral archive matches the
established recovery format.

Production approval remains separate. Confirm durable rights and credits for the
17 Property images and 29 icon candidates; approve the reconstructed Japanese
identity, SEO and copy; verify the 4/5-BHK, 3,160–4,160-square-foot, attached-balcony,
service-room/lift, architect, landscape, concierge, amenity and all eight nearby
claims; and approve corrected English SEO for the malformed `Gurugram, Guru` and
singular `Ahuja Residence` source wording. Enquiry stays explicitly disabled until
a real delivery path exists. Database recovery still cannot recreate Vercel Blob
objects independently, so hosted Media replacement and deletion remain disabled.

## Castle Rock Hiranandani Mumbai Preview migration — 2026-08-28

Current English and Japanese Production were audited at desktop and mobile widths
before the Preview write. The visible Property has six ordered hero images, with
`banner-1.webp` reused for the first hero, listing and SEO roles; Amenity groups
14/12/7; seven detail blocks; one nine-place nearby group; and no gallery, rooms,
floor plans, map, FAQs, Testimonials, reviews or related cards. Production hides
the separate Hotel Amenities and related-card markup at both widths, so neither is
newly exposed in Payload. The first heading no longer incorrectly names DLF, and
the Mumbai copy does not reproduce the false Jaipur airport fragment. Both Japanese
Power Backup relationships use the immutable shared wording
`24時間・週7日の予備電源`.

The corrected one-slug dry run reported one Property, one City, 33 Amenities and
38 distinct Media, with role counts Amenity 33, hero six, listing one and SEO one.
It found no conflicts or writes. The restore-proven post-La Lagune archive matched
the exact pre-write counts. The guarded Preview apply created 14 Media, eight
Amenities, Mumbai and one draft Property; it reused 24 Media, 25 Amenities and
updated no shared record. All 38 selected files were delivered publicly and both
anonymous locale reads remained empty while draft. Three immediate rerun attempts
were stopped before writes by repeated Ahuja source-host timeouts and one transient
database interruption; every attempt reported zero partial changes. Under the
approved no-repeat rule, a direct authoritative graph audit replaced another
identical retry and verified the complete draft, both locale versions, six-image
order and alternatives, 14/12/7 relationships, listing/SEO reuse and empty optional
relationships.

Publication promoted Mumbai, the eight new Amenities and the Property, leaving the
25 already published dependencies unchanged across a 34-dependency graph. Only
after that proof, Castle Rock entered the CMS ownership manifest and its generated
facts, paired detail records, service-apartment listing row and paired listing copy
were physically deleted. It never had a frontend booking configuration. The
boundary is now 20 snapshot Properties and 21 Payload-owned Properties, with all 41
identities exact and disjoint. Sort order twelve keeps Castle Rock between La Lagune
and M3M Golf Estate; the homepage continues to omit it.

The published English and Japanese rows expose the exact hero sequence, localized
neutral scene alternatives, feature groups 14/12/7, seven detail blocks, one
nine-place nearby group, enquiry mode with null provider IDs and empty optional
relationships. Codex Browser verified the protected Preview at desktop and
390-by-844 mobile widths: one localized H1, one JSON-LD graph, the intended canonical
and metadata, no horizontal overflow, Blob-delivered media, working controls and a
disabled enquiry notice. The portrait fifth hero remained within the mobile
viewport. Both detail locales, service-apartment roots, Mumbai filters and Mumbai
searches contained the Property once; both homepages omitted it. The protected
sitemap contained both canonical locale URLs and the browser error logs stayed
empty.

The first-of-batch hosted lifecycle used a short-lived Preview-only administrator.
An English listing marker appeared on English aggregate consumers without changing
Japanese, then the exact original was restored. Unpublishing the Property made both
details return 404 and removed Castle Rock from both roots, Mumbai listings,
searches and sitemap while La Lagune remained healthy and no snapshot fallback
appeared. Republish restored both details and every checked aggregate on the first
fresh read. The temporary administrator and its mode-0600 credential file were then
deleted; the authoritative User count returned to one.

The focused Node 24 gate passed 108 importer, CMS mapping, content, booking, locale
and route tests, strict TypeScript, targeted lint, JSON parsing and diff checks. The
first-of-batch prebuilt Preview gate passed 127 Node tests, the locale audit covering
150 messages and 8,304 values across 26 pairs and 74 localized source files, the
140-identity route audit, strict TypeScript and a 285-page production build. Source
lint passed with the generated `.vercel/output` artifact excluded; running the same
lint after the build without that exclusion only inspected generated launcher and
minified files and produced no source finding. Protected Preview deployment
`dpl_3TCghc3oJ8LEjSLcGspa3qFoahif` reached Ready at
`https://ahuja-residences-website-g3jb7hvgk-akshaypatelys-projects.vercel.app` from
that exact compressed prebuilt artifact. No Production flag, promotion or
Production mutation was used.

The authoritative Preview state is seven migrations, 449 Media, five Cities,
111 Amenities, 40 FAQs, 59 Testimonials, 21 Properties and one User. The private
recovery archive `preview-post-castle-rock-publication-20260828.dump` is 783,068
bytes, mode `0600`, has SHA-256
`c56ce2d40e390a140fb674ecd2794f75252cee7849e51bdb08e12c93ffe18460`, and has
903 PostgreSQL 17 catalog lines. A post-dump read confirmed those exact counts and
Castle Rock published. It was not redundantly restored because the immediately
preceding post-La Lagune archive closed the five-Property batch with a full isolated
PostgreSQL 17 restore and no schema or storage contract changed; the next full
restore remains due by this batch's fifth Property or immediately after a suspicious
archive.

Production approval remains separate. Confirm durable rights and credits for the
six Property images and 32 icon candidates, including whether low-resolution
`banner-1.webp` truthfully represents Castle Rock rather than the wider Hiranandani
township. Reconcile the source's 1/2/3/4-BHK summary with the official 2-BHK Castle
Rock identity, the undefined 2017/2022 timeline, every amenity and nearby claim,
Powai Hills/lake views and the time-sensitive Metro wording. Approve the rebuilt
Japanese identity, SEO and copy before Production. Enquiry stays explicitly
disabled until a real delivery path exists. Database recovery still cannot recreate
Vercel Blob objects independently, so hosted Media replacement and deletion remain
disabled.

## The Metrozone by Ozone Group Chennai Preview migration — 2026-08-28

Current English and Japanese Production were inspected before the Preview write.
The visible Revolution Slider has six ordered official-host images: `Banner.jpg`,
`2-1.jpg`, `8.jpg`, `7.jpg`, `6.jpg` and `4.jpg`; the following Global Layers record
has no image and was excluded. `Banner.jpg` is also the listing and SEO image. The
six files are byte-distinct and contain no visible watermark, person or private
information. Production globally hides its five-row Hotel Amenities group, so the
visible CMS graph retains only Top, Safety and Room groups with 15, 11 and eight
relationships. The visible related-card order is AR Suites Sohna Road, HAYs AIR and
Ahuja Residences GCR. The Property has nine detail blocks, one four-place nearby
group, enquiry mode with null provider IDs and no gallery, rooms, floor plans, map,
FAQs, Testimonials or reviews.

The paired import source replaced the stale single-image hero with the exact six
scenes and localized alternatives, omitted the hidden Hotel group and normalized
both Japanese 24/7 Power Backup relationships to the immutable shared wording
`24時間・週7日の予備電源`. The corrected one-slug dry run reported one Property,
one City, 34 Amenities and 39 distinct Media, with role counts Amenity 34, hero six,
listing one and SEO one. It found no conflicts, writes, deletes or publication.
Focused source tests and strict TypeScript passed before the first write.

The mode-`0600`, 783,068-byte post-Castle Rock archive remained the exact pre-write
checkpoint because authoritative Preview counts still matched seven migrations,
449 Media, five Cities, 111 Amenities, 40 FAQs, 59 Testimonials, 21 Properties and
one User. The guarded apply created seven Media, Chennai, one Amenity and one draft
Property; it reused 32 Media and 33 Amenities and updated no shared record. All 39
selected files were delivered publicly. An immediate idempotent rerun reported all
39 Media, 34 Amenities, Chennai and the Property unchanged, with both anonymous
locale reads still empty while draft. Publication promoted Chennai, the one new
Amenity and Metrozone while leaving 33 dependencies unchanged across the
35-dependency graph.

Only after that proof, Metrozone entered the CMS ownership manifest and its
generated facts, paired detail records, service-apartment listing row and paired
listing copy were physically deleted. It never had a frontend booking
configuration. The boundary is now 19 snapshot Properties and 22 Payload-owned
Properties, with all 41 identities exact and disjoint. Sort order fourteen keeps
Metrozone between M3M Golf Estate and Belgravia, and the homepage continues to omit
it.

The published local Preview-backed pages returned 200 in both locales and exposed
the exact six-image sequence, localized alternatives, feature groups 15/11/8, nine
detail blocks, four nearby places and the three related cards in order. A
390-by-844 browser pass had one localized H1, no horizontal overflow, working hero
advance from image one to image two and the disabled enquiry notice. Both
service-apartment roots, Chennai listings and Metrozone searches contained the
Property; both homepages omitted it and the dynamic sitemap contained both locale
URLs. The browser error log was empty.

The focused lifecycle unpublished Metrozone without touching its dependencies.
Both detail locales returned 404; clean generated-cache reads omitted it from both
service-apartment roots, both Chennai listings, both searches and the sitemap while
home remained unchanged. The external publication command cannot invalidate a
separate running local development cache, so each lifecycle state used a clean
generated-cache namespace rather than treating a stale local cache entry as source
fallback. Republish promoted only the Property, left all 35 dependencies unchanged
and restored both details and every aggregate on the first clean read.

The final Node 24 gate passed 109 focused importer, CMS mapping, content, booking,
locale and route tests, strict TypeScript, targeted lint, JSON parsing and diff
checks. This is the second migrated Property in the Castle Rock batch; no shared
runtime, schema or
storage contract changed, so the complete suite, build, protected deployment and
isolated restore remain consolidated at the batch boundary under the approved
five-Property cadence.

The authoritative final Preview state is seven migrations, 456 Media, six Cities,
112 Amenities, 40 FAQs, 59 Testimonials, 22 Properties and one User. The private
recovery archive `preview-post-metrozone-publication-20260828.dump` is 792,752 bytes,
mode `0600`, has SHA-256
`ec51116ac63b01c0d799d72546fe7fbc8e1643eb7aa7c80cc99ddc57dc829d46`, and has
903 PostgreSQL 17 catalog lines. A post-dump read confirmed those exact counts and
Metrozone published at sort order fourteen in enquiry mode with null provider IDs,
four retained versions, six hero relationships and feature groups 15/11/8. It was
not redundantly restored because the post-La Lagune archive remains the current
fully restore-proven batch boundary and this archive is not suspicious.

Production approval remains separate. Confirm durable rights and credits for the
six Property photos and 33 icon candidates. Reconcile under-construction wording
with any occupancy certificate, verify the 1–4-BHK and penthouse inventory, 29
towers, 40 acres, RERA identity, every amenity and all nearby claims, and approve the
reconstructed Japanese identity, SEO and copy. Enquiry stays explicitly disabled
until a real delivery path exists. Database recovery still cannot recreate Vercel
Blob objects independently, so hosted Media replacement and deletion remain
disabled.

## IREO Grand Arch, Hines Elevate and Suncity Platinum Towers Preview batch — 2026-08-28

This batch uses the reviewed three-Property cadence: read-only candidates may be
prepared in parallel, but Preview database, Blob, publication, cache and repository
ownership changes remain strictly sequential, one Property at a time. Every included
Property completed its own Production desktop/mobile audit, recovery checkpoint,
guarded import, publication, bilingual direct and aggregate QA, reversible
unpublish/republish lifecycle and no-fallback cutover before the integrated batch
gate. The three completed Properties share one reviewed commit; no bulk import or
concurrent remote writer was used.

IREO Grand Arch was reconstructed as a Gurugram enquiry-only service apartment at
sort order seven. One clean `Ireo-Grand-Arc.jpg` record supplies hero, listing and
SEO roles. The visible graph contains feature groups 23/10/6, six detail blocks and
seven nearby places, with no gallery, rooms, floor plans, map, FAQs, Testimonials,
reviews or related cards. The corrected dry run reported 39 Media and 39 Amenities
without conflicts. Against the post-Metrozone state, apply created three Media, two
Amenities and one draft Property while reusing 36 Media, 37 Amenities and Gurugram;
publication promoted those two dependencies and the Property. Direct EN desktop and
JA 390-by-844 checks verified the localized identity and alternative, one H1, one
JSON-LD graph, no horizontal overflow, the exact visible groups and the disabled
enquiry boundary. Unpublish removed both details, roots, city results, one-month
search and sitemap entries without a snapshot fallback; republish restored them on
the first clean read. The post-IREO archive is 801,349 bytes, mode `0600`, SHA-256
`abc2ecb00bf38e94a734d4162e96d455b749a08588bd59439bbea63d1c6ac5f7` and has 903
PostgreSQL 17 catalog lines.

Hines Elevate was reconstructed at sort order six with four ordered May 2025
architectural GIF sources, deliberately converted by the importer to animated WebP,
and one `Hines-Elevate-.webp` record shared by listing and SEO. The visible graph has
feature groups 14/10/6, six detail blocks and six nearby places; Production-hidden
Hotel, floor-plan and related markup stays absent. The corrected dry run reported 34
Media and 30 Amenities without conflicts. Apply created seven Media, three Amenities
and one draft Property while reusing 27 Media, 27 Amenities and Gurugram; publication
promoted the three new dependencies and Property. EN desktop and JA mobile checks
verified the four-image order and localized scene alternatives, one H1, no overflow,
empty hidden sections and disabled enquiry. Its unpublish/republish cycle removed and
restored both details and every intended aggregate/sitemap consumer with no snapshot
return. The post-Hines archive is 814,542 bytes, mode `0600`, SHA-256
`232f8526c40502182ef61f02a0b8d3f4af51dc667a3ef388d3a236f25bfb5feb` and has 903
catalog lines.

Suncity Platinum Towers was reconstructed at sort order eight with the single
`Platinum-Tower-.jpg` lobby image shared by hero, listing and SEO. The visible graph
has feature groups 21/11/7, eight detail blocks and seven nearby places; the hidden
Hotel group, empty floor-plan shell and zero-size related cards remain absent. The
corrected dry run reported 39 Media and 39 Amenities without conflicts. Because all
dependencies already existed after Hines, apply created only the Property image and
draft Property while reusing 38 Media, all 39 Amenities and Gurugram; publication
promoted only the Property. EN desktop and JA 390-by-844 checks verified the single
localized H1, image alternative, groups, disabled enquiry, no overflow and no browser
errors. The focused lifecycle made both details 404 and removed Suncity from roots,
Gurugram results, one-month search and sitemap without fallback, then restored every
surface while leaving all 40 dependencies unchanged.

After all three source cutovers, the ownership boundary is 25 Payload Properties and
16 disjoint snapshot Properties, still exactly 41 identities. The final private
archive `preview-post-suncity-publication-20260828.dump` is 822,839 bytes, mode
`0600`, SHA-256
`9cf49ab29455b7993ce0187ce5e6ffdbff949db22002463f41b41d76cc745524` and has the
canonical 903-line PostgreSQL 17 catalog. A clean isolated PostgreSQL 17 restore of
that exact archive reproduced seven migrations, 467 Media, six Cities, 117
Amenities, 40 FAQs, 59 Testimonials, 25 Properties and one User; Hines, IREO and
Suncity were published at sort orders six, seven and eight. The disposable cluster
was removed. Database recovery still cannot recreate Vercel Blob objects
independently, so hosted Media replacement and deletion remain disabled.

The same read-only preflight excluded four candidates rather than weakening the
property-specific gates. DLF Park Place's seven visible floor plans are documents
for Park Heights, Park Towers and The Belaire and carry third-party branding. DLF
Belaire's seven visible floor plans have large PropTiger watermarks and DLF branding.
Emaar Digi Home's live twelve Testimonials are generic hotel/cross-property reviews
without property-specific provenance, and its source still has one hero where live
Production has eighteen. M3M Golf Estate's twelve visible hero files embed `Actual
Project Images`; several contain people, and no explicit redistribution approval is
recorded. These Properties remain snapshot-owned until approved masters,
rights/credits and content provenance resolve their blockers. Production approval
also remains separate for the included Properties' image/icon rights, Japanese
editorial reconstruction, service-apartment eligibility, claims and nearby facts;
all three enquiry actions remain explicitly disabled until a real delivery path is
implemented.

The integrated Node 24 gate passed 132 tests, source lint, strict TypeScript, the
locale audit covering 150 messages and 7,981 content values across 26 pairs and 74
localized source files, the 140-identity route audit and a 285-page production
build. The first direct-session build attempt compiled and typechecked but reached
Supabase's expected 15-session cap during parallel generation; the approved pooled
Preview connection then generated all 285 pages cleanly. Vercel CLI 54.17.1 built
the same Preview artifact locally, repeating the 132 tests, locale/route audits,
TypeScript and 285-page generation. Its compressed prebuilt upload created protected
deployment `dpl_5kqUQxWK3iPXDfG7PLpJ4HmFxymt`, Ready at
`https://ahuja-residences-website-ieyu78lv2-akshaypatelys-projects.vercel.app` with
no remote rebuild, Production flag, promotion or Production mutation.

Codex Browser verified all six hosted EN/JA detail routes and the six localized
service-apartment root, Gurugram and one-month-search aggregates. Every detail had
one localized H1, the exact first media alternative, one JSON-LD graph, no hidden
Hotel group, no horizontal overflow and a disabled submit action. Hines, IREO and
Suncity appeared once and in sort order six, seven and eight on every aggregate.
The three 390-by-844 Japanese layouts were visually reviewed and retained their
intended first media and responsive content flow. Vercel's authenticated deployment
request confirmed both locale sitemap identities for all three Properties after the
browser client blocked direct raw-XML navigation. The deployment had no error-level
runtime logs during the hosted sweep.

## Defence Colony, Vasant Vihar and 78@Gokuldham Preview batch — 2026-08-29

This three-Property batch retained the sequential remote-write boundary. Read-only
Production and dependency audits ran ahead, but the main session alone corrected
one source, captured its recovery point, imported and verified it, published it,
cut over ownership and removed its frontend source before moving to the next.
Production was never addressed. The completed slice adds no schema, runtime or
booking-provider contract; all three Properties remain enquiry-only with null
provider IDs and the explicit disabled-delivery notice.

Defence Colony Delhi was reconstructed at service-apartment sort order 16. Its
visible graph reuses the exact sixteen-image, scene-neutral La-Lagune sequence and
the already-hosted bilingual Media metadata; hero image one also supplies listing
and SEO roles. Production-hidden Hotel and related markup remains absent. The
published record exposes only Safety and Room groups 8/6, six detail blocks and five
nearby places, with no gallery, rooms, floor plans, map, FAQs, Testimonials or
reviews. The corrected dry run reported 30 Media and 14 Amenities without conflicts.
All Media, Amenities and Delhi already existed, so guarded apply and its idempotent
rerun created only the draft Property and changed no shared record.

Vasant Vihar Delhi was reconstructed at sort order 17 with the same immutable
sixteen-image shared sequence; hero image 13 supplies listing and SEO. The visible
graph has Safety and Room groups 9/6, fourteen detail blocks and four nearby places;
hidden Hotel, related and empty optional sections remain absent. The corrected dry
run reported 31 Media and 15 Amenities without conflicts. Every dependency already
existed after Defence, so apply created only the draft Property and the immediate
rerun reused the complete graph. Property-neutral alternatives are intentional:
Production itself exposes this image family on multiple serviced-apartment pages,
and relabelling shared Media for Vasant would corrupt La-Lagune and Defence.

78@Gokuldham Ahmedabad was reconstructed at sort order 19 with six ordered originals:
`facad.jpg`, `poolarea.jpg`, `1-1.jpg`, `living.jpg`, `bedroom-1.jpg` and
`kitchen.jpg`; the first image also supplies listing and SEO. Its visible graph has
Top, Safety and Room groups 9/9/6, nine detail blocks and seven nearby places, with
all optional and hidden sections empty. The corrected dry run reported 29 Media and
24 Amenities without conflicts. All 24 Amenities and 23 icon Media reused; six
Property Media, Ahmedabad and the draft Property were new. Two direct database
sessions ended at the pooler's idle boundary: the first wrote nothing and the second
retained five verified Media before disconnecting. No record was manually removed.
The established pooled, idempotent importer then reconciled that retained state,
created only the sixth Media, City and Property, and an immediate rerun reported the
entire graph unchanged. This is recorded as a recoverable interrupted-apply case,
not represented as an atomic direct-session success.

Publication promoted only each Property and any genuinely new dependency. Defence
published one Property with 15 dependencies unchanged; Vasant published one with 16
unchanged; 78@Gokuldham promoted Ahmedabad plus the Property while leaving all 24
Amenities unchanged. Anonymous English and Japanese reads then exposed the exact
media and relationship counts. Only after those checks, the three identities were
added to the ownership manifest and exactly their generated facts, paired detail
records, service-apartment listing rows and paired listing copy were physically
deleted. None had a frontend booking mapping. The resulting boundary is 28 Payload
Properties and 13 disjoint snapshot Properties, still exactly 41 identities.

The integrated Node 24 gate passed all 137 tests, full source lint, strict
TypeScript, the locale audit covering 150 messages and 7,783 content values across
26 pairs and 74 localized files, the 140-identity route audit and a 285-page
production build. Generated Vercel output from an earlier run was moved intact to a
private temporary location before lint, preventing generated JavaScript from being
misreported as source. Vercel CLI 54.17.1 then built the same Preview artifact
locally, repeating the complete prebuild gate and all 285 pages. Its compressed
prebuilt upload created protected Preview deployment
`dpl_FYkds297vqx8K9MeWNLxmNpJGfbu`, Ready at
`https://ahuja-residences-website-nw39n2eu0-akshaypatelys-projects.vercel.app`,
without a remote rebuild, Production flag, promotion or Production mutation.

Codex Browser verified all six protected EN/JA detail routes. The English desktop
and Japanese 390-by-844 pages had one localized H1, exact initial media alternative,
one JSON-LD graph, disabled enquiry, no horizontal overflow and the intended visible
groups; multi-image controls advanced Defence and 78@Gokuldham in audited order.
Both locale service-apartment roots retained global positions 16, 17 and 19. Delhi
and Ahmedabad archives, property searches, the homepage signature-apartment
carousel and all six sitemap identities contained exactly the intended records.
Authenticated Vercel requests supplied raw-sitemap evidence after the browser client
correctly blocked direct XML navigation. The hosted sweep produced no error-level
runtime logs.

Each Property then passed a reversible no-fallback lifecycle in its own fresh
deployment-scoped local cache namespace against the exact Preview database. While
unpublished, both localized detail routes returned 404 and the Property disappeared
from both roots, its city archives, property searches, both homepages and the dynamic
sitemap; no deleted snapshot record returned. Codex Browser directly confirmed the
404/empty-H1 state and zero card links on the service-apartment root. Republish
promoted only the Property, left Defence's 15, Vasant's 16 and 78@Gokuldham's 25
dependencies unchanged, and restored every checked consumer on the first clean read.
The initial `next start` Defence check intentionally demonstrated that the existing
prebuilt output retained its published prerender; it was not accepted as lifecycle
evidence. Fresh development/generated-cache namespaces supplied the authoritative
state transitions, matching the established lifecycle method.

The authoritative final Preview state is seven migrations, 473 Media, seven Cities,
117 Amenities, 40 FAQs, 59 Testimonials, 28 Properties and one User. The final
public-schema-only archive
`preview-post-defence-vasant-gokuldham-lifecycle-20260829.dump` is 851,096 bytes,
mode `0600`, SHA-256
`72142b3ca3f537d36397ad16e2861afab8a3793f61b9c650e4b4a908c0fecfbb` and has the
canonical 903 nonblank PostgreSQL 17 catalog lines. A clean isolated PostgreSQL 17
restore reproduced the exact collection counts, all three published sort orders and
relationship groups 8/6/16, 9/6/16 and 9/9/6/6 respectively; the disposable cluster
was removed. An earlier full-cluster dump that omitted the public-schema selector was
preserved with an `.invalid.dump` suffix and never treated as a checkpoint.

Read-only preflight continued to reject rather than weaken property-specific gates.
DLF Primus contradicts its structured Fitness Centre with copy stating there is no
gym. Central Park Belgravia's required hero/listing/SEO/home image embeds a third-party
Central Park wordmark. Emaar MGF The Villas conflicts on Delhi versus Gurugram,
`Vilas` versus `Villas`, and an incomplete nearby identity. Kalhar/Kalhaar conflicts
on canonical name, school-distance claims, map ownership, shared Japanese Amenity
hashes and four required noncentral hero focal positions. These remain snapshot-owned.
ONE49 Ahmedabad and Shanti Niketan are eligible next only after their locked source
corrections and fresh per-Property recovery points. Production approval remains
separate for the migrated Properties' shared-photo applicability, image/icon rights,
facts, Japanese editorial reconstruction and enquiry delivery. Database recovery
still cannot recreate Blob objects independently, so hosted Media replacement and
deletion remain disabled.

## ONE49 Ahmedabad, Shanti Niketan and The Crest Velachery Preview batch — 2026-08-29

This three-Property batch kept Preview writes sequential. Each Property received a
fresh private recovery point, guarded one-slug import, hosted-Media verification,
idempotent rerun, dependency publication, bilingual direct and aggregate QA,
no-fallback lifecycle, and frontend ownership cutover before the next Property was
written. Production was never addressed. All three remain enquiry-only with null
provider IDs and the explicit disabled-delivery notice.

ONE49 Ahmedabad was reconstructed at service-apartment sort order 21. The visible
hero is the exact three-image road, sky-deck and pool rendering sequence, with the
road original shared by hero, listing and SEO. Its visible feature groups are
5/12/6, followed by eight detail blocks and four nearby groups containing seven
places; hidden Hotel, floor-plan and related markup remains absent. Both Japanese
Power Backup relationships were normalized to the immutable shared value before
import. The corrected dry run reported 25 distinct Media and 23 Amenities without
conflicts. Apply created four Media, one Amenity and the draft Property while
reusing 21 Media, 22 Amenities and Ahmedabad; publication promoted the new Amenity
and Property while leaving the other 23 dependencies unchanged. The post-lifecycle
archive `preview-post-one49-lifecycle-20260829.dump` is 860,759 bytes, mode `0600`,
has SHA-256
`d3288dcdf9a13f806503a16901bc8067beed1d7a45f8c44073030bdb9866f855`, and its
isolated restore reproduced seven migrations, 477 Media, seven Cities, 118
Amenities, 40 FAQs, 59 Testimonials, 29 Properties and one User.

Shanti Niketan Delhi was reconstructed at sort order 22 with the exact sixteen
scene-neutral images already shared by La-Lagune and Defence Colony. Those immutable
bilingual Media records were reused without metadata changes; a separate
`Copy-of-DSC01219-1-scaled.jpg` record supplies listing and SEO. The visible graph
contains Hotel, Safety and Room groups 1/9/6, nine detail blocks and four nearby
places, with empty optional and hidden related sections omitted. The corrected dry
run reported 33 distinct Media and 16 Amenities without conflicts. Apply created
only the listing/SEO Media and draft Property, reusing the other 32 Media, all 16
Amenities and Delhi. Publication promoted only the Property and left all 17
dependencies unchanged. The post-lifecycle archive
`preview-post-shanti-lifecycle-20260829.dump` is 859,315 bytes, mode `0600`, has
SHA-256 `d9c8f05a00b212d5613ccbb5216ccdd3a68842ebf3cc56a5b340561922db2c13`, and its
isolated restore reproduced seven migrations, 478 Media, seven Cities, 118
Amenities, 40 FAQs, 59 Testimonials, 30 Properties and one User.

The Crest – Velachery, Chennai was reconstructed at sort order 24 with five ordered
originals: `Banner.jpg`, `CrestTowers.jpeg`, `Picture2.jpg`, `Picture5.jpg` and
`Picture6.jpg`; `Banner.jpg` also supplies listing and SEO. The visible graph has
Top, Safety and Room groups 13/11/7, ten detail blocks and six nearby places, with
gallery, rooms, floor plans, FAQs, Testimonials, map, reviews and related cards
empty. Japanese shared labels were normalized without mutating existing records.
The corrected dry run reported 35 distinct Media and 31 Amenities without conflicts.
A first apply ended at a transient database socket boundary before any write; the
guarded retry created ten Media, six Amenities and the draft Property while reusing
25 Media, 25 Amenities and Chennai, and the immediate rerun reported the complete
graph unchanged. Publication promoted the six new Amenities and Property, leaving
26 dependencies unchanged. All three cutovers then removed exactly their generated
facts, paired detail records, service-apartment listing rows and paired listing copy
after published proof, producing 31 Payload Properties and 10 disjoint snapshot
Properties, still exactly 41 identities.

Each Property passed a reversible no-fallback lifecycle against a fresh
deployment-scoped cache namespace. While unpublished, both localized details
returned 404 and the card disappeared from service-apartment roots, its city
archive, one-month search, homepage where curated, and dynamic sitemap; deleted
snapshot content never returned. Republish promoted only the Property, retained all
dependencies unchanged and restored every intended consumer on the first fresh
read.

The integrated Node 24 gate passed all 140 tests, full source lint, strict
TypeScript, the locale audit covering 150 messages and 7,567 content values across
26 pairs and 74 localized files, the 140-identity route audit and a 285-page
production build. Supabase's direct-session 15-connection limit rejected parallel
static generation at 13 and three workers; the same direct binding passed all 285
pages with the build constrained to one worker. Vercel CLI repeated the tests,
audits, typecheck and 285-page build for the prebuilt artifact.

The first protected upload, deployment `dpl_CUudJK5UdVVZeLmExzWuQVRzCnnZ`, reached
Ready but dynamic listing routes returned 500 because the macOS-built function
bundle lacked Sharp's Linux ARM64 runtime. This was a deployment-packaging failure,
not a content or database failure. A temporary pnpm cross-platform build setting
installed the lockfile-pinned Linux ARM64 Sharp and libvips optional packages for
artifact assembly; the setting was removed before commit and neither workspace nor
lockfile retains a dependency change. The corrected compressed prebuilt upload
created protected Preview deployment `dpl_3poqN6KBE6MjXEDjqDM8Qta4Cfe7`, Ready at
`https://ahuja-residences-website-m4clpbvkr-akshaypatelys-projects.vercel.app`
without remote rebuild, Production flag, promotion or Production mutation.

Codex Browser verified all six protected EN/JA detail routes at English desktop and
Japanese 390-by-844 viewports. Each page had one localized H1, exact initial image
alternative, one JSON-LD graph, accessible manual image advancement, disabled
enquiry and no horizontal overflow. Both localized service-apartment roots and the
Ahmedabad, Delhi and Chennai archives contained the intended Property once; paired
one-month searches did the same. The homepage carousel retained Shanti and The Crest
and exposed ONE49 on its next page in both locales. Authenticated deployment reads
confirmed all six sitemap identities after the browser client declined raw XML.
The corrected deployment produced no error-level runtime logs during the sweep.

The final public-schema-only archive
`preview-post-one49-shanti-crest-lifecycle-20260829.dump` is 872,315 bytes, mode
`0600`, has SHA-256
`a5f3a2fec3437ca56121e4f9d2a74528c97ddfb8106590336c66f982763a3d60`, and contains
903 nonblank PostgreSQL 17 catalog entries. A clean isolated PostgreSQL 17 restore
reproduced seven migrations, 488 Media, seven Cities, 124 Amenities, 40 FAQs, 59
Testimonials, 31 Properties and one User. ONE49, Shanti and The Crest restored as
published at sort orders 21, 22 and 24 with hero counts 3/16/5 and feature groups
5/12/6, 1/9/6 and 13/11/7. The disposable cluster was stopped and removed. Database
recovery still cannot recreate Vercel Blob objects independently, so hosted Media
replacement and deletion remain disabled.

Read-only preflight continued to reject rather than weaken property-specific gates.
Anand Niketan's visible About opening paragraph is Golf Links content, so it remains
snapshot-owned until the property-specific copy is approved. Earlier recorded
Belgravia, Emaar MGF The Villas and Kalhar/Kalhaar blockers also remain. For
the migrated batch, Production approval is still separate for media rights and
credits, cross-property photo applicability, rendering disclosure, factual and
nearby claims, Japanese editorial reconstruction and enquiry delivery.

## DLF Primus Preview migration — 2026-08-29

DLF Primus became eligible after a property-operated source resolved Production's
internal gym contradiction. The Primus Resident Condominium Association identifies
its clubhouse Gymnasium and publishes a dedicated `GYM` intercom extension 4018;
its terms identify the association as the site's operator. The narrow reconstruction
therefore retained the structured Fitness Centre and removed only the contradictory
terminal denial that there is no gym or sufficient green space. It also corrected
the copied DLF Park Place heading to DLF The Primus in both locales, removed the
globally hidden one-row Hotel Amenities group, normalized both Japanese Power Backup
labels to immutable published dependencies and reused original `DLF-Primus.jpg` for
hero, listing and SEO. The source remains enquiry-only with null provider IDs.
Property-operation evidence: `https://www.primuscondo.in/RWA.aspx`,
`https://www.primuscondo.in/ImportantNo.aspx` and
`https://www.primuscondo.in/terms-of-use.html`.

The private pre-write public-schema archive
`preview-pre-primus-20260829.dump` is 881,307 bytes, mode `0600`, has SHA-256
`9e1caad06b66597a98b0e805711079cf122bd9dae5037565fff695f9724b0805`, contains
903 nonblank PostgreSQL 17 catalog entries and restored in isolation to seven
migrations, 488 Media, seven Cities, 124 Amenities, 40 FAQs, 59 Testimonials, 31
Properties and one User. A broader first dump was rejected before the write because
it did not preserve the established public-schema scope.

The corrected dry run reported one Property, Gurugram, 38 Amenities and 38 distinct
Media with role counts 38 Amenity, one hero, one listing and one SEO relationship;
there were no conflicts, deletes or publications. Apply created only the original
hero Media and draft Property, reused 37 Media, all 38 Amenities and Gurugram, and
verified all 38 deliveries. The immediate rerun reported the complete graph
unchanged. Publication promoted only the Property and left all 39 dependencies
unchanged. Anonymous reads exposed no draft. Frontend ownership then removed only
the Primus generated facts, paired detail records, service-apartment listing row and
paired listing copy; the final seam is 32 CMS-owned plus nine snapshot Properties,
still 41 exact and disjoint identities.

Codex Browser verified the published English desktop and Japanese 390-by-844 detail
pages against Preview: one localized H1, exact localized hero alternative, feature
groups 20/11/7, the corrected heading, Fitness Centre without the gym denial, both
canonical Japanese Power Backup labels, seven detail blocks, four nearby rows, one
JSON-LD graph, disabled enquiry submission and no horizontal overflow. Both details,
the service-apartment root, Gurugram archive, Japanese one-month search and dynamic
sitemap contained Primus once; the homepage intentionally contained none.

The focused no-fallback lifecycle used fresh deployment-scoped cache identities.
While unpublished, both localized details returned 404 and Primus disappeared from
the service-apartment root, Gurugram archive, Japanese one-month search and sitemap,
without snapshot restoration; the homepage remained unchanged. Republish promoted
only the Property, retained all 39 dependencies and restored every consumer on the
first fresh read.

The Node 24 batch gate passed 141 tests, full source lint, strict TypeScript, the
locale audit covering 150 messages and 7,491 content values across 26 pairs and 74
localized source files, the 140-identity route audit and a 285-page production
build. Vercel CLI repeated the tests, audits, typecheck and all 285 pages in the
prebuilt artifact. The locally verified compressed upload created protected Preview
deployment `dpl_FeCA4TtAj8L4BhtBBnchmNnTPnBD`, Ready at
`https://ahuja-residences-website-jc2exojp6-akshaypatelys-projects.vercel.app`
without a remote rebuild, Production flag, promotion or Production mutation.
Hosted detail and aggregate checks passed, authenticated requests confirmed both
canonical sitemap locations exactly once, and the runtime sweep produced no
error-level logs.

The final public-schema archive `preview-post-primus-lifecycle-20260829.dump` is
887,841 bytes, mode `0600`, has SHA-256
`4723aeb18b88c3957005146e905a9ec8458a652f1ebcbd2c338283371f1ec3a6` and the
canonical 903 nonblank catalog lines. A clean isolated PostgreSQL 17 restore
reproduced seven migrations, 489 Media, seven Cities, 124 Amenities, 40 FAQs, 59
Testimonials, 32 Properties and one User; Primus restored published at sort order
nine with feature groups 20/11/7 and one hero relationship. Database recovery still
cannot recreate Blob objects independently, so hosted Media replacement and deletion
remain disabled. Production approval remains separate for photo/icon rights and
credits, project inventory and operating facts, nearby distances, Japanese editorial
copy and enquiry delivery.

## Anand Niketan and Emaar Digi Home Preview batch — 2026-08-29

Anand Niketan became eligible through a narrow removal rather than invented copy.
Production's opening paragraph and captured summary described Golf Links, Delhi Golf
Course and the Lutyens bungalow zone. The reconstruction removed that visible block
and reused the page's own already-published Local Culture paragraph as the
structured-data-only summary in both locales. It expanded the stale single hero to
the sixteen exact Production images already hosted for La Lagune, retained their
immutable scene-only bilingual Media alternatives, normalized seven shared Japanese
Amenity labels, and reused the original `Copy-of-DSC00825-1-scaled.jpg` for listing
and SEO. The visible graph is Hotel 1, Safety 8 and Room 6 Amenities, eight detail
blocks and four nearby rows, with no optional room, floor-plan, FAQ, Testimonial,
map, review or related content.

Anand's corrected dry run reported one Property, Delhi, 15 Amenities and 31 distinct
Media with role counts 15 Amenity, 16 hero, one listing and one SEO relationship and
no conflicts. Apply created only the listing/SEO Media and draft Property, reused the
other 30 Media, all 15 Amenities and Delhi, and the immediate rerun reported the
complete graph unchanged. Publication promoted only Anand and left all 16
dependencies unchanged. The ownership cutover removed exactly the generated facts,
paired detail records, service-apartment listing row and paired listing copy.

Protected Preview deployment `dpl_2NSgoSWS9UTgzTTztR1Uv24rHSdR` reached Ready.
Codex Browser verified English desktop and Japanese 390-by-844 details, exact hero
delivery, localized copy and metadata, service-apartment roots, Delhi archive,
search, homepage placement, sitemap and disabled enquiry state. A fresh
deployment-scoped unpublish made both details 404 and removed Anand from every
aggregate, homepage and sitemap without snapshot fallback; republish restored all
consumers on the first clean read. The final Anand archive
`preview-post-anand-lifecycle-20260829.dump` is 893,369 bytes, mode `0600`, has
SHA-256 `afd97c3efefd81e0abe4998abedc7f25eca1b56e93e088ac3f6da327605abffa`
and 903 PostgreSQL 17 catalog entries. Its isolated restore reproduced seven
migrations, 490 Media, seven Cities, 124 Amenities, 40 FAQs, 59 Testimonials, 33
Properties and one User, with Anand published at sort order 23.

Emaar Digi Home also used a deterministic correction. Fresh Production evidence
locked eighteen ordered hero originals rather than the stale single-image source.
The reconstruction added exact scene-specific bilingual alternatives, normalized
listing and SEO to original `Emaar-Digi-Homes.jpg`, removed the globally hidden
Hotel group, retained visible Amenity groups 11/10/6, normalized four shared
Japanese labels, replaced the copied DLF Park Place heading, and removed booking and
best-rate wording while enquiry delivery remains disabled. All twelve visible
Testimonials were omitted: they had no Emaar-specific review destination or quote,
were duplicated on unrelated Properties, and explicitly described hotels, room
upgrades, chefs, DLF Square and Cyber Hub. Creating Emaar-attributed Testimonial
records from that template leakage would have manufactured provenance.

Emaar's corrected dry run reported one Property, Gurugram, 27 Amenities and 45
distinct Media with role counts 27 Amenity, 18 hero, one listing and one SEO
relationship, zero Testimonials and no conflicts. Apply created 19 Media and the
draft Property, reused 26 Media, all 27 Amenities and Gurugram, and the immediate
rerun was unchanged. Publication promoted only the Property and left all 28
dependencies unchanged. Anonymous reads exposed no draft. The two source cutovers
leave 34 CMS-owned and seven disjoint snapshot Properties, still exactly 41
identities.

Codex Browser verified the protected English desktop and Japanese 390-by-844 Emaar
details: one localized H1, the exact eighteen-image order and manual wrap, all paired
scene alternatives, the portrait eighth image without overflow, groups 11/10/6, no
Hotel or Testimonial section, corrected heading and metadata, one JSON-LD graph and
disabled enquiry submission. Both localized roots, Gurugram archives and searches
contained one Emaar card, the homepage intentionally contained none, and the sitemap
contained the two canonical detail locations. The focused lifecycle used fresh
deployment-scoped cache identities: while unpublished both details returned 404 and
every aggregate and sitemap omitted Emaar; republish promoted only the Property,
retained all 28 dependencies and restored every consumer on the first clean read.

The integrated Node 24 batch gate passed all 143 tests, full source lint, strict
TypeScript, the locale audit covering 150 messages and 7,343 content values across
26 pairs and 74 localized source files, the 140-identity route audit and a 285-page
production build. Vercel's free-plan file-upload limit rejected the verified prebuilt
artifact and ordinary source upload, so the same reviewed tree was uploaded as the
supported compressed source archive. Protected Preview deployment
`dpl_9APXphM34pTWSA3DZssgidh7iXJd` reached Ready at
`https://ahuja-residences-website-ug94yhnm3-akshaypatelys-projects.vercel.app`;
its remote build repeated the complete 143-test/audit/typecheck/build gate. Hosted
detail and aggregate checks passed, authenticated sitemap reads found both Emaar
locations, and no error or fatal runtime logs were recorded. No Production flag,
promotion or Production mutation occurred.

The final public-schema archive `preview-post-emaar-lifecycle-20260829.dump` is
904,115 bytes, mode `0600`, has SHA-256
`c28cd41251cccc346656d52d680b185a75552de8b1f6d75bb3fd65da9b5f8eb4` and 903
PostgreSQL 17 catalog entries. A clean isolated restore reproduced seven migrations,
509 Media, seven Cities, 124 Amenities, 40 FAQs, 59 Testimonials, 34 Properties and
one User; Emaar restored published at sort order five. Database recovery still
cannot recreate Blob objects independently, so hosted Media replacement and deletion
remain disabled.

## Snapshot Property decision ledger before Kalhaar and The Vilas — 2026-08-29

After the Anand Niketan and Emaar Digi Home cutovers, the frontend snapshot contains exactly seven
service apartments and no Hotels. Each remains behind a concrete correctness or
media gate:

- `central-park`: Production visibly renders three Square Yards-watermarked floor
  plans. Migration needs clean licensed replacements or explicit approval to omit
  the visible section.
- `dlf-park-place`: six visible documents are valid Park Heights or Park Towers
  components of DLF Park Place but carry ABC Realty branding with no licensed clean
  masters. The seventh is an unrelated The Belaire/CommonFloor plan. Migration needs
  clean licensed masters for the six and an explicit replacement or removal outcome
  for the seventh.
- `dlf-belaire-sector-54-gurugram`: all seven visible floor plans have large
  PropTiger watermarks and DLF branding. Clean masters or explicit redistribution
  approval are required; silently dropping the visible section is not parity.
- `m3m-golf-estate`: all twelve visible hero originals embed `Actual Project Images`;
  several include people. Explicit redistribution, credit and publicity clearance,
  or clean approved masters, is required before Blob upload.
- `belgravia-central-park-ii`: the required hero, listing, SEO and homepage original
  has a baked-in Central Park wordmark. A clean approved master or explicit durable
  redistribution and brand-use approval is required.
- `emaar-mgf-the-villas-dlf-phase-2-sector-25-gurugram`: visible content conflicts on
  Delhi versus Gurugram, the entrance sign says `THE VILAS` while the identity says
  `The Villas`, and the final nearby identity is incomplete as `DLF City Phase`.
  Canonical geography, name and nearby-row decisions are required.
- `kalhar-blues-greens-ahmedabad`: the official identity uses `Kalhaar` while the
  public page uses `Kalhar`; a school group labelled within seven kilometres contains
  18.6, 35 and 26-kilometre rows; the map handoff and seven shared Japanese Amenity
  values need approved outcomes; and four hero images require noncentral focal
  positions not represented by the current shared Media contract.

This ledger is an approval and clean-master queue, not permission to weaken
property-specific correctness. Preview import, publication, ownership cutover and
source deletion remain disabled for each slug until its named exit criteria are
satisfied. At that point, the restored 34-Property post-Emaar checkpoint was the
recovery baseline for the next eligible write.

## Kalhaar Blues & Greens Preview migration — 2026-08-29

Kalhaar became eligible through bounded source correction and one small shared
content contract. The official Navratna developer page establishes the `Kalhaar`
spelling, Bopal–Sanand Road Ahmedabad location, nearly 500-acre/700-villa community
and 18-hole golf course. The migrated route and slug stay unchanged. The false
`within 7 km` qualifier was removed from the school group while the three published
18.6, 35 and 26-kilometre values remain explicit Production-approval debt. The
current public Google Maps short destination is retained as a validated external
link, not weakened into an arbitrary iframe source.

The corrected graph contains one Property, existing Ahmedabad, twelve existing
Amenities in visible groups 1/6/5, six ordered hero originals, one listing/SEO
original, eight detail blocks, surroundings groups 3/1/2/1 and enquiry-only action.
It contains no rooms, gallery, floor plans, FAQs, Testimonials, reviews or related
cards. The six hero crop positions are `50/50, 50/50, 0/50, 0/50, 0/50, 0/50`.
Because the crop is a Property presentation decision, the new ordered
`heroImageFocalPoints` rows override the reusable Media default without mutating
shared Media metadata. The map validator accepts only approved HTTPS Google hosts;
true embed URLs render in an iframe and `maps.app.goo.gl` destinations render as an
accessible external link.

The additive migration `20260829_084538_property_hero_focal_points` applied to the
exact Preview database, increasing the migration count to eight. The corrected dry
run reported one Property, one City, twelve Amenities and eighteen distinct Media
with role counts twelve Amenity, six hero, one listing and one SEO relationship and
no conflicts, deletes or publications. The first guarded apply created the six
property Media and draft Property and reused all twelve icon Media, Amenities and
Ahmedabad. Its verification exposed that Payload normalized Media-level focal zero
to the default fifty. No Blob or database artifact was deleted: the six exact hosted
files remained referenced, import version two moved crop ownership to the Property
relationships, and the guarded rerun reconciled the draft. The immediate subsequent
run reported all eighteen Media, twelve Amenities, City and Property unchanged, and
all hosted Media deliveries passed. Publication promoted only the Property and left
all thirteen versioned dependencies unchanged. Anonymous draft reads remained
empty.

The ownership cutover then added only `kalhar-blues-greens-ahmedabad` and physically
removed exactly its generated facts, paired detail records, service-apartment
listing row and paired listing copy. It never had a frontend booking record. The
resulting seam is 35 CMS-owned and six snapshot Properties, still 41 exact and
disjoint identities; the homepage featured identity and both indexed routes remain
intact.

The shared-contract gate passed 149 Node 24 tests, full source lint, strict
TypeScript, the locale audit covering 151 messages and 7,283 content values across
26 pairs and 74 localized files, the 140-identity route audit and a 285-page
production build. The first build using the direct Preview database URL exhausted
Supabase's direct-session client limit; the authoritative rerun used its intended
pooled build URL and passed. Vercel CLI then rebuilt the exact prebuilt artifact,
repeating the complete tests, audits, typecheck and 285-page build. The ordinary
per-file upload hit Vercel's 5,000-file API limit without creating a deployment. The
same verified output uploaded successfully as one supported `tgz` archive. Protected
Preview deployment `dpl_9EkMketzi9WvGoWJRSnMhnRWYzxn` reached Ready at
`https://ahuja-residences-website-dsabpgdp3-akshaypatelys-projects.vercel.app`; no
Production flag, promotion or Production mutation occurred.

Codex Browser verified English desktop and Japanese 390-by-844 detail pages: one
localized H1, the exact six-image order and manual wrap, scene-specific alternatives,
the four left-anchored crops without horizontal overflow, groups 1/6/5, eight detail
blocks, surroundings 3/1/2/1, the exact map destination and disabled enquiry state.
Both locale service-apartment roots, Ahmedabad archives, month searches and the
homepage signature carousel contained Kalhaar once. Authenticated Vercel sitemap
reads contained both canonical locations, and the hosted sweep produced no
error-level or 5xx runtime logs.

The deployed prebuilt output correctly retained its published prerender after the
database was changed and was not accepted as lifecycle evidence. The focused
no-fallback lifecycle instead used a fresh deployment-scoped local cache identity
against the exact Preview database. While unpublished, both detail routes returned
HTTP 404 and Kalhaar disappeared from both roots, both Ahmedabad archives, both
month searches, both homepage carousels and the dynamic sitemap without restoring
the deleted snapshot. Republish promoted only the Property, kept all thirteen
dependencies unchanged and restored every consumer on the first fresh-cache read.

The authoritative post-lifecycle state is eight migrations, 515 Media, seven
Cities, 124 Amenities, 40 FAQs, 59 Testimonials, 35 Properties and one User. The
fresh public-schema archive
`preview-post-kalhaar-lifecycle-20260829.dump` is 921,350 bytes, mode `0600`, has
SHA-256 `6d5f5eba4c5439ba3f64be3267dd59cf37d76102f490853dcd7ea022ebaded6c`
and 904 PostgreSQL 17 catalog entries. A disposable loopback-only PostgreSQL 17
restore reproduced the exact collection counts, Kalhaar published at sort order 20
and all six focal rows in order, then removed only the temporary cluster.

This completes Kalhaar for isolated Preview, not Production. Durable rights and
credit remain required for its six property photos and icons. The acreage, travel
time, offered-villa and service claims, amenities, every nearby value and enquiry
delivery still need owner verification. PostgreSQL recovery still does not recreate
Blob objects independently, so hosted Media replacement and deletion remain
disabled.

## Emaar MGF The Vilas Preview migration — 2026-08-29

The remaining Emaar ambiguity had a bounded first-party resolution. The current MGF
project page identifies `The Vilas` in Sector 25, Gurugram/Gurgaon and describes a
mix of villas and apartment towers with Mediterranean and Andalusian architecture,
a clubhouse, swimming pool, gymnasium, parking, security and recreation. Preview
uses that display identity and Gurugram location while preserving the indexed public
slug and route. It omits the Production source's terminal `DLF City Phase` nearby
row because the label is incomplete and no phase can be inferred safely. The
unsupported 35-unit, 3,500–5,978-square-foot and 2/3 BHK statements were removed
instead of becoming guest or machine-readable claims.

The corrected graph contains one Property, existing Gurugram, 29 existing Amenities
in visible groups 1/9/12/7, eleven ordered hero originals, one separate listing/SEO
original, six detail blocks, nearby groups 3/5/2 and enquiry-only action. It contains
no gallery, rooms, floor plans, FAQs, Testimonials, map, reviews or related cards.
The corrected dry run reported 39 distinct Media with role counts 29 Amenity, eleven
hero, one listing and one SEO relationship, one City and one Property, with no
conflicts, deletes or publications. The pre-write public-schema archive
`preview-pre-emaar-vilas-20260829.dump` is 911,793 bytes, mode `0600`, has SHA-256
`81d724442aa1be4075858ee24aa4c266395e1d2a900b8219496538864091daf1`
and 904 PostgreSQL 17 catalog entries.

The guarded apply created twelve property Media and the draft Property, reused all
27 icon Media, 29 Amenities and Gurugram, and updated or deleted nothing. All 39
public Media deliveries passed, anonymous published reads remained empty and the
immediate rerun reported every selected record unchanged. Publication promoted only
the Property and left all 30 versioned dependencies unchanged. The ownership cutover
then added only `emaar-mgf-the-villas-dlf-phase-2-sector-25-gurugram` and physically
removed exactly its generated facts, paired detail records, service-apartment
listing row and paired listing copy. It never had a frontend booking record or
homepage image override. The resulting seam is 36 CMS-owned and five snapshot
Properties, still 41 exact and disjoint identities; both indexed routes and the
homepage featured identity remain intact.

The complete prebuilt gate passed 150 Node 24 tests, full source lint, strict
TypeScript, the locale audit covering 151 messages and 7,201 content values across
26 pairs and 74 localized files, the 140-identity route audit and a 285-page
production build. Vercel CLI
54.17.1 uploaded the exact verified output as one supported `tgz` archive. Protected
Preview deployment `dpl_AmwUviSaVjHaVLMUjUjCe7mZXAeG` reached Ready at
`https://ahuja-residences-website-amiuh8a62-akshaypatelys-projects.vercel.app`;
no Production flag, promotion or Production mutation occurred.

Codex Browser verified English desktop and Japanese 390-by-844 detail pages with
the localized `The Vilas` identity, one H1, the eleven-image hero and no visible
layout spill. Authenticated protected reads confirmed both details, both
service-apartment roots, the Gurugram archive, property search, homepage and dynamic
sitemap. The roots preserve Vasant Vihar sort 17, The Vilas sort 18 and 78@Gokuldham
sort 19. The detail output contains neither the stale Delhi assertion nor the
incomplete nearby row, and the hosted sweep produced no error-level runtime logs.

The deployed prebuilt output correctly retained its published prerender after the
database changed and was not accepted as lifecycle evidence. The authoritative
focused lifecycle used fresh deployment-scoped local cache identities against the
exact Preview database. While unpublished, both localized detail routes returned
HTTP 404 and The Vilas disappeared from both roots, the Gurugram archive, property
search, homepage and sitemap without restoring the deleted snapshot. Republish
promoted only the Property, left all 30 dependencies unchanged and restored every
consumer on the first fresh-cache read. A first generated-cache attempt produced a
local JSON parse fault on home/search and was explicitly rejected; moving that
generated output aside and repeating the complete unpublished and republished reads
produced only the expected 404/200 states.

The authoritative post-lifecycle state is eight migrations, 527 Media, seven Cities,
124 Amenities, 40 FAQs, 59 Testimonials, 36 Properties and one User. The fresh
public-schema archive `preview-post-emaar-vilas-lifecycle-20260829.dump` is 920,687
bytes, mode `0600`, has SHA-256
`9f8291b338d7de9c6e15714918965aef4f601cde84526a62ccc85f606139bd0b`
and 904 PostgreSQL 17 catalog entries. The immediately prior post-Kalhaar archive
remains the latest isolated PostgreSQL 17 restore and batch-boundary proof; this
one-Property batch did not change the schema.

This completes The Vilas for isolated Preview, not Production. Durable rights and
credit remain required for twelve property photos and 27 icon candidates. Owner
verification remains required for all 29 visible Amenities, ten retained nearby
distances, the official MGF-supported descriptive claims, the offered-stay scope and
enquiry delivery. PostgreSQL recovery still does not recreate Blob objects
independently, so hosted Media replacement and deletion remain disabled.

## Final five Property batch — 2026-08-29

The user approved the complete current-Production media and document set for the
isolated Preview reconstruction, including the visible branded and watermarked floor
plans and marked project photography. The import retained everything visibly used by
Production while excluding hidden template galleries and related-card shells,
resized derivatives, duplicate source URLs and obsolete media. The five locked
graphs are Central Park (31 hero positions, three floor plans), DLF Park Place (seven
heroes, seven floor plans, five FAQs, twelve Testimonials), DLF Belaire (seven
heroes, seven floor plans, five FAQs, twelve Testimonials), M3M Golf Estate (twelve
heroes) and Central Park Belgravia (six heroes). All listing and SEO relationships
reuse their audited originals.

Each Property received a fresh mode-`0600` pre-write archive, corrected dry run,
guarded apply, hosted-media delivery check, idempotent rerun, dependency-first
publication and exact source cutover. Fresh deployment-scoped lifecycle reads proved
that unpublishing made both localized details return 404 and removed each card from
its applicable roots, city archive, search, homepage and sitemap without restoring
snapshot data; republishing restored every consumer while leaving published
dependencies unchanged. The frontend facts, paired detail and listing sources and
booking snapshot are now empty; all 41 identities are CMS-owned and disjoint.

The complete boundary gate passed 155 Node 24 tests, lint, strict TypeScript, the
151-message/6,719-value locale audit, the 140-route audit and a 285-page production
build. The first local prebuilt uploads exposed that Vercel's ARM64 functions lacked
the native Sharp runtime traced only for Linux x64. The final build installs and
traces the ARM64 Sharp binary and libvips without retaining temporary credentials or
generated artifacts. Its ordinary per-file upload hit the free upload-count limit;
the same verified output succeeded as one supported `tgz` archive. Protected Preview
deployment `dpl_HAtqP28GJnDNURatBwhdwGdPJRi3` reached Ready at
`https://ahuja-residences-website-1l75ux8op-akshaypatelys-projects.vercel.app`.
No Production flag, promotion or Production mutation occurred.

Codex Browser verified all five English desktop and Japanese 390-by-844 details:
one localized H1, exact hero totals, feature-group counts, visible floor plans and
FAQs, zero broken images and no horizontal overflow. Both service-apartment roots,
both Gurugram archives and both searches contained every final Property; only
Belgravia appeared in the configured homepage carousel. Authenticated sitemap reads
contained the ten canonical EN/JA locations. The shared dynamic routes returned 200
after the ARM64 fix, and the final deployment produced no error-level or HTTP-500
runtime logs.

The authoritative post-lifecycle state is eight migrations, 596 Media, seven Cities,
127 Amenities, 50 FAQs, 83 Testimonials, 41 Properties and one User. The final
public-schema archive `preview-post-final-five-lifecycle-20260829.dump` is 998,739
bytes, mode `0600`, has SHA-256
`ddd2e4bba03f32329e217dff8d5166e3b1e6a3851e780106a5d9a597eb0614f2` and 904
PostgreSQL 17 catalog entries. A disposable loopback-only PostgreSQL 17 restore
reproduced those exact counts and the five published sort orders 2, 3, 4, 13 and 15,
then removed only the temporary cluster.

This closes the Property migration for isolated Preview, not Production. The
recorded rights, credit, factual, Japanese editorial and enquiry-delivery approvals
remain open, as does independent Blob recovery. The next separately reviewed code
cleanup removes the empty snapshot/ownership bridge and migration-only importer
surfaces without changing indexed routes or publication behavior.

## Post-migration Property bridge cleanup — 2026-08-29

The separately reviewed cleanup removes the now-empty frontend Property facts,
paired detail JSON, listing arrays, homepage image map, localizer, ownership manifest,
importer, publication CLI and Preview import-target helper. Published Payload is now
the sole content and visibility source for Property detail, listing, search, homepage,
related-card and sitemap consumers. The checked-in public-route manifest remains the
sole stable inventory of the 41 indexed Property identities, and the Property identity
hook now protects every persisted record rather than consulting a migration allowlist.
The provider booking URL builder, localized archive/city/search copy, all Payload
migrations, draft Preview access, revalidation hooks, import provenance and protected
Media storage guards remain because they are permanent product or recovery contracts.

The cleanup deletes 5,432 lines while adding only the route-registry and CMS-only
plumbing needed to preserve those contracts. It does not retain a compatibility
fallback, a migration command, a fake publication administrator, a snapshot merge or
an empty Property data file. The route manifest remains exactly 140 identities and
the full build remains 285 pages.

The complete cleanup gate passed 121 Node 24 tests, lint, strict TypeScript, the
151-message/6,719-value locale audit, the 140-identity route audit and a 285-page
production build against the restored final Preview dataset. Vercel CLI 54.17.1
uploaded the exact prebuilt output as one supported `tgz` archive. Protected Preview
deployment `dpl_Ro9gg37VrupWvyWf2Zocikziuj9z` reached Ready at
`https://ahuja-residences-website-l4e0d6yxy-akshaypatelys-projects.vercel.app`.
No Production flag, promotion or Production mutation occurred.

Codex Browser verified Belgravia in English desktop and Japanese 390-by-844, AR
Suites Sohna Road in English desktop, both aggregate roots and the dynamic sitemap.
The details retain one localized H1, no horizontal overflow and zero broken images;
the Hotel action card remains present, the roots contain exactly 16 Hotels and 25
service apartments, and the browser console produced no error-level messages. The
authenticated sitemap contained 272 localized locations, representing 136 indexed
routes in both locales.

The actual Preview lifecycle first unpublished Belgravia. The dynamic sitemap changed
from 272 to 270 locations and omitted both localized Belgravia URLs, then returned to
272 after republishing the Property while leaving all 35 dependencies unchanged. The
already-built protected deployment correctly retained its immutable prerendered detail
page and was not accepted as no-fallback detail evidence. Authoritative lifecycle proof
therefore restored the final archive into a disposable loopback-only PostgreSQL 17
cluster and used fresh unpublished and republished builds. While unpublished, both
localized details returned HTTP 404 and Belgravia was absent from both roots, homepage,
search and sitemap; after republish, both details and all consumers returned HTTP 200
and restored the Property. No snapshot source existed to supply a fallback. The
temporary database cluster, extracted historical CLI, prebuilt output and response
captures were removed after verification.

The final restored Preview state is eight migrations, 596 Media, seven Cities, 127
Amenities, 50 FAQs, 83 Testimonials, 41 Properties, 41 published Properties and one
User. The existing final archive
`preview-post-final-five-lifecycle-20260829.dump` remains the current recovery point;
the cleanup changes no schema or content and therefore did not create a redundant
database archive. This closes the temporary Property migration infrastructure. Open
Production gates remain the recorded rights, credit, factual and Japanese editorial
approvals, operational enquiry delivery, credential rotation and Blob-independent
recovery.

## Blog and News CMS migration — 2026-08-30

A fresh current-Production inventory found 53 Blog articles and nine News articles.
The prior frontend snapshot contained 49 Blog articles, so the import added the four
current routes `luxury-living-defined-explore-premier-apartment-rentals-ahmedabad`,
`independence-day-staycations-book-the-best-hotels-in-gurgaon`,
`intimate-exclusive-discover-boutique-banquet-halls-in-gurgaon` and
`built-for-long-stays-best-serviced-apartments-in-delhi`. Production exposes those
four Japanese routes with English-only content; the Payload records intentionally use
the reviewed Japanese reconstruction instead. The checked public-route manifest now
owns all 62 Post identities and 144 total route identities.

Migration `20260829_195616_add_posts` adds one localized, versioned Post collection
for Blog and News. Editors manage localized title, excerpt, body blocks, metadata,
image and tags, together with publication date, type and News author. Persisted slug
and type changes require an approved URL migration, destructive rollback refuses to
drop any Post or version, anonymous draft reads are empty, and Post or shared-Media
publication changes revalidate every localized detail, archive, homepage and sitemap
consumer. Published Payload is the sole source for Blog pagination, News listing,
article details, homepage latest Posts, related cards and sitemap visibility.

The pre-write public-schema archive
`preview-pre-posts-20260830.dump` is 998,725 bytes, mode `0600`, has SHA-256
`d56027f8aa32c1f6e2593a9ca2925263df1de151fbaedae667e0459d1aa2fbd5` and 919
nonblank PostgreSQL 17 catalog lines. Its disposable loopback-only restore reproduced
the eight-migration Property checkpoint: 596 Media, seven Cities, 127 Amenities, 50
FAQs, 83 Testimonials, 41 Properties and one User. The guarded Preview import created
62 Media and 62 draft Posts with zero conflicts, verified all 62 public Blob deliveries
and exposed zero anonymous Posts. Its immediate rerun created or updated nothing and
reused all 62 Media and Posts.

Dependency-free publication promoted all 62 Posts in both locales. The authoritative
post-lifecycle state is nine migrations, 658 Media, seven Cities, 127 Amenities, 50
FAQs, 83 Testimonials, 41 Properties, 62 Posts and one User; the published type split
is exactly 53 Blog and nine News. Final archive
`preview-post-blog-news-lifecycle-20260830.dump` is 2,148,438 bytes, mode `0600`, has
SHA-256 `804ba9edaf06c49f2bcbdb5ca1516b94c2651ba788bdf4d0e7cddbcc12f93bf5`
and 1,269 nonblank PostgreSQL 17 catalog lines. A clean isolated restore reproduced
the exact collection and type counts. A preceding zero-byte dump attempt was rejected
and overwritten; it is not a checkpoint.

Protected Preview deployment `dpl_CBokTT184hw6dSccpAJa7mRupkvG` reached Ready at
`https://ahuja-residences-website-nnkbuti6t-akshaypatelys-projects.vercel.app`; no
Production flag, promotion or Production mutation occurred. Codex Browser verified
the English Blog listing, a new English article, its Japanese 390-by-844 counterpart,
News listing and detail, Blog page six and the homepage. The pages had one localized
H1, correct canonicals and alternates, Blob images, BlogPosting or NewsArticle JSON-LD,
zero broken images, no horizontal overflow and no browser errors. Authenticated reads
confirmed the four new paths, older paths and dynamic sitemap; runtime and HTTP-500
log scans were empty.

The no-fallback lifecycle unpublished only the new Ahmedabad Blog article and deployed
fresh cache identities. Both localized details returned HTTP 404; Blog listing,
homepage and sitemap omitted only that article while retaining the next card. Republish
restored both details and every consumer on the original final deployment. The complete
cleaned-tree gate passed 132 Node 24 tests, lint, strict TypeScript, the 151-message/
1,456-value locale audit across 23 content pairs and 74 localized files, the 144-route
audit and a 293-page Turbopack production build against the restored Preview dataset.

After hosted proof, the 32,000-line Blog/News JSON snapshots and one-time import and
publication commands were deleted. No temporary export, Vercel build artifact or
duplicate media source remains in the repository. Production release still requires
durable rights and credit approval for the 62 Post images, factual and Japanese
editorial approval for the retained articles, and final author/SEO approval. Database
recovery still does not recreate Blob objects independently, so Blob replacement and
deletion remain protected until that recovery contract is proven.

## Gallery, FAQ and Testimonials CMS migration — 2026-08-30

Migrations `20260829_220704_resource_pages` and
`20260829_222034_resource_page_contact_cta_cleanup` add three fixed localized Page
records for Gallery, FAQ and Testimonials, their ordered reusable relationships, and
the shared Site Settings contact call-to-action. Persisted Page keys and slugs cannot
change without an approved route migration. Anonymous reads use published records
only; editor Preview may read localized drafts; Page, dependency or shared-Media
publication changes revalidate the exact localized routes and sitemap consumers.
Destructive rollback refuses to drop populated Page or version tables.

The pre-write public-schema archive `preview-pre-resources-20260830.dump` is
2,147,594 bytes, mode `0600`, has SHA-256
`7e695e68cc3d6e080513cf19341c5ee997b0b354ef9acef5207e50c39130240a`
and 1,254 PostgreSQL 17 catalog entries. Its isolated restore reproduced the
post-Blog/News baseline exactly. The guarded Preview import created 61 Media, 19
FAQs, six Testimonials and three draft Pages, then updated the one Site Settings
record. All 61 public Blob deliveries succeeded, anonymous draft reads returned no
Page content, and the immediate rerun created or updated nothing. Dependency-first
publication promoted the three Pages and left all 25 reusable FAQ/Testimonial
dependencies unchanged.

The complete local gate passed 139 Node 24 tests, lint, strict TypeScript, the
151-message/1,367-value locale audit across 21 content pairs and 74 localized source
files, the 144-route audit and a 293-page Turbopack production build. Protected
Preview deployment `dpl_89tCzkLoouPybfMg941bhDTozmQ9` first proved the complete
published state. Codex Browser verified Gallery in English desktop and Japanese
390-by-844, including 48 Hotel and 11 serviced-apartment media, tab changes,
scene-specific alternatives, lightbox wrap and keyboard controls; FAQ in both locales
with 19 grouped questions and matching FAQ JSON-LD; and six localized Testimonials
with absent locations omitted rather than fabricated. Every page retained one H1,
zero horizontal overflow and its exact localized metadata.

The real Preview lifecycle unpublished all three Pages while retaining their 25
published dependencies and the published Site Settings record. Fresh protected
deployment `dpl_FRUvQebiTrn8HLKChkVL548ssU3u` made all six EN/JA detail routes return
HTTP 404 in Codex Browser and removed all six canonical locations from the dynamic
sitemap. No frontend snapshot existed to restore them. Republish promoted only the
three Pages and left all dependencies unchanged. Final protected deployment
`dpl_D2idtGr7Z71EBLXcTCDEi6EtQhNU` restored every localized route and all six sitemap
locations, with no error-level runtime logs.

The authoritative final state is eleven migrations, 719 Media, seven Cities, 127
Amenities, 69 FAQs, 89 Testimonials, 41 Properties, 62 Posts, three published Pages,
one Site Settings record with two localized rows, and one User. Final public-schema
archive `preview-post-resources-public-20260830.dump` is 2,254,746 bytes, mode `0600`,
has SHA-256
`19aa9b06970cc0797fa3ae560a4812e00a9156784780778575354b35dfc6d0cc`
and 1,445 PostgreSQL 17 catalog entries. A fresh disposable loopback-only PostgreSQL
17 restore reproduced every listed count exactly before the temporary database was
removed.

After recovery and hosted proof, the superseded FAQ/Testimonial JSON, Gallery media
snapshot, one-time importer and publication helper were deleted. The paired Gallery
files now own interface labels only. No temporary media copy, response capture,
credential, or generated deployment artifact is part of the reviewed source slice.
This completes these three Resource pages for isolated Preview, not Production.
Production still requires owner approval of FAQ operating-policy claims, Testimonial
quote attribution and translations, durable Media rights and credit, and the shared
contact details. Database recovery still does not independently recreate Blob
objects, so hosted Media replacement and deletion remain protected.

## Reusable Venue CMS migration — 2026-08-30

Migration `20260830_015244_venues` adds a localized, versioned Venue collection for
the 16 restaurant, meeting, banquet and event identities reused across the dining,
capacity and city routes. Each Venue owns a stable key, type, parent Property,
localized name and summary, and keyed Media relationships. Persisted identity changes
require an approved migration, destructive rollback refuses to drop populated Venue
tables, and Venue publication revalidates all 18 localized consumers. Route-specific
storytelling, metadata, layout, labels, details and capacity figures remain in paired
frontend content; this slice does not introduce a generic CMS page builder.

The pre-write public-schema archive `preview-pre-venues-20260830.dump` is 1,811,835
bytes, mode `0600`, has SHA-256
`823dd71e7ca58aa88b39b78a3d34ad58d5431106fc208427c33280365e5bdd68`
and 1,436 PostgreSQL 17 catalog entries. Its isolated restore reproduced the complete
post-Resource baseline. The guarded Venue import selected 32 distinct current-public
images for 36 ordered relationships across seven Properties, created 28 Media, reused
four existing Media and created 16 draft Venues with no conflicts. Four unreferenced
duplicate uploads were identified by complete relationship and checksum inspection,
then removed from both the database and Blob while retaining their referenced
canonical records. The immediate rerun created or updated nothing.

Dependency-first publication promoted all 16 Venues in both locales. The final local
gate passed 145 Node 24 tests, lint, strict TypeScript, the 151-message/1,339-value
locale audit across 21 content pairs and 74 localized source files, the 144-route
audit, and a 293-page Turbopack production build. The public-route manifest remained
unchanged.

Protected Preview deployment `dpl_BSEYWTGpZwB42BPL9n965ZnRrZEg` reached Ready at
`https://ahuja-residences-website-kfxrwqxks-akshaypatelys-projects.vercel.app`; no
Production flag, promotion or Production mutation occurred. Codex Browser verified
all nine affected routes in both locales at 1,440-by-900 and 390-by-844: 36 route and
viewport combinations with one localized H1, exact Venue headings and order, zero
in-viewport broken images, no horizontal overflow and no Preview runtime errors.

The no-fallback lifecycle unpublished only `air-cafe-breeze`, cleared the Venue cache
tag, and confirmed that both localized Food & Beverage, Cafe Breeze and Gurugram pages
remained available while omitting exactly that Venue. Republish restored it in the
same groups and order; all other Venue and Property dependencies stayed published.
No frontend card title, summary or Media fallback remained in those reusable
consumers; capacity-table labels and facts remained route-specific frontend copy.

The authoritative post-lifecycle state is 12 migrations, 747 Media, seven Cities,
127 Amenities, 69 FAQs, 89 Testimonials, 41 Properties, 62 Posts, three Pages,
16 published Venues with 32 localized rows and 49 retained versions, and one User.
Final public-schema archive `preview-post-venues-20260830.dump` is 2,397,277 bytes,
mode `0600`, has SHA-256
`6da5645ac0262dc73c8393b0ed1fc05816e3ca33321c22988a452bd7ff394c28`
and 1,776 PostgreSQL 17 catalog entries. A disposable loopback-only restore reproduced
every listed collection, locale, publication and version count before the temporary
database was removed.

After recovery and hosted proof, the one-time Venue import and publication helpers
were deleted. No temporary export, duplicate Media object, generated deployment
artifact or credential is part of the reviewed source slice. Production still
requires approved venue names, summaries, capacity and operating facts, durable Media
rights and credit, and real reservation and event-enquiry delivery. Database recovery
still does not recreate Blob objects independently, so Media replacement and deletion
remain protected.

## Web Stories and legacy testimonial URL cutover — 2026-09-01

A fresh current-Production audit found one English Web Story archive and 31 English
detail URLs containing 31 Stories, 223 slides and 332 distinct Story Media assets.
Production's 32 Japanese archive and detail URLs duplicate the English content, so
they permanently redirect to the matching English canonicals. The 12 legacy
`?ktspcategory=` archives returned empty results and now permanently redirect to
their corresponding published Properties instead of falling through to the homepage.

Migrations `20260831_175710_web_stories`,
`20260831_191030_web_story_layout`,
`20260831_195848_web_story_font_weight` and
`20260831_233243_web_story_visual_layers` add the versioned English Story family and
the observed poster, artwork, text, typography and background controls. Their guards
prevent destructive rollback across persisted Story content. Before the first
Preview write, `preview-pre-web-stories-20260830.dump` was captured at 2,298,191
bytes with mode `0600`, SHA-256
`f435f10f2b8f269cee965a2d49ca0c2e5803c1cfe792b9adf70a212d11e0b2de` and 1,514
PostgreSQL 17 TOC entries. Its isolated restore reproduced the 12-migration,
747-Media Venue baseline and all existing collection counts.

The guarded import created 332 Media and 31 draft Stories with exactly 223 slides,
verified every hosted asset delivery, exposed no draft Story anonymously and created
or updated nothing on its immediate rerun. Publication promoted all 31 Stories while
retaining manual navigation and the current visible backgrounds, positioned artwork,
text, posters and actions. Published Payload is the only source for Story details,
archive cards and sitemap visibility; no frontend or WordPress fallback remains. The
one-time importer was then deleted.

The final Node 24 gate passed 159 tests, lint, strict TypeScript, the
151-message/1,339-value locale audit, the 176-identity route audit and a 325-page
Preview build. Protected deployment `dpl_9pC8fzXX4or9M3gtKSUALZqdZtPC` reached Ready
at
`https://ahuja-residences-website-8m9wiw1h6-akshaypatelys-projects.vercel.app`; no
Production flag, promotion or Production mutation occurred. The hosted matrix found
31 archive records, 31 of 31 AMP details with exactly 223 pages, and all 332 Media on
the Preview Blob host with no WordPress or StoryAsset image fallback. The sitemap
contained the archive plus all 31 English Story URLs and no Japanese duplicates; all
32 Japanese routes and all 12 legacy testimonial queries returned their exact 308
destinations. Preview runtime logs contained no error, fatal or 5xx entry.

A preceding protected lifecycle deployment
`dpl_FKCBrp4BRJusxrqHDXEfsqkE72tG` unpublished only
`5-reasons-why-serviced-apartments-beat-hotels-for-extended-stays` through the real
Payload publication path. Its detail returned 404 and disappeared immediately from
the archive and sitemap while the archive and neighboring Stories remained healthy.
Republish restored that Story and every consumer on deployment
`dpl_C6z18XBC1DPbCAyeDbiycodRFtfP`; the final deployment retained that state.

The authoritative final state is 16 migrations, 1,079 Media, seven Cities, 127
Amenities, 69 FAQs, 89 Testimonials, 41 Properties, 62 Posts, three Pages, 16 Venues,
31 published Web Stories with 223 slides and 125 retained Story versions, and one
User. Final archive `preview-post-web-stories-public-20260901.dump` is 2,488,799
bytes, mode `0600`, has SHA-256
`3f307e47d264bb6704598ab5ad911adb26c38d59185a983fed98c55eb46f44fb` and 1,632
PostgreSQL 17 TOC entries; its isolated restore reproduced those counts.

No temporary capture, plugin export, credential, duplicate inventory or generated
deployment artifact remains in the reviewed source slice. Production still requires
durable Media rights and credit approval, factual and SEO review, and independent
Blob recovery because the database archive does not recreate Blob objects.
