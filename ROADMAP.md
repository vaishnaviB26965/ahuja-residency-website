# Roadmap

Target: a production-quality launch in roughly 10–14 weeks after access, scope,
content ownership, and booking-provider cooperation are confirmed.

## 1. Discovery and access

**Do**

- Get access to the current WordPress admin, source repository and deployment history,
  hosting files/database and backups, domain, analytics, Search Console, booking engine,
  PMS, CRM, and relevant vendor contacts.
- Inventory public URLs, property pages, content, media, forms, scripts, plugins,
  integrations, and current operating costs.
- Establish current traffic, rankings, speed, enquiries, and direct-booking conversion.
- Confirm stakeholders, approval owner, target editorial roles, launch scope, languages,
  and budget.
- Document the current and target draft, preview, approval, publishing, and agency
  handover workflows.

**Exit when**

- We know what exists, what performs, what must migrate, and which external systems
  constrain the build.

## 2. Product and content model

**Do**

- Map the guest journey from landing page to completed booking.
- Map how authorized assistants could discover, compare, and initiate the same journey
  without creating a separate source of truth.
- Define property, room, amenity, offer, dining, event, location, and policy content.
- Define editor-readable blog and property workflows using representative updates from
  the current agency-operated process.
- Follow the accepted CMS content and endpoint boundary in
  [`decisions/0002-cms-content-and-api-boundary.md`](decisions/0002-cms-content-and-api-boundary.md).
  Before applying the CMS foundation outside local development or importing content,
  provision separate object storage, review the generated migration, and complete its
  staging verification gates.
- Separate required launch features from later ideas.
- Identify missing, outdated, or low-quality copy and photography.

**Exit when**

- One structured content model covers the portfolio and the launch scope is agreed.

## 3. Prototype and validate

**Do**

- Create the visual direction and design the homepage, search/listing, property page,
  and booking handoff.
- Build a mobile-first prototype using representative real content.
- Test it with Ahuja stakeholders and a small set of realistic guest tasks.

**Exit when**

- The core journey and visual direction are approved before full development.

## 4. Choose architecture and scaffold

**Do**

- Select the smallest suitable frontend, CMS, database, hosting, and media setup.
- Prove the booking integration with a thin technical spike.
- Define environments, ownership, backups, monitoring, and deployment.
- Add only the required build, test, lint, and CI tooling.

**Exit when**

- The risky integrations work and Ahuja owns every account and repository.

## 5. Build the core platform

**Do**

- Build the public pages, navigation, property discovery, property templates, forms,
  CMS workflow, SEO fields, media handling, and analytics events.
- Integrate the certified booking engine without handling card data ourselves.
- Add accessibility, responsive behavior, error states, and automated checks as each
  flow is built.
- Keep file, component, type, and message names understandable without CMS or SEO
  vocabulary. Review every slice for plain, descriptive names and rename jargon as
  part of that slice rather than preserving compatibility aliases.

**Current reconstruction cleanup ledger**

- [ ] Complete the incremental Property cutover defined in decision 0003.
  DLF Crest, Sunder Nagar, Ahuja Residency Noida, AIR by Ahuja Residences, AR
  Suites KLJ Square, Ahuja Residency SAGE, Ahuja Residences GCR, HAYs AIR by
  Ahuja Residences, AR Suites Fontana Bay, AR Suites Jewels Royale and Ahuja
  Residency PARKLANE, Ahuja Residency CITY CENTRE, Ahuja Residency CYBERCITY-2,
  Ahuja Residency DLF PHASE-2, Ahuja Residency Mayfield Garden, Ahuja Residency
  CYBERCITY-1, AR Suites Sohna Road, Mahindra Luminare, The Room – Central
  Park II, La-Lagune Gurugram, Castle Rock Hiranandani Mumbai, The Metrozone by
  Ozone Group Chennai, Hines Elevate, IREO Grand Arch, Suncity Platinum Towers,
  Defence Colony Delhi, Vasant Vihar Delhi, 78@Gokuldham Ahmedabad, ONE49
  Ahmedabad, Shanti Niketan Delhi, The Crest – Velachery, Chennai, DLF Primus
  Gurgaon, Anand Niketan, Emaar Digi Home, Kalhaar Blues & Greens Ahmedabad and
  Emaar MGF The Vilas
  are published in English and Japanese against the exact Preview
  backend, their frontend runtime
  records are deleted, and the ownership manifest contains exactly those 36
  Properties. The other five Properties remain snapshot-owned. All 16 Hotels are now
  CMS-owned; the remaining snapshot and frontend booking map contain no Hotel
  records.
  Current-public media and reconstructed facts are approved for this Preview
  migration only; Production still requires explicit rights, credit and fact
  decisions. The 56 unreferenced Blob artifacts from
  the corrected DLF attempt still need separately approved cleanup.
  Authenticated Draft Mode previews render imported pilots through the real guest
  template and Payload relationships. Property publish, unpublish and delete now
  invalidate the concrete localized outputs plus both dynamic Property-detail route
  patterns. The published-listing cache is deployment-scoped and tag-invalidated
  after edits, so a new deployment cannot inherit a previous deployment's CMS
  result. The staging foundation and exact remaining
  gates are recorded in
  [`research/staging-cms-verification-2026-08-22.md`](research/staging-cms-verification-2026-08-22.md).
  Continue to publish and switch shared Preview state one Property at a time, remove
  each completed Property's detail, listing, booking and homepage runtime snapshot in
  the same reviewed batch, and verify every consumer in both locales. A CMS-owned slug
  or type is immutable until an approved
  URL migration updates the ownership boundary. Unpublished owned Properties return
  404 at detail URLs and are omitted from listings, search, homepage and sitemap;
  they never restore deleted snapshot content. Resolve recorded dependency conflicts
  before their affected records move. After Property 41, delete the ownership bridge
  and all remaining Property snapshot infrastructure.
  The protected Preview deployment has passed hosted detail, listing, search,
  homepage, sitemap, cache, related-card and runtime-log checks through Emaar MGF The Vilas in
  both locales. Each completed Property has a reversible unpublish/republish
  no-fallback proof at its approved batch cadence. GCR's lifecycle
  rehearsal exposed and fixed a related-card
  edge while the referenced Property is unpublished; the final hosted rehearsal
  proved every affected referring page remains available without a fallback card.
  Replace the retained migration-only staging administrator with an approved owner
  account before routine editor use, and prove the browser Media boundary before
  editor uploads. AIR, KLJ and SAGE passed narrow-viewport English and Japanese
  local checks against the exact Preview database and Blob store; repeat the
  narrow-viewport pass on a hosted deployment before Production. Also prove
  independent Blob recovery and approve each migrated Property's content and media
  for that environment. Exact dated import, backup, lifecycle and QA evidence is
  recorded in
  [`research/staging-cms-verification-2026-08-22.md`](research/staging-cms-verification-2026-08-22.md).
  Continue the remaining five Properties one at a time. Media for one Property may be
  downloaded, verified and uploaded as a batch after its complete read-only preflight
  and fresh recovery point; concurrent or bulk cross-Property import, publication and
  public cutover remain disabled. Ownership entry, bilingual QA and frontend-source
  deletion stay property-specific, while up to three independently complete Properties
  may share one coherent reviewed batch commit. Rotate the retained staging database password
  once the Property migration is complete, before routine editor or Production use.
  For the remaining migration, keep one remote-state writer while read-only agents
  prepare up to the next three Properties. Keep a fresh verified checkpoint per
  Property, then close every batch of at most three with the complete test, lint,
  typecheck, locale, route, build, protected-deployment and isolated-restore gate.
  Repeat the full gate immediately after a shared contract change or suspicious
  result. The fresh public-schema post-lifecycle Emaar MGF The Vilas archive is the
  current checkpoint. It is 920,687 bytes, mode `0600`, has SHA-256
  `9f8291b338d7de9c6e15714918965aef4f601cde84526a62ccc85f606139bd0b` and 904
  PostgreSQL 17 catalog entries. The authoritative Preview state is eight migrations,
  527 Media, seven Cities, 124 Amenities, 40 FAQs, 59 Testimonials, 36 Properties
  and one User, with The Vilas published at sort order 18 after its no-fallback
  lifecycle. The last isolated PostgreSQL 17 restore remains the immediately prior
  post-Kalhaar batch-boundary proof; no schema changed in this one-Property batch.
  Protected Preview deployment `dpl_AmwUviSaVjHaVLMUjUjCe7mZXAeG` is Ready from
  the verified compressed prebuilt upload. Hosted English desktop and Japanese 390px
  The Vilas details, service-apartment roots, Gurugram listing, search, homepage and
  sitemap entries passed with one localized H1, the exact eleven-image graph, no
  stale Delhi claim or incomplete nearby row, and the disabled enquiry boundary;
  error-level runtime logs were empty.
  No Production deployment or promotion occurred.
  The remaining five-Property decision ledger is now exact:
  - Central Park needs licensed, unwatermarked replacements for its three visible
    Square Yards floor plans, or explicit approval to remove that visible section.
  - DLF Park Place needs clean licensed masters for six branded Park Heights/Park
    Towers component plans and an approved replacement or removal for the unrelated
    The Belaire seventh plan.
  - DLF Belaire needs clean licensed replacements or explicit rights for its seven
    visible PropTiger-watermarked floor plans.
  - M3M Golf Estate needs explicit redistribution, credit and people clearance, or
    clean masters, for all twelve visibly marked `Actual Project Images` heroes.
  - Central Park Belgravia needs a clean primary image or explicit redistribution
    and brand-use approval for the baked-in Central Park wordmark.
  Do not import or publish any of these five until its stated exit criteria are
  satisfied.
  Kalhaar is complete only for isolated Preview. Production still requires durable
  rights and credit for its six property photos and icon set, and owner verification
  of the acreage, travel time, offered-villa/service claims, amenities and all seven
  nearby descriptions and distances.
  Emaar MGF The Vilas is likewise complete only for isolated Preview. Production
  still requires durable rights and credit for its twelve property photos and 27
  icon files, confirmation of the 29 visible Amenities, ten retained nearby
  distances, the official MGF-supported project description and enquiry delivery.
- [ ] Replace the hardcoded `slides` data in `HomeHero.tsx` and the homepage
  section copy, headings, CTA labels, and images in the route-specific `home/`
  components with a typed Payload Homepage global and Media relationships.
- [ ] Replace the reconstructed `/blogs/search-listing/` listings and location
  options, currently derived from the hardcoded property arrays, with published
  Property queries and an explicit default sort value. Preserve the public
  `field[ap_locations]`, `field[ap_how-many-days]`, and `post_type` query contract
  unless it receives an approved migration outcome. Replace the temporary
  hotel-versus-serviced-apartment stay-length classification and Parklane exception
  with approved structured eligibility or minimum-stay data before enabling booking.
- [ ] Replace the hardcoded `homeStatistics` data in `HomeStatistics.tsx` with
  authoritative computed property, room, city, and founding-year data. Keep only
  verified non-computable claims in Site Settings.
- [ ] Replace the hardcoded `stayFeatures`, `hotelCards`, `apartmentCards`,
  `hotelFaqs`, and `apartmentFaqs` data in the corresponding `home/` components
  with Homepage relationships, filtered Payload Property queries, and shared
  structured FAQ records. Extend the existing Property model instead of creating
  a separate card model.
- [ ] Replace the hardcoded `hospitalityServices` data and the shared frontend Blog
  snapshot used by the homepage and Blog routes with structured Service/Partner
  relationships and latest or explicitly featured published Post queries.
- [ ] Replace the hardcoded About page copy, statistics, offering cards, values,
  director biographies, team profiles, external profile links, and production media
  in `about-us/_components/` with approved Payload editorial content and Media
  relationships.
- [ ] Replace the hardcoded Managed Housing, Partner With Us, and Hospitality
  Services page and SEO copy, contact details, leadership references, and temporary
  production media URLs with approved structured Payload content and Media
  relationships. Verify quantitative portfolio and tenure claims, operating cities,
  leadership roles, and LPCS contact details against approved sources. Define the
  enquiry fields, source/service routing, destination, consent copy, retention rules,
  validation and accessible errors, spam protection, analytics events, and submission
  failure/success states before enabling online submissions.
- [ ] Replace the audited paired dining, restaurant, meeting, banquet,
  venue-location, venue-capacity, testimonial, opening-hours, event-contact, and
  temporary production-media data in `src/content/` with editor-readable Payload
  dining and event records
  plus Site Settings. Confirm venue facts and capacity figures with an approved source;
  define reservation and event-enquiry recipients, consent copy, retention, CRM/email
  routing, analytics events, and failure/success states before replacing the current
  local contact and telephone handoffs. Do not store guest enquiries in Payload by
  default. Preserve the current metadata until the SEO migration explicitly approves
  changes. Retain the permanent compatibility redirect from legacy
  `/banquets-and-lawns/` to `/banquets/` through the indexed-URL migration review.
- [ ] Move sitewide contact details, legal identity, social profiles, logos, footer
  content, default SEO metadata, and intentional external integration destinations
  into validated Site Settings. Keep route topology in code unless editors have a
  confirmed need to manage navigation. Decide whether persistent WhatsApp and
  “Talk to an Expert” affordances are required at launch; if approved, implement one
  accessible shared component with intentional context, consent, and analytics
  instead of copying the production WordPress widget stack.
- [ ] Replace the audited paired Contact Us directory, corporate-office details, and
  temporary production media URLs with approved Payload content and Site Settings.
  Verify every displayed name, phone number, audience label, and local destination
  with the responsible teams. Define the enquiry destination, service routing,
  consent copy, retention rules, spam protection, analytics events, and accessible
  success/error states before enabling online submission. Route to the existing
  noindex `/thank-you/` page only after a validated submission succeeds; never expose
  it as evidence that an unsubmitted enquiry was received.
- [x] Publish complete English/Japanese parity for every retained local route. All
  140 route identities now have strict no-fallback content, locale-aware metadata,
  same-page language switching, and the approved indexing policy. The release gate
  exposes unprefixed English and same-path `/ja/` URLs together. The generated
  sitemap contains all 136 indexable routes in both languages; utility pages remain
  `noindex`, Careers remains an explicit external handoff, and unknown paths return
  true 404 responses. JSON-LD comes from the same visible localized content for the
  organization, FAQs, all 41 properties, 49 Blog posts, and 9 News posts without
  unsupported prices, availability, offers, or ratings. The automatic prebuild
  audit keeps message, content, route, indexing, and metadata parity from drifting.
- [ ] Complete the remaining production-URL cutover inventory. Refresh the live
  production sitemap immediately before deployment and assign an approved keep,
  replace, redirect, or retire outcome to the 32 indexed Web Stories and 12 legacy
  `?ktspcategory=` testimonial URLs. Keep WordPress and homepage fallbacks prohibited,
  preserve the approved compatibility redirects, and record every outcome in
  [`URL_MIGRATION.md`](URL_MIGRATION.md).
- [ ] Complete an owner-approved factual review of reconstructed English and Japanese
  content before launch. Translation parity proves that both languages say the same
  thing; it does not prove that the underlying business claim is current. Reconcile
  locations, venue names and capacities, room and portfolio counts, amenities,
  distances, tenure claims, operating hours, prices, guarantees, sustainability or
  vendor claims, and calls to action against the approved structured source, then
  record the source and resolution for each conflict. Known example: the Blog profile
  for AR Suites KLJ Square called the Sector 83 property a Manesar hotel and advertised
  the Gardenia venue for 120 guests, while the current property page identifies the
  Oasis venue for up to 100 guests. The paired Blog copy now uses the current property
  facts provisionally, but an Ahuja content owner must approve the resolution before
  launch. The property snapshot has the same class of unresolved source defects:
  Ahuja Residences GCR is described as a hotel in its page copy but as apartments in
  its SEO description, repeats power backup in its amenity list, and uses file-name
  hero alt text. Its 2 km distance, 21-room count, and 50-person event capacity are
  captured claims, not owner-approved facts. The wider known-defect inventory is in
  `research/public-site/property-detail-content-2026-08-03.md`. The live Contact page
  also links the Mumbai card to `9819302345` while displaying `9220904630`, and links
  the Bangalore card to `7428918185` while displaying `9220904013`; confirm both
  intended numbers with an Ahuja owner before launch. Apply the same
  verification rule to every inconsistency corrected during reconstruction and
  translation: resolve the English source first, record the approved source and
  decision, and only then require the Japanese counterpart to state the same fact.
- [ ] Replace the hardcoded hotel and serviced-apartment archive entries, city filter
  options, and temporary production media URLs in `hotels/` and
  `service-apartments/` with published Payload Property queries and Media
  relationships. Preserve the nine canonical city archive URLs as views over the
  same structured property source; do not create empty city/type combinations.
  Retain redirects from the currently linked legacy typos
  `/service-apartments/gurgoan` and `/service-apartment/delhi` until the indexed-URL
  migration review confirms their final outcome.
- [ ] Replace the remaining five-property reconstruction snapshot in
  `_data/property-content.generated.json` with reviewed, published Payload Property,
  Room, Amenity, Media, FAQ, and location data. Resolve the production copy, SEO,
  room-dimension, hero-media, floor-plan-label, and testimonial inconsistencies
  recorded in `research/public-site/property-detail-content-2026-08-03.md`; obtain
  approved media masters and alt text; then prove that all 41 local detail URLs still
  render from the CMS. Restore the 23 currently blank surrounding-location
  descriptions, reconcile the role of KLJ Square's Revolution Slider layers versus
  its `.ap-slideshow` gallery media, and preserve the accessible native room-photo
  lightbox rather than porting the production slider plugins. Match the visible
  production booking and enquiry field layout and responsive states. The 16 audited
  hotel handoffs now redirect in the same tab to their property-specific BookMyStay
  or SynXis destination; retain the validated URL/query contract recorded in
  `research/public-site/booking-redirects-2026-08-21.md`. Keep property
  enquiry submission disabled until its destination, privacy, validation, analytics,
  spam, retention, and failure-state contracts are approved and verified without
  sending Preview or local traffic to the production WordPress workflow. Confirm
  whether the production Google Reviews
  badge's static five-star artwork remains approved; keep each badge tied to its
  verified property-specific Google URL and never infer a live rating from the image.
  The noindex `/booking-confirmation/` route must remain a neutral support handoff
  until the certified provider can authenticate and verify a booking server-side; a
  query-string reference alone must never produce a confirmation claim.
  After UI parity is approved, add the production-domain metadata base and normalize
  every property canonical and Open Graph URL to its final non-redirecting route as
  part of the indexed-URL migration review.
- [ ] Replace the hardcoded Resources snapshots in `blogs/data.ts` and
  `our-gallery/data.ts`, plus the audited paired FAQ, Gallery, Testimonial, and
  Whistleblower Policy copy in `src/content/`, with the approved
  Payload Post, News, Gallery, FAQ, Testimonial, and standard page records. Obtain
  responsible legal and Japanese-language review of the paired Whistleblower Policy
  before release. Verify the FAQ snapshot's booking, account, credit-card, visitor,
  pet, tax-invoice, and cancellation claims against the certified provider and
  approved operating policies, and correct its legacy English copy errors before
  release. Keep these models structured and editor-readable; do not introduce a
  generic page builder.
- [x] Capture the 49 production Blog posts as a safe structured frontend snapshot,
  build all six archive pages and 49 local detail routes, and preserve the existing
  Blog URL paths. Evidence and normalization boundaries are recorded in
  `research/blogs-public-state-2026-08-04.md`.
- [x] Capture the 9 production News posts as a safe structured frontend snapshot,
  build their local detail routes, and verify every News URL and retained internal
  article link has a local outcome. Evidence and normalization boundaries are
  recorded in `research/news-public-state-2026-08-04.md`.
- [ ] Import approved production media into Ahuja-owned storage and replace temporary
  `wp-content` asset URLs without changing the verified visual baseline. First
  inventory each remote asset by page and role, match generated thumbnails to their
  source attachments or approved masters, confirm ownership and usage rights, and
  avoid importing WordPress or Elementor derivatives when a suitable original
  exists. Manage the approved files through Payload Media backed by Ahuja-owned
  object storage. Replace the Whistleblower Policy's theme-demo hero dependency and
  add meaningful editorial alt text to gallery records before treating the Resources
  migration as complete.
- [ ] Confirm Ahuja owns and approves the Zoho Recruit board currently reached through
  local `/careers/`, then decide whether the temporary redirect remains the launch
  outcome. The production PeopleStrong navigation destination currently returns 404;
  see `research/public-site/careers-handoff-2026-08-03.md`. Resolve the separately
  unreachable Ahuja Rentals destination before treating either integration as complete.
- [ ] Complete a production-behavior inventory before declaring parity. Reproduce only
  approved guest-visible contracts with the Next.js platform and current dependencies;
  do not port Elementor, TemPlaza/UIkit, Revolution Slider, Owl/Slick, Contact Form 7,
  Popup Maker, TranslatePress runtime, WP Job Openings, Advanced Product, duplicate
  jQuery stacks, or legacy tracking packages merely because production loads them.

**Exit when**

- A complete representative journey works in staging with editable CMS content.

## 6. Migrate content and SEO

**Do**

- Use one auditable vertical slice for each content family: record the source and
  expected record count; add only the fields required by the current public and
  editorial workflow; import with stable source identifiers; review drafts in
  staging; verify record, locale, slug, media, metadata, and route parity; switch
  that public route family to published Payload queries; then remove its superseded
  frontend snapshot in the same reviewed slice. Keep the old source available for
  rollback until the slice passes review, but never leave the frontend and CMS as
  competing writable sources.
- Resume and verify the existing staging database before any import rehearsal. Apply
  every reviewed migration and import to staging first, capture the before/after
  counts, and apply the same artifacts to Production only after the slice is
  approved. Never test a new migration or import against Production.
- Deliver the CMS MVP in this order:
  1. Add shared Media and Site Settings, least-privilege editor roles, draft/preview,
     and the approved media-storage boundary.
  2. Complete the structured Property, Room, Amenity, location, FAQ, media, SEO, and
     booking-identifier model with one representative hotel and one representative
     serviced apartment. Keep rates, availability, inventory, payments, and channel
     parity in the certified booking provider.
  3. Batch-stage the remaining Properties only as unpublished Preview drafts after
     the representative slices pass. Then review, publish and cut over detail,
     city/type archives, search listings, homepage property cards and machine-readable
     property output one Property at a time, deleting that Property's superseded
     frontend source in the same reviewed commit.
  4. Prove the highest-frequency Blog workflow with one current Post, including
     English/Japanese fields, media, SEO, preview, approval, and publish; then import
     the remaining 48 Blog posts and 9 News posts.
  5. Import the remaining Gallery, FAQ,
     Testimonial, Service, Event, and standard-page content required at launch.
  6. Move homepage and sitewide settings last, once their relationships point only
     to reviewed records. Rebuild enquiry submission separately after its delivery,
     privacy, consent, retention, spam, analytics, and failure contracts are approved.
- Map every indexable legacy URL to keep, redirect, replace, or retire.
- Add metadata, canonical URLs, schema, sitemap, robots rules, and analytics.
- Complete any professional copy, photography, legal, or translation work.

**Exit when**

- Every in-scope route reads approved published Payload content with no hardcoded
  duplicate, each import has reconciled before/after counts and a reviewed rollback
  boundary, editors can complete the representative Blog and Property workflows,
  launch content is approved, and every existing indexed URL has an explicit outcome.

## 7. Verify and launch

**Do**

- Test critical journeys across devices, browsers, keyboards, slow networks, and
  booking-provider failure states.
- Run accessibility, security, privacy, performance, SEO, analytics, backup, and
  rollback checks.
- Rehearse launch, deploy, verify production, and monitor errors and conversions.

**Exit when**

- Production is stable, bookings are traceable, redirects work, and rollback is ready.

## 8. Improve from evidence

**Do**

- Monitor rankings, Core Web Vitals, booking conversion, errors, and support issues.
- Fix launch regressions first.
- Prioritize later features only from measured guest or operational needs.

**Exit when**

- The site has a stable operating baseline and a data-backed improvement backlog.
