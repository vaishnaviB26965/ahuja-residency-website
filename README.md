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
language selector cannot disagree. Both released locales publish reciprocal `en`,
`ja`, and `x-default` alternates.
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

English typography uses Jost and Marcellus. Japanese uses native Gothic and Mincho
font stacks, preferring Noto when installed, plus strict Japanese line breaking.
This avoids shipping the multi-megabyte CJK webfont payload.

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

The same gate covers Contact Us, its disabled form state, thank-you and booking
support states, and the Whistleblower Policy. Their metadata, accessible labels,
form controls, contact details, and visible copy must remain complete in both
languages. Careers is an intentional language-neutral redirect to the approved
external recruitment handoff; it has no local copy to translate.

The standalone FAQ page follows the same paired-content rule. FAQ groups,
questions, answers, metadata, and its contact call-to-action are selected by an
explicit locale, while stable group identifiers and referenced domains are audited
as invariants.

The Gallery and Testimonials follow that rule for metadata, headings, guest copy,
interactive labels, and their contact calls-to-action. Reviewed image URLs remain
locale-invariant, so they are not duplicated or used as translated copy.

Hotel and service-apartment listing pages use one shared `PropertyListings`
component.
Root and city metadata, city labels, property card titles, filter copy, and result
announcements are paired; stable slugs, filter values, and media URLs remain
invariant. The homepage and noindex property-search results reuse the same city and
property-title pairs rather than maintaining duplicate translation lists.

Five Property details still use the shared reconstruction snapshot and
exact-shape `src/content/property-details/en.json` and `ja.json` pairs. DLF Crest,
Sunder Nagar, Ahuja Residency Noida, AIR by Ahuja Residences, AR Suites KLJ Square,
Ahuja Residency SAGE, Ahuja Residences GCR, HAYs AIR by Ahuja Residences and AR
Suites Fontana Bay, AR Suites Jewels Royale, Ahuja Residency PARKLANE, Ahuja
Residency CITY CENTRE, Ahuja Residency CYBERCITY-2, Ahuja Residency DLF PHASE-2,
Ahuja Residency Mayfield Garden, Ahuja Residency CYBERCITY-1, AR Suites Sohna Road,
Mahindra Luminare, The Room – Central Park II, La-Lagune Gurugram, Castle Rock
Hiranandani Mumbai, The Metrozone by Ozone Group Chennai, Hines Elevate, IREO
Grand Arch, Suncity Platinum Towers, Defence Colony Delhi, Vasant Vihar Delhi,
78@Gokuldham Ahmedabad, ONE49 Ahmedabad, Shanti Niketan Delhi, The Crest –
Velachery, Chennai, DLF Primus Gurgaon, Anand Niketan, Emaar Digi Home, Kalhaar
Blues & Greens Ahmedabad and Emaar MGF The Vilas are explicitly
CMS-owned: their localized text, facts, relationships, booking configuration and
media are read
server-side from published Payload data instead. Related-property choices for DLF,
Noida, AIR, KLJ, SAGE, HAYs AIR, Fontana Bay, Jewels Royale, Parklane, City Centre,
Cybercity 2, DLF Phase 2, Mayfield Garden, Cyber City 1, AR Suites Sohna Road and
The Metrozone live in Payload. They resolve through
the canonical listing source used by listing and search pages while those
destinations are migrated. The loaders
validate paired arrays and editorial-block shapes before combining localized text
with shared facts, so
translated labels
cannot silently attach to the wrong image, amenity, room, or location. Runtime reads
only the requested locale, and a CMS-owned Property never falls back to its deleted
reconstruction record when Payload content is missing or unpublished.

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

The News listing and its nine retained articles share one paired
`src/content/news-posts/` source. Titles, excerpts, article bodies, metadata, image
alt text, share labels, related-post controls, and dates are locale-aware; slugs,
timestamps, author identifiers, media, and links are audited invariants. Internal
article links preserve the active locale.

The Blog homepage cards, listing, and all six pagination views share one paired
`src/content/blog-previews/` list. A preview is a post identity, title, and excerpt;
page numbers are derived views rather than stored content. All 49 Blog article bodies
live in exact-shape English and Japanese `src/content/blog-articles/` lists, while
`src/content/blog-posts.json` holds only the shared slug, date, and image. A missing
article in either language returns 404; the Blog loader has no cross-language or
reconstruction-snapshot fallback.

Files, components, types, and message groups use plain guest-facing terms such as
`PropertyListings` and `PropertyCityFilter`. Avoid CMS and SEO jargon such as
“archive” in code names unless the code truly implements that technical concept.

`src/i18n/public-routes.txt` freezes every retained public route identity and its
indexing or redirect policy. `pnpm route:audit` derives the same inventory from the
App Router and current property, Blog, and News sources; builds fail if the reviewed
manifest drifts or a guest page bypasses the shared locale-aware metadata contract.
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

The Property migration utility is dry-run-only by default and requires an explicit
`--slug` or `--all` audit. Local draft rehearsal additionally requires `--apply
--target=local`. A Preview apply requires one explicit `--slug`,
`--target=preview`, the reviewed branch-scoped environment and exact approved
Supabase and Blob identities. It completes database conflict and media-download
preflight before the first write, verifies every hosted image afterward, and refuses
hosted file replacement. Production, bulk apply and deletion remain disabled; a
separate guarded command publishes or unpublishes exactly one imported Property and
its referenced versioned dependencies.
After signing in to Payload, an editor can use a pilot Property's Preview action to
render that localized draft through the real guest template. Ordinary guest requests
use an explicit migration boundary: DLF Crest, Sunder Nagar, Ahuja Residency Noida,
AIR by Ahuja Residences, AR Suites KLJ Square, Ahuja Residency SAGE and Ahuja
Residences GCR, plus HAYs AIR by Ahuja Residences, AR Suites Fontana Bay and AR
Suites Jewels Royale, Ahuja Residency PARKLANE, Ahuja Residency CITY CENTRE and
Ahuja Residency CYBERCITY-2, plus Ahuja Residency DLF PHASE-2, Ahuja Residency
Mayfield Garden, Ahuja Residency CYBERCITY-1, AR Suites Sohna Road, Mahindra
Luminare, The Room – Central Park II, La-Lagune Gurugram, Castle Rock Hiranandani
Mumbai, The Metrozone by Ozone Group Chennai, Hines Elevate, IREO Grand Arch,
Suncity Platinum Towers, Defence Colony Delhi, Vasant Vihar Delhi,
78@Gokuldham Ahmedabad, ONE49 Ahmedabad, Shanti Niketan Delhi, The Crest –
Velachery, Chennai, DLF Primus Gurgaon, Anand Niketan, Emaar Digi Home, Kalhaar
Blues & Greens Ahmedabad and Emaar MGF The Vilas read
published Payload only, while the remaining five slugs
read the reviewed snapshot only. A slug
enters that list only after it has durable media, a recovery point, publication
approval and a reviewed cutover.
Neither path silently substitutes the other when content is missing or invalid. The
temporary merge is deleted after the final Property moves.

The English guest site is at `http://localhost:3000/`, Japanese is at
`http://localhost:3000/ja/`, and Payload is at `http://localhost:3000/admin/`.

- [ROADMAP.md](ROADMAP.md) — delivery phases and exit criteria
- [URL_MIGRATION.md](URL_MIGRATION.md) — canonical production-to-local public URL
  map and migration outcomes
- [AGENTS.md](AGENTS.md) — repository rules and verified commands
- [DEPLOYMENT.md](DEPLOYMENT.md) — Vercel and Supabase environment topology,
  release procedure, verification, and rollback boundaries
- [`decisions/0001-platform-stack.md`](decisions/0001-platform-stack.md) — accepted
  platform architecture and validation gates
- [`decisions/0002-cms-content-and-api-boundary.md`](decisions/0002-cms-content-and-api-boundary.md)
  — accepted minimal CMS model, API boundary, migration contract, and first slice
- [`decisions/0003-incremental-property-cutover.md`](decisions/0003-incremental-property-cutover.md)
  — strict record-by-record Property ownership, deletion and rollback boundary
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
