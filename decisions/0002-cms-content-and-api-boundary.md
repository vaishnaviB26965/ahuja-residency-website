# 0002 — CMS content and API boundary

Status: Accepted for incremental implementation; Property cutover point 6 is
superseded by [0003](0003-incremental-property-cutover.md); hosted media was revised
to Vercel Blob before activation and remains gated by staging proof; the Page
boundary was clarified on 2026-08-30 to require a reusable family or reusable
relationship graph; the environment and publication boundary is superseded on
activation by [0004](0004-shared-cms-publication-boundary.md)

Date: 2026-08-21

## Context

At the time of this decision, the reconstructed public site rendered from typed JSON
and TypeScript snapshots. Payload contained Users and a minimal Properties collection with only a
localized name, invariant slug and property type, localized city, and localized
summary. Production and staging contained no Property records.

The accepted launch scope included 41 properties, 49 Blog posts, 9 News posts and 24
standard pages. Current Production later grew to 53 Blog posts; the same Post model
now owns all 53 without changing this boundary. The remaining scope includes shared
FAQs and testimonials, gallery media, services, dining and event
venues, site settings, English and Japanese content, draft preview, and controlled
publishing. The WordPress schema mixes presentation, taxonomies, duplicated location
values, plugin internals, and business data; copying it directly would preserve the
wrong boundaries.

The target must stay understandable to a small team, support the current public
routes and editorial workflow, and provide trustworthy machine-readable property
data without adding a separate API service or a generic page builder.

## Decision

### Modeling rules

1. Model the guest-facing business meaning, not WordPress post types, Elementor
   markup, plugin field groups, or duplicated taxonomies.
2. Create a collection only when records belong to a repeatable public template or
   are reused across public consumers. Keep unique route copy and content owned by
   one frontend page in that page's paired structured source.
3. Keep public route topology and canonical-path construction in code. Editors own
   content and relationships, not arbitrary URLs or navigation structure.
4. Localize guest-visible copy at the leaf field. Keep slugs, record keys, ordering,
   relationships, coordinates, dates, provider identifiers, and source identifiers
   locale-invariant so English and Japanese cannot attach copy to different records.
5. Use drafts and versions for public editorial content. Anonymous reads return only
   published records and never fall back from Japanese to English.
6. Store rates, taxes, fees, availability, inventory, payments, confirmations, and
   cancellations only in the certified booking provider. Payload stores the safe
   property/provider identifiers needed to construct or request an approved handoff.
7. Keep import provenance in protected, editor-hidden fields so imports can be
   repeated and reconciled without exposing internal source data publicly.

### Launch content model

The model is introduced in slices; this table is the intended launch boundary, not
one large migration.

| Model | Kind | Purpose and boundary |
| --- | --- | --- |
| Users | Collection | Authentication plus `administrator` and `editor` roles. Administrators manage users and publishing; editors create and update drafts. |
| Media | Upload collection | Approved master files, localized alt text, decorative state, credit/rights notes, a reusable default focal point and protected import provenance. Files live in Payload-managed public Vercel Blob, not PostgreSQL or Vercel's ephemeral application filesystem; decision 0004 owns the environment topology. |
| Cities | Collection | Nine reusable city identities with invariant slug, localized display name and archive SEO. Replaces duplicated category/location taxonomies. |
| Amenities | Collection | Reusable localized label, invariant icon key and a small category enum. Properties select amenities instead of repeating labels and icons. |
| Properties | Collection | The independently published hotel or serviced-apartment record described below. Rooms, floor plans, nearby places and booking configuration remain embedded because they belong to one property. |
| Posts | Collection | Blog and News in one collection, distinguished by an invariant `postType`. Owns localized title, excerpt, body and SEO plus publish date, image and tags. |
| FAQs | Collection | Reusable localized question and answer records selected by properties, the homepage and the FAQ page. |
| Testimonials | Collection | Reusable approved quote, attribution and source evidence selected by properties or pages. A rating is stored only when its source and use are approved. |
| Services | Deferred collection | Add only when the same service records are actually reused across public consumers. The current Managed Housing, Partner With Us and Hospitality Services routes have distinct content shapes and remain frontend-owned. |
| Venues | Collection | Dining, meeting and banquet records, including location/property relationship and approved structured capacity facts. |
| Pages | Collection | Fixed records only for page families whose reusable relationships justify CMS ownership. A unique route remains in paired frontend content by default. Page records are keyed to code-owned routes and templates and never expose arbitrary layout, CSS or page-builder controls. |
| Site Settings | Global | Legal identity, contact channels, social profiles, logos, footer content and default SEO. Navigation topology remains in code. |
| Homepage | Frontend route | Its unique copy, layout and curated presentation remain in paired frontend content. It reads reusable Properties, Posts and FAQs from their canonical collections instead of duplicating those records. Computable portfolio statistics are derived rather than manually entered. |

Gallery content uses Media relationships on the relevant Property, Venue, Page or
Homepage record. It does not need a separate Gallery collection unless editors later
need independently published, reusable albums.

### Property boundary

Properties contain these editor-facing groups:

- **Identity:** localized name, invariant slug and type, City relationship, optional
  approved minimum-stay rule, and published state.
- **Introduction:** localized summary and constrained rich-text body.
- **Place:** structured address, coordinates, approved map destination and localized
  nearby-place groups. Displayed distance text remains editorial until an approved
  numeric source exists.
- **Media:** hero and gallery Media relationships with explicit ordering. A hero
  relationship may override the reusable Media focal point when the same file needs
  a different truthful crop on one Property; the override belongs to the ordered
  relationship rather than mutating every consumer of that Media record.
- **Amenities:** reusable Amenity relationships grouped by their category.
- **Rooms:** an embedded ordered array with stable key, localized name and
  description, Media relationships and localized feature labels. Rooms are not a
  collection until a real independent booking or reuse requirement exists.
- **Floor plans:** an optional embedded ordered array with stable key, localized name
  and description, and Media relationship.
- **Guest content:** FAQ and Testimonial relationships.
- **Booking:** `booking` or `enquiry` mode, approved provider enum and non-secret
  provider property identifiers. Editors cannot enter arbitrary executable booking
  URLs; provider-specific URL construction and validation stay in code.
- **SEO:** localized title and description plus Media relationship. Canonicals derive
  from the code-owned route unless an indexed-URL decision explicitly requires an
  override.
- **Import provenance:** source system, source record ID, source URL, source hash and
  import timestamp. These fields are protected from public and routine editor reads.

Unverified prices, room counts, classifications, ratings, sustainability claims,
minimum stays and venue capacities are not made required merely because WordPress
contains a field or a page mentions them. They enter the CMS only after source-owner
approval.

Map destinations remain constrained data rather than arbitrary embeds. A Property
may store an approved HTTPS Google Maps embed URL or the exact `maps.app.goo.gl`
destination exposed by the current public page. The guest template renders only a
validated embed as an iframe; an approved short destination renders as an accessible
external Google Maps link. Other hosts, schemes and executable markup remain invalid.

### Page boundary

The CMS is not the default home for every page. Use a Page record only when a
repeatable template or reusable relationships make it materially more useful than
paired structured frontend content. Properties and Posts are the primary examples of
repeatable families. The Gallery, FAQ, and Testimonials routes qualify because they
select and publish reusable Media, FAQ, and Testimonial records. A unique policy or
informational route remains frontend-owned unless it later becomes part of a real
repeatable family.

When a Page record is justified, it uses a code-owned page key and template. Its
optional structured sections are limited to the layouts already required by the
rebuilt site, initially:

- introduction or constrained rich text;
- image-and-text section;
- feature or card grid;
- people profiles;
- related Services, Venues, FAQs or Testimonials;
- contact call to action.

Structural block type, ordering and relationships remain invariant. Copy and media
descriptions are localized. New visual layouts require a reviewed code change rather
than editor-authored CSS, HTML or an unrestricted block library.

## Application and endpoint boundary

```mermaid
flowchart LR
    editors["Editors"] --> admin["Payload admin"]
    admin --> database["Payload and PostgreSQL"]
    pages["Next.js Server Components"] --> local["Typed Payload Local API queries"]
    local --> database
    external["Approved external consumers"] --> publicApi["Versioned read-only API"]
    publicApi --> local
    pages --> providers["Certified booking providers"]
```

### Existing generated API

Payload automatically generates Local and REST APIs for collections and globals. The
existing `/api/[...slug]` handler remains the implementation and admin API. GraphQL
stays disabled.

- Server-rendered public pages query Payload through server-only typed Local API data
  modules. They do not call the application's own REST endpoints over HTTP.
- Guest-path collection reads explicitly set `overrideAccess: false`, request one
  locale with `fallbackLocale: false`, select only needed fields, and return only
  published content. Site Settings remains unavailable through anonymous REST reads;
  its trusted server-only query selects published content unless an authenticated
  Draft Mode session is active.
- The generated REST API remains access-controlled and is not a stable public-client
  compatibility promise. Published responses must contain no credentials, protected
  provenance or draft data.

### Custom Next.js endpoints

Only current cross-system or HTTP-specific needs justify custom Route Handlers:

| Endpoint | Timing | Purpose |
| --- | --- | --- |
| `/api/preview` | CMS foundation | Authenticate the Payload user, validate an allowlisted local path, enable Next.js Draft Mode and redirect to the matching preview. |
| `/api/preview/exit` | CMS foundation | Disable Draft Mode without accepting an arbitrary redirect destination. |
| `/api/v1/properties` | Property pilot | Read-only, versioned, locale-explicit list/search contract using the same published query service as guest pages. |
| `/api/v1/properties/[slug]` | Property pilot | Read-only structured property detail, policies and approved booking capability for external discovery or assistants. |

The versioned property API returns stable public identifiers and business fields, not
Payload's internal document shape. It does not claim live price or availability until
an approved provider API supplies and revalidates them.

First-party enquiry forms use authenticated or anonymous Server Actions with
server-side validation and approved delivery. They are not stored in Payload by
default. Provider webhooks or a public write API are added only after a concrete
vendor contract defines authentication, replay protection, idempotency, retention
and error handling.

### Preview and cache behavior

- Published reads use one server-only content module per domain and cache tags at the
  collection and record level.
- Payload publish/unpublish hooks invalidate the relevant tags. A slight stale window
  is acceptable for editorial content; preview reads bypass the published cache.
- Preview authorizes the current Payload user before requesting `draft: true`; a
  guessable query secret alone is insufficient.
- Existing approved slugs can change without a code deploy. Brand-new indexed slugs
  require the reviewed `URL_MIGRATION.md` and route-manifest outcome before release.

## Migration contract

Each importer:

1. Defaults to dry-run and requires an explicit apply flag.
2. Uses a stable source-system and source-record key for idempotent upserts.
3. Reports source, created, updated, unchanged, skipped, conflict and error counts by
   locale without printing secrets or guest data.
4. Refuses destructive deletion and refuses to publish records with unresolved
   required relationships or unapproved factual conflicts.
5. Runs only after a local isolated-restore rehearsal and targets drafts in the
   protected CMS environment. The review record captures before/after counts, sample
   URLs, media relationships, locale parity, API output and rollback boundary.
6. Switches public content only after review, then removes its superseded frontend
   snapshot in the same approved slice. Property records follow the explicit
   record-by-record ownership boundary in
   [0003](0003-incremental-property-cutover.md).

## Deliberate MVP exclusions

- No generic page builder, raw HTML field, arbitrary CSS, or imported Elementor data.
- No separate Room collection, external search service, Redis, queue, GraphQL layer or
  second backend service.
- No CMS-authored prices, availability, inventory, payments or confirmations.
- No public write API, CMS-stored guest enquiries or provider webhook without a
  reviewed contract.
- No bulk content import before one Blog post, one hotel and one serviced apartment
  pass their respective end-to-end staging pilots.

## First implementation slice

The local foundation implemented on 2026-08-21 includes:

1. Two User roles and shared access helpers.
2. Media and Site Settings, with Site Settings drafts and editor/publisher
   restrictions.
3. Authenticated Draft Mode enter/exit handlers and a server-only Payload query
   boundary.
4. A hosted-storage boundary with an ignored local-disk fallback only for local
   development. The initial R2 adapter was replaced by the official Vercel Blob
   adapter before hosted uploads began.
5. Generated types and one migration whose up and down paths were verified locally.

Separate Preview and Production Blob stores remain required before each environment
can own migrated media. The Preview DLF import proved delivery from the isolated
Preview store; the Production store and Production migration remain unactivated.
Production guest pages still render from the reviewed frontend snapshots.

This paragraph records the topology used by the 2026-08-21 slice. Decision 0004
supersedes it only after the shared-CMS activation gates pass.

### Hosted media revision — 2026-08-21

Before any hosted Property media was published, the owner selected Vercel Blob in
place of the R2 candidate. Vercel already owns application hosting and Preview
environment isolation, Payload provides an official Blob adapter, and a connected
store supplies one environment-scoped token instead of a separate account, five
credentials and custom CORS configuration. Preview and Production still require
separate public stores; local development still uses ignored local media. This
changes the storage provider, not Media ownership, rights approval, durable-backup,
no-fallback, or incremental cutover requirements.

The separate-store clause above is retained as dated implementation evidence and is
superseded on activation by decision 0004.

The 2026-08-22 security review narrowed the hosted MVP boundary. Payload's Vercel
Blob adapter remains server-mediated because its current direct-upload token route
does not constrain pathname, MIME type, or size. Remote-URL paste is disabled because
the MVP does not need it. Because Media is already publicly readable, files use a
direct public Blob URL and the adapter's pre-hook file proxy is not installed. A
before-operation policy rejects no-file creates, forged stored file data,
focal/derived update requests and replacements before file processing begins.
Browser uploads are capped at 4 MB below the Vercel request limit;
larger approved masters belong to the reviewed import path. Blob object names receive
random suffixes. Generated upload sizes are disabled because adapter v3.86 persists a
randomized main filename but not randomized generated-image filenames, leaving those
derived URLs stale; the stored original is used instead. Editors may create Media;
existing shared Media metadata is edited only through the Production release
boundary. Hosted file replacement and document deletion remain disabled
until an independent Blob object backup and restore has been rehearsed. A replacement
is a new Media item, keeping the old object and record recoverable. Trusted bulk import
remains a separate reviewed workflow with its own file, host, rights and size checks.

On 2026-08-21 the owner reprioritized the backend migration around the Property
journey. The complete Property model and one hotel plus one serviced-apartment
draft pilot now form the next slice. Posts follow after the Property schema,
media path, localization alignment and repeatable import workflow pass review.
This changes delivery order, not the accepted model boundaries or publishing gates.

On 2026-08-23 DLF Crest became the first Preview-backed ownership slice. Its published
Payload record is the only source for that slug, while Properties not yet claimed by
the ownership manifest stay snapshot-owned. The guarded importer remains limited to
one explicitly selected Property and the exact approved Preview database and Blob
store; Production, bulk apply, replacement, deletion and automatic publication stay
disabled. This validates the incremental boundary without approving candidate media
or reconstructed facts for Production. Sunder Nagar and Ahuja Residency Noida then
passed the same import, publication, no-fallback and source-removal boundary.

DLF and Noida's related-property selections are stable type-and-slug identities
stored on the Property, not self-referential Payload relationships. During the
incremental cutover, their cards resolve through the canonical merged listing source,
so editors can preserve the public order without creating incomplete duplicate
Property records. The identity remains valid when a destination later changes from
snapshot ownership to Payload ownership, and the temporary merged resolver is removed
with the final Property snapshot.

Shared City and Amenity dependencies retain stable import identities. Before any
hosted write, the importer now requires an existing dependency's source hash to match
the selected Property's normalized source, either finalized or as its exact pending
resume marker. A mismatch is a hard preflight conflict, preventing a later Property
from silently drafting or publishing copy changes into an already-live shared
dependency.

## Validation still required

- Complete the authenticated Preview-admin Media lifecycle proof, including rejection
  of direct client upload, remote-URL paste, forged stored file data, oversize upload,
  replacement and deletion. Complete decision 0004's shared-CMS activation gates
  before changing the Production connection. Keep destructive operations blocked
  until independent Blob backup and restore is proven.
- Confirm which Ahuja users hold administrator/publish authority and which agency or
  staff users are draft-only editors.
- Confirm the authoritative property fields, minimum-stay rules, media masters,
  translations, provider identifiers and factual conflicts already recorded in
  `research/` before finalizing the Property migration.
- Confirm the external consumer and response contract before treating `/api/v1` as a
  compatibility promise.
