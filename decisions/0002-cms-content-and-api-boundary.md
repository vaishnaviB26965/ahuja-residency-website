# 0002 — CMS content and API boundary

Status: Accepted; the Property cutover follows [0003](0003-incremental-property-cutover.md)
and is complete. The environment and publication boundary was superseded on
2026-09-02 by [0004](0004-shared-cms-publication-boundary.md). Implementation and
remaining scope were reconciled on 2026-09-08.

Date: 2026-08-21

## Context

At the time of this decision, the reconstructed public site rendered from typed JSON
and TypeScript snapshots. Payload contained Users and a minimal Properties collection with only a
localized name, invariant slug and property type, localized city, and localized
summary. Production and staging contained no Property records.

The accepted launch scope included 41 properties, 49 Blog posts, 9 News posts and 24
standard pages. The WordPress inventory later grew to 53 Blog posts; the same Post model
now owns all 53 without changing this boundary. The model also covers shared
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

This table records the implemented ownership boundary, with deferred scope named
explicitly. Counts and migration history belong in dated research.

| Model | Kind | Purpose and boundary |
| --- | --- | --- |
| Users | Collection | Authentication plus `administrator` and `editor` roles. Administrators manage users and publishing; editors create and update drafts. |
| Media | Upload collection | Approved master files, localized alt text, decorative state, credit/rights notes, protected import provenance. Hero crops belong to Property relationships rather than shared Media metadata. Files live in Payload-managed public Vercel Blob, not PostgreSQL or Vercel's ephemeral application filesystem; decision 0004 owns the environment topology. |
| Cities | Collection | Reusable city identities with invariant slug, localized display name and archive SEO. A city identity is distinct from each city/type listing; route topology stays in code. |
| Amenities | Collection | Reusable localized label, invariant icon key and a small category enum. Properties select amenities instead of repeating labels and icons. |
| Properties | Collection | The independently published hotel or serviced-apartment record described below. Rooms, floor plans, nearby places and booking configuration remain embedded because they belong to one property. |
| Posts | Collection | Blog and News in one collection, distinguished by an invariant `postType`. Owns localized title, excerpt, body and SEO plus publish date, image and tags. |
| FAQs | Collection | Reusable localized question and answer records selected by Properties and the FAQ Page. |
| Testimonials | Collection | Reusable approved quote, attribution and source evidence selected by properties or pages. A rating is stored only when its source and use are approved. |
| Services | Deferred collection | Add only when the same service records are actually reused across public consumers. The current Managed Housing, Partner With Us and Hospitality Services routes have distinct content shapes and remain frontend-owned. |
| Venues | Collection | Dining, meeting and banquet records, with localized summaries, parent Property relationships and keyed Media. Capacity facts and route storytelling remain in paired frontend content. |
| Pages | Collection | Fixed records only for page families whose reusable relationships justify CMS ownership. A unique route remains in paired frontend content by default. Page records are keyed to code-owned routes and templates and never expose arbitrary layout, CSS or page-builder controls. |
| Site Settings | Global | Legal identity, contact channels, social profiles, logos, footer content and default SEO. Navigation topology remains in code. |
| Web Stories | Collection | English-only versioned Stories with ordered slides, layered artwork, posters and actions for a constrained AMP template; Japanese URLs redirect to English. |
| Homepage | Frontend route | Its unique copy, layout and curated presentation remain in paired frontend content. It reads reusable Properties, Posts and Venues from their canonical collections. The approved redesign review excerpts, FAQ selection and business statistics remain homepage-specific paired content; they do not replace the standalone CMS families. Business totals need an approved source and scope, which may exceed this site's listed inventory. |

Gallery content uses Media relationships on the relevant Property, Venue or Page.
The frontend homepage composition reads its shared imagery from those records. A
separate Gallery collection requires independently published, reusable albums.

### Property boundary

Properties contain these editor-facing groups:

- **Identity:** localized name, invariant slug and type, City relationship, listing
  presentation/order and published state. Structured minimum-stay eligibility remains
  deferred pending approved data; discovery still uses the temporary classification
  tracked in ROADMAP.md.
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

The implemented Pages collection has three fixed keys: Gallery, FAQ and
Testimonials. It owns localized headings and SEO, hero media, and each template's
required ordered relationships and introduction fields. It has no generic section
or block library. New layouts or page families require a reviewed code change.

## Application and endpoint boundary

```mermaid
flowchart LR
    editors["Editors"] --> admin["Payload admin"]
    admin --> database["Payload and PostgreSQL"]
    pages["Next.js Server Components"] --> local["Typed Payload Local API queries"]
    local --> database
    external["Approved external consumers"] -. Deferred .-> publicApi["Versioned read-only API"]
    publicApi -. Deferred .-> local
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
| `/api/v1/properties` | Deferred; not implemented | Read-only, versioned, locale-explicit list/search contract using the same published query service as guest pages. |
| `/api/v1/properties/[slug]` | Deferred; not implemented | Read-only structured property detail, policies and approved booking capability for external discovery or assistants. |

An approved external consumer and response contract are prerequisites for the
versioned property API. It would return stable public identifiers and business fields,
not Payload's internal document shape, and could claim live price or availability
only when an approved provider API supplies and revalidates them.

First-party enquiry delivery is unimplemented; visible forms remain disabled. When
its delivery contract is approved, use Server Actions with server-side validation
and appropriate authentication or anonymous abuse controls. Enquiries will not be
stored in Payload by default. Provider webhooks or a public write API require a
concrete vendor contract defining authentication, replay protection, idempotency,
retention and error handling.

### Preview and cache behavior

- Published reads use one server-only content module per domain. Cross-request
  caches and their collection/record tags run only in Production; Preview and local
  reads are direct under decision 0004.
- Payload publish/unpublish hooks invalidate the relevant tags. A slight stale window
  is acceptable for editorial content; preview reads bypass the published cache.
- Preview authorizes the current Payload user before requesting `draft: true`; a
  guessable query secret alone is insufficient.
- Ordinary editorial updates do not require a code deploy. Persisted Property and
  Post slugs/types, resource Page keys and Web Story identities are protected by
  hooks. Any changed or new indexed identity requires an approved URL migration,
  matching code/route-manifest changes and a reviewed data migration where needed.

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

## Implementation history and hosted media

The initial 2026-08-21 foundation used isolated environments; R2 was replaced by
Vercel Blob before hosted media publication. Blob was selected because hosting
already ran on Vercel, Payload supplied an official adapter, and the connected store
reduced account and credential setup. Property cutover completed on
2026-08-29 and its temporary snapshots, ownership bridge and importer were removed.
Posts, resource Pages, Venues and Web Stories followed. Shared Preview/Production
activation completed on 2026-09-02. Earlier separate-store and snapshot instructions
are historical, not current operating procedures.

See the [foundation evidence](../research/cms-foundation-local-verification-2026-08-21.md),
[migration evidence](../research/staging-cms-verification-2026-08-22.md), and
[activation evidence](../research/shared-cms-production-activation-2026-09-02.md).
[DEPLOYMENT.md](../DEPLOYMENT.md) owns current release and recovery operations.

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

## Remaining validation

[ROADMAP.md](../ROADMAP.md) owns open work: approved administrator handover and an
authenticated editorial smoke test, factual/media/translation approval, operational
backup and restore readiness, enquiry delivery and any approved external API
consumer. Shared-CMS activation and the archive extraction proof do not constitute
content-rights approval or permission to enable destructive Media operations.
