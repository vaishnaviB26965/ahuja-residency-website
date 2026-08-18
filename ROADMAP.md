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
- [ ] Close the public-route parity gap. Build every local route referenced by the
  reconstructed header, homepage, footer, and indexed guest journeys—including
  approved Blog detail routes. Build and editorially support `/ja/` across every
  retained local route, while keeping the language selector hidden until every
  localized route passes the release audit. Keep production
  WordPress fallbacks prohibited and verify there are no hard 404s or homepage soft
  fallbacks. Refresh the production sitemap inventory before cutover and assign an
  explicit keep, replace, redirect, or retire outcome to the 32 indexed Web Stories,
  the 12 legacy `?ktspcategory=` testimonial URLs, and every other indexed URL. Keep
  [`URL_MIGRATION.md`](URL_MIGRATION.md) current as those outcomes are approved, and
  retain the permanent `/blogs/blog/` to `/blogs/` compatibility redirect. Exact-shape
  no-fallback content pairs now cover the shell, home, About, Managed Housing, Partner
  With Us, Hospitality Services, Asagao, Café Breeze, Food & Beverages, Meetings,
  Banquets, Restaurants & Banquets, the Gurugram, New Delhi, and Pune event pages,
  Contact Us, Thank You, Booking Confirmation, the Whistleblower Policy, FAQs,
  Gallery, Testimonials, and the hotel and service-apartment archives including all
  nine city views, the noindex property-search results and empty state, and the News
  listing with all nine retained News detail routes. The Blog landing page, all five
  paginated listing routes, and homepage Blog cards also share audited paired
  previews. All forty-nine Blog detail routes now have complete paired content; no
  Blog article body remains gated by a missing language pair.
  Ahuja Residences GCR, DLF Belaire, Ahuja Residency Cyber City 1, AR Suites Sohna
  Road, HAYs AIR, Central Park, and Anand Niketan are the first 7 of 41
  property-detail routes with audited text pairs and locale-aware metadata. Mahindra
  Luminare, Shanti Niketan, Defence Colony, Kalhar Blues & Greens, 78@Gokuldham,
  Vasant Vihar, DLF Crest, ONE49, The Room at Central Park II, Hines Elevate, Emaar MGF
  The Villas, The Crest Velachery, DLF Primus, La-Lagune, Castle Rock, The Metrozone,
  Ireo Grand Arch, M3M Golf Estate, Suncity Platinum Towers, Emaar Digi Home,
  Belgravia Central Park II, DLF Park Place, Ahuja Residency Sunder Nagar, and Ahuja
  Residency SAGE, Ahuja Residency City Centre, Ahuja Residency Cybercity 2, and
  Ahuja Residency DLF Phase 2, and Ahuja Residency Mayfield Garden bring the total
  to 35 of 41; Ahuja Residency Parklane brings the total to 36 of 41. The remaining
  5 details stay unavailable until audited. AIR by Ahuja Residences brings the total
  to 37 of 41. AR Suites KLJ Square brings the total to 38 of 41; the remaining 3
  details stay unavailable until audited. Ahuja Residency Noida brings the total to
  39 of 41. AR Suites Fontana Bay brings the total to 40 of 41; the final detail
  stays unavailable until audited. AR Suites Jewels Royale completes all 41 of 41
  property-detail content pairs; no property detail remains gated by missing Japanese
  content.
  The public-locale release gate and canonical URL builder are now shared by routing
  and metadata. The homepage proves the gated canonical/Open Graph contract without
  advertising unreleased Japanese URLs; the remaining page families must adopt the
  same metadata helper before the gate is opened.
  About, Contact, FAQs, Gallery, Testimonials, the Whistleblower Policy, Thank You,
  and Booking Confirmation now use that contract.
  Managed Housing, Partner With Us, Hospitality Services, Asagao, Café Breeze,
  Food & Beverages, Meetings, Banquets, Restaurants & Banquets, Gurugram, New Delhi,
  and Pune now use it too. Hotel and service-apartment listings, all nine city views,
  and all 41 property details now use the same canonical and Open Graph contract.
  Blog and News listings, Blog pagination, the noindex property search, and every
  Blog and News detail use it as well. The route audit now rejects any non-redirect
  guest page that bypasses this shared metadata contract. The sitemap now derives
  indexed URLs from the reviewed route manifest and public-locale gate; robots policy
  exposes that sitemap while excluding admin, API, and GPTBot access. The homepage
  Organization and FAQPage structured data now derive from visible, locale-matched
  content. All 41 property details now emit locale-matched WebPage, Hotel or
  LodgingBusiness, Accommodation, amenity, and breadcrumb data without prices,
  availability, or inferred ratings. All 49 Blog and 9 News details now emit
  locale-matched WebPage, BlogPosting or NewsArticle, publication, publisher, image,
  and breadcrumb data from their existing paired post records. Permanent redirects
  now cover the observed Japanese banquet, Blog archive, localized search, and
  localized hotel paths; their canonical targets remain behind the release gate.
  The same-page, query-preserving language switcher is implemented but renders
  nothing until that gate publishes more than one locale. One `pnpm locale:audit`
  command now owns both content parity and public route/metadata policy checks and
  remains the automatic prebuild gate.
  The Careers route is a language-neutral external handoff with no local copy;
  the remaining route inventory must meet the same gate before `/ja/` is exposed.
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
  `research/public-site/property-detail-content-2026-08-03.md`. Apply the same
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
- [ ] Replace the dated 41-property reconstruction snapshot in
  `_data/property-content.generated.json` with reviewed, published Payload Property,
  Room, Amenity, Media, FAQ, and location data. Resolve the production copy, SEO,
  room-dimension, hero-media, floor-plan-label, and testimonial inconsistencies
  recorded in `research/public-site/property-detail-content-2026-08-03.md`; obtain
  approved media masters and alt text; then prove that all 41 local detail URLs still
  render from the CMS. Restore the 23 currently blank surrounding-location
  descriptions, reconcile the role of KLJ Square's Revolution Slider layers versus
  its `.ap-slideshow` gallery media, and add an accessible native room-photo
  lightbox rather than porting the production slider plugins. Match the visible
  production booking and enquiry field layout and responsive states while keeping
  submission disabled. Inventory the property-specific BookMyStay and SynXis hotel
  handoffs, and keep both the hotel and serviced-apartment flows unconnected until
  their provider, destination, privacy, validation, analytics, spam, retention, and
  failure-state contracts are approved. Confirm whether the production Google Reviews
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

- Import and review approved property content and media.
- Map every indexable legacy URL to keep, redirect, replace, or retire.
- Add metadata, canonical URLs, schema, sitemap, robots rules, and analytics.
- Complete any professional copy, photography, legal, or translation work.

**Exit when**

- Launch content is approved and every existing indexed URL has an explicit outcome.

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
