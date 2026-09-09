# Property CMS MVP evidence — 2026-08-21

Historical migration plan. The Property cutover and snapshot/importer removal
completed on 2026-08-29; see [decision 0003](../decisions/0003-incremental-property-cutover.md).
Current publication rules are in [DEPLOYMENT.md](../DEPLOYMENT.md), not the
pilot commands and temporary ownership boundary below.

## Purpose

This record fixes the source boundary, schema evidence and review gates for moving
the 41 reconstructed Property pages from frontend snapshots into Payload. It does
not approve the source claims or media rights, apply an import outside local
development, publish content, or switch a public route.

## Current source and target boundary

The paired frontend source contains 41 properties: 16 hotels and 25 serviced
apartments. English and Japanese copy currently live in
`src/content/property-details/`; invariant page structure, media URLs, property
types and source provenance live in the generated property snapshot. Listing order,
listing images and localized card copy are separate reconstructed sources. The
booking provider identifiers for the 16 hotels are code-owned today.

The target Property record owns:

- localized name, listing title, accessibility label, summary, constrained detail
  blocks and SEO copy;
- invariant slug, type, City relationship and explicit listing order;
- listing, hero, gallery, room, floor-plan and social-image Media relationships;
- ordered Amenity groups, embedded rooms and floor plans, nearby-place groups, FAQ
  and Testimonial relationships;
- booking mode plus the non-secret certified-provider identifiers; and
- protected import system, record ID, source URL, hash and timestamp.

The frontend continues to own route topology, page layout, fixed interface labels,
booking-provider URL construction and validation, form behavior, slideshow behavior
and JSON-LD mapping. Rates, availability, inventory, payments and confirmations do
not enter Payload.

Image bytes belong in environment-separated public Vercel Blob stores. Payload Media
stores the public file location, localized alt text, dimensions, focal point,
credit/rights notes and relationships; PostgreSQL does not store the image bytes.
Local development uses the ignored local-media fallback. Preview and Production use
separate Blob stores so rehearsal objects and credentials never cross environments.

## Draft pilot selection and dry run

The representative pilots were:

- Hotel: `ahuja-residency-sunder-nagar`, which exercises booking identifiers,
  four room types, room photography, amenities, FAQs, testimonials and map/review
  destinations.
- Serviced apartment: `dlf-crest-sector-54-gurgaon`, which exercises enquiry mode,
  amenities and 13 floor plans.

The initial paired pilot dry run resolved two Properties, two Cities, 40 unique
Amenities, four FAQs, five Testimonials and 65 unique Media records with no
structural import conflicts. It planned 40 amenity-icon, five hero, two listing, two
SEO, 12 room-image and 13 floor-plan relationships. Nothing was written by the dry
run. Later live-page QA superseded the stale hero counts for both pilots; see the DLF
evidence in the staging record and the Sunder Nagar audit below.

## Sunder Nagar source audit — 2026-08-23

The first remaining hotel slice is `ahuja-residency-sunder-nagar`. The current live
desktop page has 12 hero slides, not the four recorded in the older reconstruction
snapshot. Their order is exterior, reception, garden-facing lounge, terrace,
Premium Room, another guest room, suite living area, Maharani Suite dining area,
Executive Suite bedroom, restaurant, Deluxe Room and conference room. All 12 current
URLs were downloaded, decoded and inspected. The older four images still appear in
the live page's separate gallery and therefore map to `galleryImages` instead of
being discarded. The homepage has another curated Sunder Nagar room image, so the
minimal Property model now includes an optional homepage card Media relationship
rather than leaving that image in a component-only override.

The revised dry run resolves one Property, one City, 27 Amenities, four FAQs, five
Testimonials and 50 unique Media records with no structural conflicts. Its Media
relationships are 12 hero, four gallery, 12 room, one homepage, one listing, one SEO
and 27 amenity-icon uses; shared URLs correctly reduce the stored Media total. All 12
room photos were also inspected and received scene-specific English and Japanese alt
text instead of filename-derived labels.

This audit does not approve publication. The current public source still needs owner
decisions for the `AR Stayz & Suites` exterior sign, overlapping kitchen amenities,
facility/service claims, nearby names and distances, four generic FAQs, and five
attributed reviews. The configured SynXis inventory now owns the corrected capacity,
king-bed and room-size values, and the exact duplicate power-backup row was removed.
The current public images also need an explicit non-production Blob-copy decision
and durable rights/credit approval before public cutover.

A subsequent local-only apply created exactly those records as drafts and copied the
65 candidate files into the ignored local Media store. The immediate reconciliation
run reported every planned City, Amenity, FAQ, Testimonial, Media and Property as
unchanged, with zero creates or updates. Verification read both Properties in `en`
and `ja`, matched every expected relationship count, confirmed local Payload Media
URLs for representative listing, hero and floor-plan files, and returned zero
Properties through an anonymous published-content read.

The guest template now has an authenticated Draft Mode read boundary for Property
review. A signed-in Payload user who enters preview receives the localized latest
draft, populated City, Amenity, Media, FAQ and Testimonial relationships, and draft
booking identifiers through the existing guest page, metadata, structured-data and
booking/enquiry components. A normal request does not query draft Properties and
continues to render the complete reviewed frontend snapshot. No public Property API
or partial public cutover was introduced. An authenticated preview with no matching
valid CMS draft does not silently substitute snapshot content; final public cutover
deletes the superseded snapshot path rather than retaining it as a hidden fallback.

The full 41-property dry run found seven Cities, 126 candidate reusable Amenities,
50 FAQs, 95 Testimonials and 343 unique Media URLs. It also exposed source conflicts
that intentionally block bulk apply: one Sage amenity has no icon; repeated amenity
labels map to inconsistent icons or translations; and several reused property images
have conflicting context-specific alt text. These are source-review work, not values
for the importer to guess.

## Import guarantees

The Property importer:

1. runs as a dry run unless `--apply` is explicit;
2. uses stable source-system and source-record keys plus hashes for idempotent
   upserts;
3. imports only drafts and contains no publish or delete path;
4. refuses apply when required relationships or source identities conflict;
5. allowlists the known HTTPS media hosts, caps downloads at 30 MB, validates images
   with Sharp, and converts SVG or GIF candidates to a supported raster format rather
   than serving SVG uploads;
6. permits hosted writes only for one explicit slug, the exact reviewed Preview
   Supabase/Blob identities and `VERCEL_ENV=preview`, while refusing Production and
   bulk apply;
7. performs all database collision checks and freezes every validated Media download
   before its first write, then verifies unique URLs, the exact Blob hostname and
   delivery for every hosted original;
8. refuses hosted Media replacement while supporting an interrupted pending-record
   metadata completion; and
9. can be rerun after a partial failure because it creates or updates by provenance
   instead of inserting duplicates.

The current remote files remain reconstruction candidates, not approved Production
masters. On 2026-08-23 the owner approved using the current public candidates for the
incremental Preview migration; that does not settle Production rights or credit.
Imported Media records carry an internal rights warning. Production activation still
requires explicit master/rights decisions, Blob ownership and credentials, a
successful upload and delivery check, and captured before/after counts.

## Cutover and rollback gate

The frontend snapshot remains the public source for every slug not present in the
code-owned ownership manifest. A manifest-owned slug reads published Payload only;
it never falls back to the snapshot. Each Property moves only after it proves
English/Japanese parity, relationships, durable media delivery, preview, publishing,
booking/enquiry behavior, SEO and responsive behavior. Its runtime snapshot is
removed in the same approved slice. Detail pages, listings, search, homepage cards,
route generation and audits share that boundary so a Property cannot appear from two
sources. The temporary bridge is deleted after the final Property moves, as recorded
in decision 0003.

Property lifecycle hooks now invalidate both internal locale routes for the current
or previously published Property and the affected root and city-filtered listings,
  search and homepage output. A lifecycle with no current or previous published state
  does not invalidate public output. CMS-owned slugs and types are immutable until an
  approved URL migration updates the ownership boundary. The real publish/unpublish
  cycle is repeated for each one-Property cutover.

Published City, Amenity, FAQ and Testimonial lifecycle changes invalidate the same
complete output set for every manifest-owned Property. Media is unversioned, so each
Media save or deletion does the same. The bounded manifest avoids reverse relationship
queries, covers nested amenity icons and post-delete hooks, deduplicates shared paths,
and is a no-op when the manifest is empty. The standalone draft importer explicitly
disables these request-bound refresh hooks while it creates local review records.

The sitemap keeps code-owned routes from the reviewed route manifest, but filters a
manifest-owned Property unless an anonymous published-only Payload query finds the
same slug and type. Property publish, unpublish and delete events invalidate the
sitemap alongside guest pages. Before the first cutover, the empty ownership manifest
avoided initializing Payload; a missing CMS record never restores the frontend
snapshot.

The schema migration refuses to replace the old city text field if any legacy
Property rows unexpectedly exist. Its down path refuses to run when base or version
rows contain Property-slice content. Because both new migrations share one batch and
Payload rolls them down separately, that first down step also preflights Users, Media,
Site Settings and its versions so the later foundation guard cannot leave a partial
batch rollback. The foundation down path repeats its User-authority, Media and Site
Settings guard. These down-only guards were hardened after staging received the
unchanged `up` SQL; the recorded `up` checksums still reproduce. They do not replace
recovery: once content exists, use a reviewed corrective migration or a rehearsed
restore. Migration rollback was verified only against the empty pre-import local
schema.
