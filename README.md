# Ahuja Residences Website

Brand-owned Next.js and Payload CMS website for Ahuja Residences. The goal is a
fast, trustworthy mobile experience that helps guests find the right property and
book directly.

English remains available at the existing unprefixed public URLs. Japanese is
published at `/ja/` with the same stable path beneath that prefix. Guest routes are
internally nested under one locale segment; locale routing does not change Payload
or PostgreSQL.

`src/i18n/locales.ts` owns the public-locale release gate. Public URL construction
is centralized in `src/i18n/public-urls.mjs`, and page metadata composes from that
same policy so routing, canonicals, language alternates, the sitemap, and the
language selector cannot disagree. Localized route families publish reciprocal
`en`, `ja`, and `x-default` alternates.
`/en/...` permanently normalizes to unprefixed English, while reviewed legacy
Japanese slugs permanently redirect to their same-page `/ja/...` canonical; the
complete source-to-destination map lives in `URL_MIGRATION.md`.

Fixed interface copy is stored in exact-shape `messages/en.json` and
`messages/ja.json` dictionaries; typechecking fails if their keys diverge. The shared
header and footer use those dictionaries, and the language selector keeps the guest
on the equivalent page while preserving search parameters.

The fixed property template chrome and booking/enquiry panel use the same audited
dictionaries, including section labels, controls, form states, accessible names,
and ICU-formatted values.

Payload uses the same `en | ja` locale definition for editor-owned fields. Its
global fallback is disabled, so a missing Japanese value stays missing instead of
silently rendering English. Slugs and property types remain locale-invariant.

The clean and explicit `current` guest experience preserves the established Jost
body and Marcellus display typography. The explicit `new` review experience uses
Archivo for body and interface text and Newsreader for English display text.
Japanese `new` pages preserve those faces for Latin glyphs, use Shippori Mincho for
Japanese display text, and use a native Gothic stack for Japanese body and interface
text, preferring Noto Sans JP when installed. Japanese `current` pages retain their
native Gothic and Mincho stacks. Strict Japanese line breaking remains enabled.
Keeping the Japanese sans face native avoids forcing a large CJK body-font download.

The unfinished preliminary designs are being adopted as the target direction through
reviewable, opt-in slices. The homepage owns the first complete composition: its new
editorial story, stay-type, managed-housing, trust, dining, meetings, and FAQ sections
use the scoped redesign palette and shared Action components. The hero,
managed-housing, dining, and meetings images resolve from existing published
Property and Venue media relationships. The two stay-type category images and
publication logos are fixed design artwork optimized under `public/images/home-new`,
while property cards and shared media remain owned by published Payload records. The
four homepage review excerpts, approved statistics, and exact preliminary-design FAQ
selection are homepage-only editorial content in the paired redesign files; the
standalone Testimonials and FAQ routes remain CMS-owned. The single redesign
`Explore properties` carousel and its `View all stays` destination reuse the existing
all-property search ordering, so every published Hotel and Service Apartment appears
without a second hardcoded inventory. That noindex search route now owns an opt-in
All Stays composition with the same destination and stay-length query contract,
Hotel and Service Apartment filters, localized CMS summaries and images, and verified
detail links; its clean and explicit `current` variants retain the established grid.
The `/food-beverages/` route similarly owns the opt-in Restaurants composition:
it groups the three published Café Breeze venues, features Asagao, and retains the
Warm Welcome Café and Atrium Restaurant that the preliminary HTML omits. All six
venue identities, summaries, images, and links still come from the existing Venue
query. Venue-specific table actions keep the current local telephone handoff; no
general reservation form or guest-data delivery path is implied by the new styling.
The `/managed-housing/` route owns the opt-in Long Stays visual slice. It applies
the supplied split-page rhythm, warm neutrals, editorial hierarchy, and dark contact
panel to the route's existing paired corporate-housing content without adding a CMS
query. Its visible five-field enquiry surface mirrors the page-specific production
form but remains explicitly disabled; the current local Contact Us page and Central
Reservations telephone link stay active until the production WordPress enquiry
delivery contract and the target's broader month-plus product claims are approved.
The `/restaurants-banquet/` route owns the opt-in combined Events composition from
the supplied `events.dc.html`. It keeps all four current event categories and their
meeting or banquet links, all three city summaries and links, all three guest
stories, and every capacity row whose Venue remains published. The narrower
`/meetings/` and `/banquets/` routes keep their current bodies on clean and explicit
`current` URLs; their `new` variants retain those same details and actions while
adopting the shared Events typography, surfaces, spacing, and capacity-table rules.
Proposal and contact actions use the existing telephone and local Contact Us
handoffs; no event form or guest-data delivery behavior is inferred from the
styling.
The `/about-us/` route owns one opt-in About composition spanning the supplied
`story.dc.html` and `team.dc.html` directions because the current public information
architecture already combines both under `#overview` and `#our_team`. It retains all
current introduction, statistics, offering, promise, value, director, leadership,
and contact content, and reuses the existing sister-company records rather than the
mockups' shortened snapshots. The supplied archival image is optimized local artwork;
reusable people and service imagery keeps its current source. The unavailable Ahuja
Rentals domain is not exposed as a working action, while the verified local
Hospitality Services page remains reachable for the group.
The `/faqs/` route owns the opt-in Help composition from `help.dc.html`. It uses all
19 FAQs from the published CMS Page, the current Contact and Site Settings telephone,
email, office, and CTA data, and only verified local journeys. Mockup-only booking
management, WhatsApp, support-hours, response-time, and service-availability claims
remain absent until their product and operating contracts are verified.
The `/gurugram/` route keeps its established dining-and-events page on clean and
`current` URLs while its opt-in destination composition previews
`destination-gurugram.dc.html`. That preview combines all 26 published Gurugram
Property records with all five current event groups and their resolved Venue records;
it does not repeat the mockup's stale 11-property count, prices, or unsupported
availability and monthly-rate controls.
Property details own the next shared
composition: every Hotel and Service Apartment uses the same CMS-driven
`?design=new` template, while galleries, room types, maps, surroundings, floor plans,
testimonials, and FAQs render only when that property's published record contains
them. The redesign reuses each property's current summary, amenities, media,
booking-provider handoff or enquiry state, and related-property relationships; it
does not synthesize missing records or property-specific fallback content. Other page
families without dedicated preliminary HTML now have an MVP pattern-led review
variant rather than a speculative bespoke composition. The 89-route pass covers 11
Hotel and Service Apartment listings, the News archive and all 62 Blog/News details,
four restaurant/event details, New Delhi and Pune, Hospitality Services and Partner
With Us, Contact, Gallery and Testimonials, Booking Confirmation, Thank You and the
Whistleblower Policy, plus the English-only Web Stories archive. Each `new` body
keeps its current information architecture, real CMS or paired content, metadata,
structured data, and working actions while applying the closest completed family's
typography, color, spacing, card, image, rule, and responsive language. No new CMS
field, data source, public route, price, claim, filter, form, booking behavior, or
frontend fallback record was introduced. The extracted system, responsive
limitations, implemented boundary, and deferred work are recorded in
[`research/preliminary-design-system-2026-09-01.md`](research/preliminary-design-system-2026-09-01.md).

Every standard public page accepts explicit `?design=current` and `?design=new`
review URLs in every deployment. The clean URL and unknown values retain the current
guest layout; valid review URLs show a localized comparison control for that same
path, preserve its other query values, and are marked noindex. A page without an
approved new body composition continues to render its current page content in both
modes; the approved shared header and footer preview still follows the explicit mode
so the same high-level shell can be compared across the site. The shared primary
navigation carries an active review mode between pages without using cookies or
changing clean guest URLs. The homepage `new` variant uses paired English and
Japanese redesign copy plus shared published Property and Venue queries. It
deliberately retains the current location-and-stay-length search because it works
across bookable and enquiry-only properties, and carries the review mode
through search results.
Unsupported date, guest, live-availability, price, and monthly-rate controls remain
excluded until each has an approved booking or enquiry function. Mockup-only shell
actions such as WhatsApp, Manage Booking, and a universal Book a Stay control are
also omitted until the product owner maps each one to a verified local function or
chooses to omit it. The All Stays redesign also omits the preliminary amenity and
neighbourhood filters, price-pin map, availability actions, and long-stay quote
handoff until their complete data and product contracts are approved. Property
redesign sections follow the same rule: preliminary
prices, aggregate ratings, policies, room inventory claims, and addresses do not
render without a verified current source. Missing data does not block supported
styling or composition; the affected section is omitted and the product/design
follow-up remains tracked in `ROADMAP.md`. Across every redesign, supplied HTML is
the visual and editorial direction, while published CMS records, paired repository
content, verified local routes, and confirmed production behavior remain the factual
and functional source of truth. A shorter or incomplete mockup never silently drops
real records. The temporary review surface and both variants must be
consolidated before launch as tracked in
[`ROADMAP.md`](ROADMAP.md).

`pnpm locale:audit` additionally rejects missing, extra, blank, malformed, or
placeholder-incompatible fixed messages, plus untranslated or English-only values
outside the explicit invariant allowlist. It also rejects guest-facing literals in
route families declared localized by `scripts/localized-source-audit.mjs`, so new
copy cannot bypass the paired content files. It runs automatically before every
build, followed in the same command by route, indexing-policy, and localized-metadata
coverage checks.

Long code-owned page content lives in paired `src/content/<family>/en.json` and
`ja.json` files. The same audit rejects changed structure, missing values, and
changed invariant URLs or identifiers; runtime selection requires an explicit
locale and has no fallback branch.

Payload is reserved for repeatable editorial families and reusable records: for
example Properties, Posts, shared Media, FAQs, Testimonials, and other content
whose common template or relationships justify an editor workflow. A unique page
does not move into the CMS merely because it contains copy. One-off routes such as
the Whistleblower Policy remain in their paired frontend content files until a real
reuse or independent editorial requirement justifies migration.

The same gate covers Contact Us, its disabled form state, thank-you and booking
support states, and the Whistleblower Policy. Their metadata, accessible labels,
form controls, contact details, and visible copy must remain complete in both
languages. Careers is an intentional language-neutral redirect to the approved
external recruitment handoff; it has no local copy to translate.

The Gallery, FAQ, and Testimonials routes are CMS-owned. Three fixed localized Page
records own their metadata, headings, copy, and ordered relationships to reusable
Media, FAQ, and Testimonial records. Site Settings owns their shared contact
call-to-action. Published guest queries have no frontend fallback: unpublishing one
of these Pages removes both localized routes and both sitemap entries while leaving
its reusable dependencies intact. The paired Gallery content files retain only
interface labels for tabs, lightbox controls, and announcements.

Web Stories are an English-only Payload family because their shared AMP template,
ordered slides, layered artwork, posters, actions, and publication workflow are
reused across all 31 Stories. The archive and detail routes read published CMS
records with no frontend fallback. Production's Japanese Story URLs duplicate the
English content, so they permanently redirect to the matching English canonical
instead of creating a second editable locale.

Dining, meeting, banquet, and event routes reuse published Payload Venue records for
the 16 repeated venue identities, localized summaries, parent Properties, and keyed
Media. Their route-specific storytelling, SEO, layout, capacity figures, labels, and
interaction copy remain in paired frontend content. Unpublishing a Venue removes it
from every reusable card and capacity consumer without replacing the bespoke pages
with a generic CMS page builder.

Hotel and service-apartment listing pages use one shared `PropertyListings`
component.
Root and city metadata, city labels, property card titles, filter copy, and result
announcements are paired; stable slugs, filter values, and media URLs remain
invariant. The homepage and noindex property-search results reuse the same city and
property-title pairs rather than maintaining duplicate translation lists.

All 41 Property details are CMS-owned. Their localized text, facts, relationships,
booking configuration and media are read server-side from published Payload data.
Related-property choices resolve through the same published listing source used by
listing and search pages. The retired reconstruction snapshot and ownership bridge
have been deleted, so missing or unpublished CMS content returns the explicit guest
state instead of falling back to stale frontend data.

## Booking and property enquiries

The 16 hotel detail pages send `Book Now` to the same provider and property account
observed on production: 12 use BookMyStay and four use Sabre SynXis. The handoff
preserves production's dates, occupancy, room handling, campaign parameters,
Japanese notice, and same-tab navigation. Serviced apartments remain enquiry-only.

Property enquiry fields remain visible but disabled. Do not send guest data to the
legacy WordPress forms as a migration fallback. The exact production behavior,
provider map, query contract, responsive measurements, and remaining enquiry launch
requirements are recorded in
[`research/public-site/booking-redirects-2026-08-21.md`](research/public-site/booking-redirects-2026-08-21.md)
and [`ROADMAP.md`](ROADMAP.md).

Payload is the sole content and publication source for the 53 retained Blog articles
and nine News articles. Editors manage localized titles, excerpts, bodies, metadata,
images, tags, dates, types and News authors in one Post collection; the homepage,
Blog pagination, News listing, article details, related cards and sitemap all read the
same published records. The checked-in public-route manifest retains the reviewed
article URL inventory, while unpublishing removes a Post from every guest consumer
without a reconstruction fallback. Paired `blog-page` and `news-page` content owns
only the static listing-page titles, metadata, and opt-in redesign interface copy.
The Blog redesign restyles the real nine-post CMS pages without adding the preliminary
HTML's unsupported topic or month filters; their product and data-model decision is
tracked in `ROADMAP.md`. The News archive and all Blog and News detail routes reuse
that editorial language while keeping each published article, Blog tags, News share
actions, metadata, structured data, and related-record behavior owned by the existing
Post flow.

Files, components, types, and message groups use plain guest-facing terms such as
`PropertyListings` and `PropertyCityFilter`. Avoid CMS and SEO jargon such as
“archive” in code names unless the code truly implements that technical concept.

`src/i18n/public-routes.txt` freezes every retained public route identity and its
indexing or redirect policy. It is also the code-owned route registry for the 41
Payload Properties; it owns URLs, not their content or publication state.
`pnpm route:audit` derives the same inventory from the App Router, reviewed Property
and Web Story routes, and Blog and News sources; builds fail if the manifest drifts
or a guest page bypasses the shared metadata contract. English-only Web Stories use
the explicit `index-en` policy, which emits only `en` and `x-default` alternates.
The sitemap reads that manifest and includes only indexed routes for released
locales. A manifest-owned Property remains listed only while its published Payload
record exists; unpublishing or deleting it refreshes the sitemap without restoring
the frontend snapshot. Robots policy keeps admin/API routes and GPTBot out while
allowing search and answer-engine crawlers needed for discovery.

JSON-LD is rendered from the same localized content guests can see. The homepage
publishes the organization identity and the FAQ page publishes its visible question
and answer pairs. Property details publish their visible lodging type, description,
images, amenities, accommodations, and navigation hierarchy. Hidden offers, prices,
availability, ratings, or unsupported claims are not generated. Blog and News details
publish their localized article identity, source publication date, image, publisher,
and navigation hierarchy from the same paired post records used by the page.

## Local development

```bash
nvm use
corepack enable
pnpm install
docker compose up -d --wait postgres
pnpm payload migrate
pnpm dev
```

When a local database contains records restored from the reviewed shared CMS, set
`BLOB_PUBLIC_HOSTNAME` in an ignored `.env.development.local` file so guest pages
read those public objects directly. Local read-only rendering does not need a
`BLOB_READ_WRITE_TOKEN`; keep that write credential out of the local guest runtime.

After signing in to Payload, an editor can use each implemented CMS Preview action to
render the latest draft through the real guest template. Payload `_status` remains the
only release state; ordinary guests read published content. Protected Preview and
Production use the shared CMS data plane activated on 2026-09-02. The publication
boundary is recorded in [0004](decisions/0004-shared-cms-publication-boundary.md),
[DEPLOYMENT.md](DEPLOYMENT.md) owns the current topology and release procedure, and
the dated cutover evidence is in
[shared-cms-production-activation-2026-09-02.md](research/shared-cms-production-activation-2026-09-02.md).

The English guest site is at `http://localhost:3000/`, Japanese is at
`http://localhost:3000/ja/`, and Payload is at `http://localhost:3000/admin/`.

- [ROADMAP.md](ROADMAP.md) — delivery phases and exit criteria
- [URL_MIGRATION.md](URL_MIGRATION.md) — canonical production-to-local public URL
  map and migration outcomes
- [AGENTS.md](AGENTS.md) — repository rules and verified commands
- [DEPLOYMENT.md](DEPLOYMENT.md) — current environment topology, shared-CMS
  activation gates, release procedure, verification, and rollback boundaries
- [`decisions/0001-platform-stack.md`](decisions/0001-platform-stack.md) — accepted
  platform architecture and validation gates
- [`decisions/0002-cms-content-and-api-boundary.md`](decisions/0002-cms-content-and-api-boundary.md)
  — accepted minimal CMS model, API boundary, migration contract, and first slice
- [`decisions/0003-incremental-property-cutover.md`](decisions/0003-incremental-property-cutover.md)
  — strict record-by-record Property ownership, deletion and rollback boundary
- [`decisions/0004-shared-cms-publication-boundary.md`](decisions/0004-shared-cms-publication-boundary.md)
  — accepted shared-data target, native draft/published release boundary, and
  activation gates
- [`research/cms-workflow-2026-07-31.md`](research/cms-workflow-2026-07-31.md) —
  dated stakeholder and authenticated CMS workflow evidence
- [`research/wordpress-current-state-map-2026-07-31.md`](research/wordpress-current-state-map-2026-07-31.md)
  — canonical read-only map of production content, code, media, integrations, and
  migration unknowns
- [`research/property-cms-mvp-2026-08-21.md`](research/property-cms-mvp-2026-08-21.md)
  — Property schema boundary, pilot evidence, import guarantees, conflicts and
  cutover gates
- [`research/public-site/`](research/public-site/) — dated public-site evidence
- [`third_party/ponytail/`](third_party/ponytail/) — pinned Ponytail references
