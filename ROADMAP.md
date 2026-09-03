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
- Keep the reviewed typography MVP as the first incremental visual slice. It retains
  all current content, imagery, structure, links, and interactions while introducing
  Archivo and Newsreader, a Shippori Mincho Japanese display face, and a restrained
  type scale across the shared shell and homepage. The English and Japanese homepage
  and a representative Property passed 390-pixel, tablet, and desktop review with no
  horizontal overflow; the mobile drawer, timed hero, and property carousel controls
  also passed. Extend the direction one page family at a time as later designs are
  approved. The implementation and review evidence are recorded in
  [`research/preliminary-design-typography-2026-09-01.md`](research/preliminary-design-typography-2026-09-01.md).
- Keep the preliminary design-system migration scoped and component-led. The first
  component slice centralizes solid links, form buttons, and linked-card labels. The
  new homepage composition adds the supported supplied story, press, stay-type,
  managed-housing, trust, dining, meetings, and FAQ sections. Property cards and
  shared media remain CMS-driven; the supplied four-review presentation, approved
  statistics, and exact homepage FAQ subset are paired homepage editorial content,
  while the standalone Testimonials and FAQ routes remain CMS-owned. It does not
  adopt the HTML files' broken mobile widths, fixed heights, placeholder property
  facts, unsupported prices, or invented booking actions. Review the homepage at
  mobile, tablet, and desktop sizes before
  extending these tokens or components to another page family. Evidence and the
  deferred boundary are recorded in
  [`research/preliminary-design-system-2026-09-01.md`](research/preliminary-design-system-2026-09-01.md).
- [x] Implement the supported portion of every supplied standalone preliminary page
  direction as an incremental review slice. The shared Header and Footer, Home, All
  Stays, Property, Restaurants, Events, Managed Housing/Long Stays, Blog/News, About
  Story and Team, Help, and Gurugram destination directions now have a mapped local
  owner. The large redesign board and media library remain visual/reference
  inventories rather than guest routes. Unsupported facts, filters, prices, and
  actions remain in the owner-specific approval items below; this completion does
  not approve them or trigger final consolidation.
- [x] Extend the established redesign patterns to all 89 retained current-only route
  identities that have no dedicated preliminary HTML. This covers 11 scoped
  accommodation listings; the News archive and all 62 Blog/News details; four
  restaurant/event details; New Delhi and Pune; Hospitality Services and Partner
  With Us; Contact, Gallery and Testimonials; Booking Confirmation, Thank You and
  Whistleblower Policy; and the English-only Web Stories archive. Each explicit
  `?design=new` body preserves its current information order, published CMS or paired
  content, metadata, structured data, working actions, optional-data behavior, and
  language availability while adopting a completed family's visual language. Clean,
  explicit `current`, unknown, and repeated design values remain current. No new CMS
  field, dependency, route, price, claim, fallback record, booking behavior, filter,
  form, or unsupported action was added. Evidence and the exact boundary live in
  [`research/preliminary-design-system-2026-09-01.md`](research/preliminary-design-system-2026-09-01.md).
- [ ] Consolidate every temporary design-review flag before launch. While review is
  active, the plain URL remains the current guest experience and explicit
  `?design=current` and `?design=new` URLs may compare approved page-level
  compositions on the same path in Preview and Production without changing content
  or booking behavior. Pages without an approved new body composition must continue
  to render the current page content in both modes; the shared shell may still follow
  the explicit mode so sitewide navigation and footer styling can be compared. Once
  a variant is approved, delete the
  rejected composition, promote the approved composition to the normal page owner,
  remove the shared query resolver, comparison toolbar and review-only indexing
  header, and remove any flag-specific tests or documentation. Verify clean URLs at
  mobile, tablet and desktop sizes, confirm the discarded query values can no longer
  change rendered output, and prove the site has returned to its intended caching and
  rendering behavior.
- [x] Keep the verified location and stay-length homepage search in the new
  composition and carry its active design mode to results. This is the shared entry
  point for both bookable and enquiry-only properties. The additional destination,
  check-in, check-out, guest-count, availability, and monthly-rate controls proposed
  by `AR preliminary designs/home.dc.html` remain omitted because there is no single
  approved function or data source behind them.
- [ ] Resolve every preliminary-design action that has no verified local function
  before implementing it. The current unresolved shell set is WhatsApp, Manage
  Booking, a universal Book a Stay action, the proposed mobile sticky booking bar,
  and any legal or governance link not present in the local route inventory. For each
  decision, compare the linked current Production page with the named preliminary
  HTML page and record whether the action is mapped, relabeled, implemented, or
  deliberately omitted. Exit with no dead, placeholder, or misleading action.
- [ ] Review the proposed Blog filtering with Diya (design/product). The current
  Production `/blogs/` page has no archive filters, and the existing Post tags are
  optional, free-form SEO phrases rather than the normalized Hotels, Serviced
  Apartments, and Banquets topics proposed by `AR preliminary
  designs/news.dc.html`. The opt-in Blog redesign therefore keeps the real CMS
  archive and publication dates but deliberately omits both topic and month filter
  controls. Decide whether to omit filtering permanently or introduce an approved,
  editor-readable topic model that covers every retained Blog article; do not infer
  categories from titles or tags. Exit with every filter backed by complete CMS data
  and a defined empty, pagination, English, and Japanese state.
- [ ] Complete the homepage content-readiness review before approval. Populate an
  approved review dataset with published Properties and Venues so their real
  new-design states can be checked. This includes AIR and Mayfield homepage images,
  `air-cafe-breeze`, and `air-aura-meeting-room`. The complete isolated review
  checkpoint now verifies those relationships. The Hotel and Serviced Apartment
  category tiles use the exact supplied design artwork as fixed, optimized local
  assets rather than assigning those generic photographs to Property records. Before
  approval, confirm the same records and media rights in the owner-approved deployment
  dataset and confirm sources and usage approval for the two category images and four
  supplied review excerpts. The product owner confirmed the static 500+ Properties,
  2,500 Rooms, and 8 Cities figures for this redesign slice on 2026-09-02. Decide
  whether the omitted
  mobile booking actions should map to a local function, be relabeled, or remain
  absent. The redesign's single `Explore properties` carousel and `View all stays`
  action are carried forward because the existing unfiltered property-search route
  already owns the complete published Hotel and Service Apartment ordering. The
  carousel reuses that source and each verified property link; it does not copy the
  preliminary HTML's unverified sector, description, price, or rating placeholders.
  Exit with no placeholder records, prices, ratings, unsupported actions, or
  migration-only image fallbacks.
- [ ] Approve the All Stays redesign after product/design resolves its unsupported
  controls. The opt-in `/blogs/search-listing/?design=new` composition implements the
  supported portion of `AR preliminary designs/all-stays.dc.html`: the existing
  destination and stay-length query, all 41 published Properties in their current
  ordering, Hotel and Service Apartment type filters, localized CMS summaries and
  images, and real detail links that preserve review mode. Current Production at
  `https://ahujaresidences.com/blogs/search-listing/` and the local `current` variant
  remain the simple established card grid. Decide whether the preliminary check-in,
  check-out, guest, amenity, neighbourhood, sorting, price-pin map, nightly/monthly
  price, availability, long-stay quote, and mobile sticky actions should be omitted,
  relabeled to an existing local flow, or implemented with complete data and product
  contracts. Exit after that decision is recorded and English/Japanese desktop and
  mobile review confirms there are no placeholder facts, dead controls, horizontal
  overflow, or lost review parameters.
- [ ] Approve the Restaurants redesign and decide the replacement reservation
  contract. The comparable Production page is
  `https://ahujaresidences.com/food-beverages/`, the local route is
  `/food-beverages/`, and the target is `AR preliminary
  designs/restaurants.dc.html`; `/restaurants-banquet/` remains the separate,
  broader dining-and-events landing page. The opt-in composition uses all six
  published Venue records rather than repeating the target's unsupported
  two-restaurant claim, preserves each current summary and internal link, and maps
  the Café Breeze and Asagao table actions to their existing local telephone
  handoffs. The general modal is omitted because the listing has no equivalent and
  the local application has no approved guest-data delivery contract. Akshay and
  the Ahuja operations/content owner must inspect WordPress Contact Form 7 form
  `26585` plus its Mail, Additional Settings, redirect/integration, SMTP, reCAPTCHA,
  analytics, and any Google Sheets, Salesforce, or other connector configuration.
  Record the actual recipients, storage, retention/deletion, consent copy,
  validation, accessible errors, spam control, analytics events, success/failure
  states, owner, and escalation path without submitting real guest data. The content
  owner must also confirm the displayed Café Breeze and Asagao hours, Asagao Sector
  83 address, 58-seat claim, cuisine/bar copy, and Japanese translation. Exit when
  those facts are approved and product either accepts phone-only reservations or an
  end-to-end local form passes safe test-recipient delivery, duplicate prevention,
  privacy, failure, and English/Japanese desktop/mobile review.
- [ ] Approve the Managed Housing/Long Stays information architecture and enquiry
  contract. The comparable Production page is
  `https://ahujaresidences.com/managed-housing/`, the local route is
  `/managed-housing/`, and the target is `AR preliminary
  designs/long-stays.dc.html`. The opt-in composition currently adopts the target's
  split hero, neutral editorial sections, display hierarchy, and dark conversion
  panel while preserving only the route's existing paired corporate-housing copy,
  imagery, local Contact Us link, and Central Reservations telephone handoff. It
  adds no CMS query, live guest-data submission, WhatsApp action, response-time
  promise, or frontend fallback content. The visible disabled enquiry surface mirrors
  Production form `26687`'s five public fields and clearly directs guests to the
  working phone handoff while delivery is unresolved. Product/design must first confirm whether the existing
  company-dedicated Managed Housing route is intended to become the target's broader
  individual-and-corporate month-plus Long Stays product. The content owner must
  verify the proposed guest segments, universal service inclusions, quote process,
  Japanese-support claims, and `Where people stay longest` property selection before
  any of those sections are introduced. Separately, Akshay and the Ahuja operations
  owner must inspect the page-specific WordPress Contact Form 7 form `26687` and its
  Mail, Additional Settings, redirect/integration, SMTP, reCAPTCHA, analytics, and
  any CRM, Google Sheets, Salesforce, or other connector configuration. Its public
  form currently collects `full-name`, `email-id`, `phone`, `services`, and
  `message`; global popup forms `26585` and `23418` are also present on the page, but
  public markup does not establish which one owns a long-stay enquiry or where any
  submission goes. Record recipients, routing rules, storage, retention/deletion,
  consent, validation, accessible errors, spam protection, duplicate handling,
  analytics, success/failure states, owner, and escalation path without using real
  guest data. Exit when the route scope is approved and product either accepts the
  current Contact Us/phone handoff or an end-to-end local long-stay form passes safe
  test-recipient delivery plus English/Japanese desktop/mobile review.
- [ ] Approve the combined Events redesign and reconcile its venue inventory and
  enquiry contract. The comparable Production page is
  `https://ahujaresidences.com/restaurants-banquet/`, the local route is
  `/restaurants-banquet/`, and the target is `AR preliminary
  designs/events.dc.html`; the narrower `/meetings/` and `/banquets/` routes remain
  separate detail pages whose opt-in styling keeps their current content and
  behavior. The combined Events composition uses the four existing event
  categories and their real local links, the three current city summaries and links,
  all three current guest stories, and the shared 10-row capacity dataset filtered
  through published Venue records. It adds no replacement Venue inventory, form,
  guest-data handler, or WordPress runtime dependency. The target says there are 10
  venues while current paired location copy says nine in Gurugram, one in Pune, and
  one in New Delhi; the Ahuja events/content owner must reconcile those counts and
  approve every area and capacity value before design approval. The target's own
  kitchen, assigned-coordinator, catering, décor, menu, and event-support claims must
  also be checked against the current product and each venue rather than generalized
  from one location. Production exposes global Contact Form 7 form `23418` for event
  enquiries, collecting `full-name`, `phone`, `email-id`, `location`,
  `no-of-attendees`, `event-date`, `type-of-event`, and `other-details` with
  reCAPTCHA; public markup does not establish recipients, delivery, storage, consent,
  analytics, or failure behavior. Akshay and the operations owner must inspect its
  Mail, Additional Settings, redirect/integration, SMTP, reCAPTCHA, analytics, and
  any CRM, Google Sheets, Salesforce, or other connector configuration and record
  routing, retention/deletion, validation, accessible errors, spam and duplicate
  handling, success/failure states, owner, and escalation path without using real
  guest data. Exit when counts and facts are approved and product either accepts the
  current phone/Contact Us proposal handoff or an end-to-end local event form passes
  safe test-recipient delivery plus English/Japanese desktop/mobile review.
- [ ] Approve the combined About redesign, historical asset, and sister-company
  destinations. Current Production is `https://ahujaresidences.com/about-us/`, the
  local route is `/about-us/`, and the paired targets are `AR preliminary
  designs/story.dc.html` and `AR preliminary designs/team.dc.html`. The opt-in
  composition keeps the established single route and its `#overview` and `#our_team`
  anchors rather than creating speculative Story and Team URLs. It retains the four
  current introduction paragraphs, three statistics, four offering groups, two
  promise sections, five values, six directors with their complete biographies, all
  16 leadership records, and the current contact handoffs. Sister-company cards reuse
  the three existing homepage records; LimeProp Care and Yuhi Hospitality resolved in
  a read-only browser check on 2026-09-02, while `http://ahujarentals.com/` returned
  `ERR_NAME_NOT_RESOLVED`. The Ahuja Rentals information therefore remains visible
  without presenting that domain as a working action, and the current local
  `/hospitality-services/` destination remains available. Product/content must choose
  a verified Ahuja Rentals destination or explicitly omit the individual action.
  Separately verify the supplied archival image's ownership and usage approval and
  the target-only claims that Rashmi Ahuja was 25, teaching primary school and raising
  two children at founding; that the company had seven properties and 27 rooms in
  2002; and that the pictured child and room have the precise identity claimed by the
  preliminary caption. None of those unverified details is currently published by
  the new composition. Exit when the content owner approves the quantitative About
  claims and people roster, asset rights and caption, final Story/Team information
  architecture, and every sister-company destination, with English/Japanese desktop,
  mobile, expansion-control, and link review passing.
- [ ] Approve the Help redesign and resolve its unsupported service actions and
  operating claims. Current Production is `https://ahujaresidences.com/faqs/`, the
  local route is `/faqs/`, and the target is `AR preliminary designs/help.dc.html`;
  the separate `/contact-us/` route remains the full property directory and enquiry
  page. The opt-in composition renders all 19 FAQs from the published CMS Page—13
  Hotel & Suites and six Service Apartments records—plus current Site Settings and
  paired Contact telephone, email, office, and CTA data. Its five quick routes point
  only to verified local search, contact, managed-housing, events, and Japanese guest
  service journeys. Product and the Ahuja operations owner must decide whether the
  target's Manage or change a booking, personal month-plus quote, WhatsApp, generic
  call-a-property, and universal Book a stay actions should be omitted, relabeled to
  verified local journeys, or implemented. They must also verify the proposed
  reservation hours, 24-hour front-desk claim, response expectations, and Japanese
  language availability before any appears. Exit when each action and claim has an
  approved owner and source or an explicit omission, the CMS FAQ operating-policy
  answers have owner approval, and English/Japanese desktop, mobile,
  native-disclosure, link, structured-data, and current/unknown fallback review
  passes without lost records, dead controls, or invented facts.
- [ ] Approve the Gurugram destination information architecture and its accommodation
  facts. Current Production and the clean local `/gurugram/` route are the Gurugram
  dining-and-events page at `https://ahujaresidences.com/gurugram/`; current
  accommodation inventory is split between
  `https://ahujaresidences.com/hotels/gurugram/` and
  `https://ahujaresidences.com/service-apartments/gurugram/`. The target is
  `AR preliminary designs/destination-gurugram.dc.html`. The opt-in composition uses
  all 26 current published CMS Properties—11 Hotels and 15 Service Apartments—and
  retains all five current Gurugram event groups and their published Venue-backed
  records. Product/design must decide whether `/gurugram/` should permanently become
  the combined destination, whether events should remain on it or move with an
  explicit URL outcome, and whether corresponding destination pages are required for
  the other published cities. The target's four area descriptions, two-hotels-in-Cyber
  City statement, property-area labels, airport/transit/market distances, 11-property
  claim, prices, Check availability, Request a Monthly Rate, Book a Stay, and mobile
  sticky bar remain omitted because their content or function is not verified by the
  current City/listing schema and booking/enquiry contracts. Exit when the route and
  cross-city information architecture is approved; every area, distance, property
  count, and action has a complete authoritative source and owner or an explicit
  omission; and English/Japanese desktop, mobile, CMS-empty, link, current/unknown
  fallback, and metadata review passes without dropping accommodation or event data.
- [ ] Resolve the Property redesign's content and product gaps without blocking its
  supported visual migration. The shared `?design=new` template may render only
  fields and actions already owned by the published Property record or current
  booking/enquiry contract. Do not add nightly or monthly prices merely because they
  appear in `AR preliminary designs/property.dc.html`; the product owner confirmed on
  2026-09-02 that prices remain absent unless the current product behavior and an
  authoritative source change. Room sections remain conditional because only 12 of
  41 published Properties currently have room records. All 41 published records have
  an address field in the schema but none has an approved address value; product and
  content owners must decide whether to populate structured street addresses.
  Separately confirm whether property policies, aggregate guest ratings, sourced
  reviews, and any mobile booking or monthly-rate action should be omitted, populated,
  or implemented. Existing hotel booking-provider handoffs and the serviced-apartment
  enquiry/phone state remain unchanged while these decisions are open. Exit when every
  proposed section and action has a verified owner and source or is explicitly omitted,
  with no `TO VERIFY` text, invented facts, placeholder prices, or dead controls.

**Exit when**

- The core journey and each incremental visual slice are approved before that
  direction is extended to another page family.
- No temporary design query, comparison toolbar, duplicate layout composition, or
  review-only compatibility path remains in the launch build.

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

- [x] Complete the incremental Property cutover defined in decision 0003.
  All 41 Properties are published in English and Japanese from Payload Preview;
  the frontend Property facts, detail, listing and booking snapshots are empty,
  and the ownership boundary is complete and disjoint. The final five-property
  batch—Central Park, DLF Park Place, DLF Belaire, M3M Golf Estate and Central
  Park Belgravia—preserves the complete visible Production media and document
  relationships approved for Preview. Hidden template galleries, related-card
  shells, resized derivatives, duplicate URLs and other stale source artifacts
  were deliberately omitted.
  The post-Property checkpoint was eight migrations, 596 Media, seven Cities,
  127 Amenities, 50 FAQs, 83 Testimonials, 41 Properties and one User. Protected
  Preview deployment `dpl_HAtqP28GJnDNURatBwhdwGdPJRi3` is Ready and passed
  English desktop, Japanese 390-pixel, aggregate, search, homepage, sitemap and
  runtime-log checks. Every final Property also passed a reversible
  unpublish/republish no-fallback lifecycle.
  The final mode-`0600` public-schema archive is
  `preview-post-final-five-lifecycle-20260829.dump` (998,739 bytes; SHA-256
  `ddd2e4bba03f32329e217dff8d5166e3b1e6a3851e780106a5d9a597eb0614f2`;
  904 PostgreSQL 17 catalog entries). Its disposable loopback-only restore
  reproduced the exact counts and all five published sort positions.
  The follow-up cleanup deleted the empty Property snapshot, paired detail and card
  sources, ownership manifest, merge/localization bridge and one-time
  import/publication commands. `src/i18n/public-routes.txt` now preserves the 41
  reviewed route identities while published Payload is the only content and
  visibility source. The certified booking URL builder, editor draft/preview/
  publication controls, immutable Property identity guard, publication-aware
  sitemap and all-consumer revalidation remain in place.
  Current-public media and reconstructed facts remain Preview-only approval:
  Production still requires the recorded rights, credit, factual, translation
  and enquiry-delivery decisions. Database recovery does not independently
  recreate Blob objects. Rotate the retained staging credentials, replace the
  migration-only administrator with an approved owner, and prove independent
  Blob recovery before routine editor or Production use.
- [x] Replace the Blog and News reconstruction snapshots with one localized Payload
  Post collection. All 53 current Production Blog articles and nine News articles are
  published in English and Japanese from Payload Preview; Blog archives and pagination,
  News listing, article details, homepage latest Posts, related cards and the dynamic
  sitemap now use the same publication source. Four current Production Blog routes that
  post-dated the original 49-article snapshot are included in the 144-identity public
  route manifest. The superseded 32,000-line Blog/News JSON snapshots and one-time
  import/publication commands are deleted. The authoritative Preview state is nine
  migrations, 658 Media, seven Cities, 127 Amenities, 50 FAQs, 83 Testimonials,
  41 Properties, 62 Posts and one User. Protected Preview deployment, reversible
  unpublish/republish proof, exact before/after counts and restore-tested archives are
  recorded in `research/staging-cms-verification-2026-08-22.md`.
- [x] Replace the Gallery, FAQ, and Testimonials reconstruction snapshots with three
  fixed localized Payload Page records, reusable Media/FAQ/Testimonial relationships,
  and the shared Site Settings contact call-to-action. Published Payload is the only
  guest source; the superseded FAQ/Testimonial JSON and Gallery media data are deleted.
  The protected Preview deployment, complete EN/JA desktop/mobile checks, exact
  sitemap behavior, reversible unpublish/republish proof, and restore-tested recovery
  point are recorded in `research/staging-cms-verification-2026-08-22.md`.
- [x] Keep the homepage's unique hero, section copy, headings, CTA labels and layout
  in its paired frontend content rather than creating a one-record Homepage CMS.
  Reuse published Payload records only where the homepage presents shared entities.
- [x] Replace the reconstructed `/blogs/search-listing/` listings and location
  options with published Property queries and an explicit default sort value. The public
  `field[ap_locations]`, `field[ap_how-many-days]`, and `post_type` query contract
  remains preserved.
- [ ] Replace the temporary hotel-versus-serviced-apartment stay-length classification
  and Parklane exception
  with approved structured eligibility or minimum-stay data before enabling booking.
- [x] Reconcile the stale local Docker CMS without bypassing its thumbnail-metadata
  migration guard. On 2026-09-03, the original database was retained under a dated
  rollback name and the active local database was replaced with a verified,
  public-schema-only restore of the reviewed shared CMS data. All 16 migrations and
  the expected published Property, Venue, Post, FAQ, Testimonial, Page and Web Story
  records now match; the homepage, Property, Events, Restaurants, Blog, FAQ,
  destination and Web Story families render locally from their real records.
- [ ] Replace the hardcoded `homeStatistics` data in `HomeStatistics.tsx` with
  authoritative computed property, room, city, and founding-year data. Keep only
  verified non-computable claims in Site Settings.
- [x] Keep homepage-only `stayFeatures`, provider-card presentation, the exact
  preliminary-design FAQ subset, approved statistics, and supplied review excerpts in
  paired frontend content. The redesign's single all-property carousel reuses the
  canonical unfiltered search results and route; the current composition retains its
  curated Hotel and Service Apartment carousels. Do not create separate card, Service,
  FAQ, or Testimonial records for this one composition until the same business content
  has a second real consumer or a confirmed independent editorial workflow.
- [x] Keep the unique About, Managed Housing, Partner With Us, Hospitality Services
  and Contact Us page bodies and SEO copy in their paired frontend sources. Their
  distinct layouts do not justify a generic CMS page builder. They may consume shared
  Media, people, contact channels or venue records when those records have real reuse.
  Before launch, verify quantitative portfolio and tenure claims, operating cities,
  leadership roles, LPCS contacts and every displayed Contact Us directory entry.
  Define each enquiry's routing, consent, retention, validation, accessible errors,
  spam protection, analytics and failure/success behavior before enabling submission.
- [x] Replace duplicated dining, restaurant, meeting, banquet, venue-location and
  venue-capacity identities with 16 editor-readable reusable Payload Venue records
  and 32 distinct Media records. Each route's unique storytelling, metadata, layout,
  labels, details and capacity figures remain in paired frontend content. The final
  Preview state is 12 migrations, 747 Media, seven Cities, 127 Amenities, 69 FAQs,
  89 Testimonials, 41 Properties, 62 Posts, three Pages, 16 published Venues and one
  User. Protected deployment `dpl_BSEYWTGpZwB42BPL9n965ZnRrZEg` passed all 36 EN/JA
  desktop/mobile route combinations and a real Venue unpublish/republish no-fallback
  lifecycle. Recovery and exact import evidence are recorded in
  `research/staging-cms-verification-2026-08-22.md`. Before Production, confirm venue
  facts and capacity figures with an approved source;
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
- [x] Publish complete English/Japanese parity for every retained bilingual local
  route. All 144 bilingual route identities now have strict no-fallback content,
  locale-aware metadata, same-page language switching, and the approved indexing
  policy. The release gate
  exposes unprefixed English and same-path `/ja/` URLs together. The generated
  sitemap remains publication-aware in both languages; utility pages remain
  `noindex`, Careers remains an explicit external handoff, and unknown paths return
  true 404 responses. JSON-LD comes from the same visible localized content for the
  organization, FAQs, all 41 properties, 53 Blog posts, and 9 News posts without
  unsupported prices, availability, offers, or ratings. The automatic prebuild
  audit keeps message, content, route, indexing, and metadata parity from drifting.
- [x] Complete the remaining production-URL cutover inventory for Web Stories and
  legacy testimonial taxonomies. The English archive and all 31 indexed Story URLs
  are preserved through one reusable Payload AMP template. The 32 Japanese duplicate
  URLs permanently redirect to their matching English canonicals, and the 12 empty
  `?ktspcategory=` results permanently redirect to their corresponding Properties.
  WordPress and homepage fallbacks remain prohibited; every outcome is recorded in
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
- [x] Replace the hardcoded hotel and serviced-apartment archive entries and city filter
  options with published Payload Property queries and Media relationships. The nine
  canonical city archive URLs remain views over the
  same structured property source; do not create empty city/type combinations.
  Retain redirects from the currently linked legacy typos
  `/service-apartments/gurgoan` and `/service-apartment/delhi` until the indexed-URL
  migration review confirms their final outcome.
- [x] Replace the Property reconstruction snapshot with reviewed, published Payload
  records. All 41 detail routes now render from CMS data; the facts, detail, listing
  and booking snapshots are empty, visible hero/gallery/room/floor-plan relationships
  are preserved, and stale hidden template media is excluded.
- [ ] Close the remaining Production-only Property approvals recorded in
  `research/public-site/property-detail-content-2026-08-03.md`: durable media rights
  and credits, factual and Japanese editorial review, enquiry delivery, Google-review
  artwork policy, final metadata-base/canonical normalization and certified
  booking-confirmation verification. Preview and local enquiry submission stays
  disabled until its privacy, validation, spam, analytics, retention and failure
  contracts are approved.
- [x] Keep the one-off Whistleblower Policy frontend-owned in its paired structured
  English and Japanese content files. Remove the unrelated third-party theme-demo
  hero instead of importing it. CMS migration is reserved for repeatable editorial
  families or genuinely reusable records; the Gallery, FAQ, and Testimonials routes
  remain CMS-owned because they select shared Media, FAQ, and Testimonial records.
  Responsible legal and Japanese-language review remains required before Production.
- [x] Import all 53 current Production Blog posts into the localized Payload Post
  collection, preserve six archive pages and every current Blog URL, and delete the
  superseded frontend snapshot after protected Preview publication and lifecycle proof.
- [x] Import all nine Production News posts into the same localized Post collection,
  retain their local detail routes and links, and delete the superseded News snapshot
  after the same protected Preview proof.
- [ ] Import the remaining approved production media into Ahuja-owned storage and
  replace temporary
  `wp-content` asset URLs without changing the verified visual baseline. First
  inventory each remote asset by page and role, match generated thumbnails to their
  source attachments or approved masters, confirm ownership and usage rights, and
  avoid importing WordPress or Elementor derivatives when a suitable original
  exists. Manage the approved files through Payload Media backed by Ahuja-owned
  object storage. The Gallery now uses Ahuja-owned Payload Media with reviewed scene
  alternatives. The Whistleblower Policy's unrelated theme-demo hero dependency has
  been removed without moving that unique page into Payload.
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
- [x] Activate the shared CMS data plane accepted in decision 0004. On 2026-09-02,
  Preview and Production were connected to the reviewed shared PostgreSQL database and
  Blob store after all 16 migrations matched, the database dump restored with exact
  counts, and all 1,079 referenced Media objects passed an independent archive
  extraction and SHA-256 check. Production deployment
  `dpl_E8AFRynxiVnevQE6ioko6Kv7W1G7` at commit `304a20d` is Ready in `bom1`; current
  and new home modes, representative CMS routes, Admin and anonymous API boundaries
  passed, with no deployment-scoped error or fatal runtime logs. Preserve the old
  environment references and the private recovery archives through the rollback
  window. Full evidence is in
  `research/shared-cms-production-activation-2026-09-02.md`.
- [ ] Complete the first authenticated shared-CMS editorial smoke test with an approved
  administrator session. Prove one draft stays private in protected Preview, then use
  Production Payload to publish, unpublish and republish it and verify its detail,
  aggregate and sitemap consumers. Do not bypass access controls or use a local API
  override as evidence.

**Exit when**

- A complete representative journey works in protected Preview with editable draft
  CMS content while anonymous Production remains unchanged.

## 6. Migrate content and SEO

**Do**

- Use one auditable vertical slice for each content family: record the source and
  expected record count; add only the fields required by the current public and
  editorial workflow; import with stable source identifiers; review drafts in
  authenticated Preview; verify record, locale, slug, media, metadata, and route parity; switch
  that public route family to published Payload queries; then remove its superseded
  frontend snapshot in the same reviewed slice. Keep the old source available for
  rollback until the slice passes review, but never leave the frontend and CMS as
  competing writable sources.
- Rehearse each import and schema change against a fresh isolated local restore.
  Capture before/after counts and prove rollback. Until decision 0004 activates,
  retain the current separate-target procedure; afterward, apply one reviewed,
  backward-compatible migration to the backed-up shared database. Never use the live
  or future shared database as the first migration test.
- Deliver the CMS MVP in this order:
  1. Add shared Media and Site Settings, least-privilege editor roles, draft/preview,
     and the approved media-storage boundary.
  2. Complete the structured Property, Room, Amenity, location, FAQ, media, SEO, and
     booking-identifier model with one representative hotel and one representative
     serviced apartment. Keep rates, availability, inventory, payments, and channel
     parity in the certified booking provider.
  3. Batch the remaining Properties only as unpublished protected-Preview drafts after
     the representative slices pass. Then review, publish and cut over detail,
     city/type archives, search listings, homepage property cards and machine-readable
     property output one Property at a time, deleting that Property's superseded
     frontend source in the same reviewed commit.
  4. Complete: the localized Blog/News workflow, Media, SEO, preview, publication,
     no-fallback lifecycle and source cutover are proven for all 53 Blog posts and
     nine News posts.
  5. Complete: reusable Gallery, FAQ, Testimonial, Venue, and English Web Story
     families use published Payload records. Keep unique Service and Event pages in
     paired frontend content unless a demonstrated reuse or independent editorial
     workflow justifies another CMS model.
  6. Move homepage and sitewide settings last, once their relationships point only
     to reviewed records. Rebuild enquiry submission separately after its delivery,
     privacy, consent, retention, spam, analytics, and failure contracts are approved.
- Map every indexable legacy URL to keep, redirect, replace, or retire.
- Add metadata, canonical URLs, schema, sitemap, robots rules, and analytics.
- Complete any professional copy, photography, legal, or translation work.

**Exit when**

- Every in-scope reusable family reads approved published Payload content with no
  competing frontend duplicate; one-off frontend pages remain paired, localized and
  audited. Each import has reconciled before/after counts and a reviewed rollback
  boundary, editors can complete the representative Blog and Property workflows,
  launch content is approved, and every existing indexed URL has an explicit outcome.

## 7. Verify and launch

**Do**

- Test critical journeys across devices, browsers, keyboards, slow networks, and
  booking-provider failure states.
- Run accessibility, security, privacy, performance, SEO, analytics, backup, and
  rollback checks.
- Resolve the current above-the-fold image LCP warnings on the homepage, Property
  template, and Web Stories after confirming the actual LCP candidate at each target
  viewport; do not mark every image eager.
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
