# 0002 — CMS content and API boundary

Accepted August 21, 2026. Publication/environment rules are governed by
[0004](0004-shared-cms-publication-boundary.md).

## Decision

Model guest-facing business content rather than WordPress post types, plugin
fields or Elementor markup. Add a collection for a repeatable public family or
real reuse/editorial workflow. Unique page layout stays in components. The new
homepage has a fixed, versioned CMS editor following the November 2 editorial
handover. The November 3 handover extends fixed versioned editors to the remaining
page copy and photographs. There is no
generic page builder, raw HTML/CSS field or speculative service model.

| Owner | Boundary |
| --- | --- |
| Users | Administrator and draft-only editor roles |
| Media | Approved originals, localized alternatives, rights/credit and protected provenance |
| Cities / Amenities | Reusable identities, localized labels and constrained keys |
| Properties | Identity, localized summary/body, city/address/map, ordered media, amenities, embedded rooms/floor plans/nearby groups, FAQ/review relationships and approved booking identifiers |
| Posts | Localized Blog/News title, excerpt, body, dates, media, SEO and tags |
| FAQs / Testimonials | Reusable approved questions/answers and attributed quotes; ratings require evidence |
| Team Members | Localized public identity/biographies, Media portrait, Board/Leadership grouping, ordering and Partner selection; CMS login accounts remain Users |
| Venues | Dining/event identity, summary, parent Property and media; page storytelling and capacity facts have fixed page editors |
| Pages | Fixed Gallery, FAQ and Testimonials templates selecting reusable records; retained retired Long Stays data remains for persisted compatibility |
| Site Settings | Shared identity/contact/social/logo/footer/default SEO and localized Coming Soon announcements; route topology stays in code |
| Homepage | New-design banner slides, introduction/press, stay cards, managed housing, property-section labels, benefits, approved review excerpts, dining/event cards and FAQ contact labels; Property cards and FAQ answers retain their existing CMS owners |
| Web Stories | English-only ordered slides/artwork/actions on a constrained AMP template; Japanese routes redirect to English |
| Page text and images | Fixed editors for the current Home, About/Team introductions, Contact/shared contact photos, company services, dining/events/city pages, capacity facts, listing/help/gallery labels, policy and confirmation copy; reusable entities retain their canonical CMS owners |

Page editor field definitions are in `src/cms/page-editor-definitions.json`;
`dbName` is a persisted identifier and must remain stable. Ordinary fields are
native Payload groups, text, numbers, ordered arrays and Media selections, not a
JSON textarea or arbitrary blocks. Leaf text is localized; rows and image
relationships are shared. Fixed template/venue references remain hidden and
constrained. Arrays retain the supported layout's item limits. Nullable capacity
cells remain unknown rather than becoming zero. Media is mapped through the same
public URL contract as the existing collections. These globals remain private
through REST; trusted guest reads require published status and never restore
frontend snapshots. Component contracts in `page-editor-types.ts` carry types,
not fallback editorial records.

New shared rows must have complete public translations before publication.
Page editors and Homepage validate this inside the write transaction, preserving
the previous publication on rejection. Independent edits to existing translated
text remain supported. Site Settings' optional per-language overrides retain
their explicit blank-to-default contract.

Rooms and floor plans remain embedded while they belong to one Property. A
separate collection requires real independent use. Map fields allow only approved
Google Maps destinations; validate iframe URLs separately from short external links.
No unsourced prices, ratings, room counts, minimum stays or factual claims become
required merely because the source site contains them.

Localize copy at leaf fields; keep slugs, keys, ordering, relationships, coordinates,
dates and provider/source IDs invariant. Protect import provenance from public and
routine editor reads. Business portfolio metrics require approved definitions and
sources, independent of the migration inventory.

## Publication and routes

Payload is the sole Property/publication source. The temporary record-by-record
cutover completed August 29, 2026; its ownership manifest, snapshots and merge/import
bridge were removed. Missing/unpublished content returns 404 on details and is
omitted from aggregates and sitemap, without restoring old frontend records.

Code-owned route identities remain independent of publication. Persisted Property,
Post and Web Story slugs/types and Page keys are protected. New/changed indexed
identities require [URL_MIGRATION.md](../URL_MIGRATION.md), route-manifest changes
and a reviewed data migration when needed. Anonymous reads use published content
without Japanese-to-English fallback.

## Application and endpoint boundary

Server Components use typed server-only Payload Local API modules, not HTTP calls
to their own REST API. Guest collection queries use `overrideAccess: false`, one
locale, `fallbackLocale: false` and published-only selection. Site Settings and
Homepage are unavailable through anonymous REST; their trusted server queries select published
content unless an authenticated Draft Mode session is active.

Payload's generated REST API is an access-controlled CMS implementation API, not
a stable public-client contract. GraphQL stays disabled. Authenticated
`/api/preview/` validates a local path and enters Draft Mode; `/api/preview/exit/`
leaves it without arbitrary redirect destinations. Preview bypasses published
caches; Production publish/unpublish hooks invalidate detail and aggregate tags.

Enquiries use `/api/enquiries/` and private worker/status/preflight routes under
the implemented [delivery contract](../DEPLOYMENT.md#enquiry-delivery-boundary).
Guest data does not belong in Payload. Provider webhooks or further write APIs
require an actual authentication, replay, retention and failure contract.

`/api/v1/properties` and `/api/v1/properties/[slug]` are deferred until an approved
external consumer needs a versioned response. Reuse the same published query
source and expose business identifiers rather than Payload internals. Live prices
or availability require an authoritative, revalidated booking-provider response.

## Migration and media invariants

Rehearse imports/schema changes on an isolated restore; preserve stable source IDs,
relationships, locale parity, protected route identities and rollback. Switch a
family to its canonical published source and remove the superseded runtime source
in the same reviewed slice. Do not create a permanent compatibility bridge.

Public Blob is the shared Media store. Adapter upload, metadata and destructive
operation guards are specified in [DEPLOYMENT.md](../DEPLOYMENT.md#environment-contract).
A new file creates a new recoverable Media item; destructive hosted operations stay
blocked until independent object backup/restore is proven. Migration or publication
alone does not approve media rights, factual claims or Japanese editorial quality.
