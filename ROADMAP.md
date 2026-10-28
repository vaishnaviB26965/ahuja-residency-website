# Roadmap

Target: a production-quality launch in roughly 10–14 weeks after access, scope,
content ownership, and booking-provider cooperation are confirmed.

Environment terms: the legacy public site is WordPress at `ahujaresidences.com`;
Vercel Production is the rebuilt application. Shared-CMS activation is complete,
while custom-domain launch and final content/operational approvals remain open.
Completed entries summarize dated evidence; they are not a fresh deployment audit.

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
  Use the activated shared-data topology in [DEPLOYMENT.md](DEPLOYMENT.md).
  Rehearse schema/import changes against an isolated restore before applying reviewed
  changes to the shared database; do not provision a second content-promotion store.
- Separate required launch features from later ideas.
- Identify missing, outdated, or low-quality copy and photography.

**Exit when**

- One structured content model covers the portfolio and the launch scope is agreed.

## 3. Prototype and validate

**Do**

- [x] Port the supported September 24 handoff into the opt-in design: scoped style
  tokens and typography, responsive navigation, editorial refinements, inline Team
  biographies, Property amenities/actions, Help contacts and the Thank-you layout.
  See the [implementation review and comparison links](research/designer-handoff-implementation-2026-09-24.md).
  Clean URLs retain the current design. The written 60px/400 hero and 38px section
  rules take precedence over contradictory template overrides; small muted text
  uses an accessible darker color. Sister Companies stays on Team per the existing
  decision. The pack supplies no new imagery.
- [ ] Approve the rendered handoff refinements and intentional differences recorded
  in that review before final design consolidation. Existing content, contact and
  integration gates below remain open; the supported port does not approve claims
  or implement prototype booking prices, guest controls or enquiry delivery.
- Page-by-page finish pass after the shared-system port (supported implementation
  and verification; content/product approvals below remain separate):

  | Page | Follow-up status |
  | --- | --- |
  | Home | Supported refinements verified; [evidence](research/designer-handoff-implementation-2026-09-24.md#home-follow-up) |
  | All Stays | Verified and committed in `83d4826`; [evidence](research/designer-handoff-implementation-2026-09-24.md#all-stays-follow-up) |
  | Property | Supported refinements verified; [evidence and media limit](research/designer-handoff-implementation-2026-09-24.md#property-follow-up) |
  | Dining | Supported refinements verified; [evidence](research/designer-handoff-implementation-2026-09-24.md#dining-follow-up) |
  | Events | Supported refinements verified; [evidence and detail-photo limit](research/designer-handoff-implementation-2026-09-24.md#events-follow-up) |
  | Long Stays | Retired at Akshay’s request on October 7; [redirect outcome](URL_MIGRATION.md#long-stays-retirement-2026-10-07) |
  | Managed Housing | Later standalone design implemented in the opt-in EN/JA page; [scope and delivery boundary](research/managed-housing-handoff-2026-09-30.md). Visual approval and enquiry delivery remain open. |
  | Gurugram | Supported refinements verified; [evidence and remaining limits](research/designer-handoff-implementation-2026-09-24.md#gurugram-follow-up) |
  | Story | Supported refinements verified; [evidence](research/designer-handoff-implementation-2026-09-24.md#story-follow-up) |
  | Team | Supported refinements verified; [evidence and approval limits](research/designer-handoff-implementation-2026-09-24.md#team-follow-up) |
  | Help | Supported refinements verified; [evidence and approval limits](research/designer-handoff-implementation-2026-09-24.md#help-follow-up) |
  | Blog | Layout/navigation and all 53 covers verified in both languages after local media repair; [current audit](research/design-copy-and-image-reaudit-2026-09-24.md#asset-identity-and-local-loading) |
  | Thank-you | Supported refinements verified; [evidence and delivery boundary](research/designer-handoff-implementation-2026-09-24.md#thank-you-follow-up) |
  | Shared header/footer | Initial-render mismatch fixed; navigation, language switching and review-toolbar clearance verified; [evidence](research/designer-handoff-implementation-2026-09-24.md#shared-shell-follow-up). Dropdown styling aligned with the new system; [follow-up and browser limits](research/designer-handoff-implementation-2026-09-24.md#dropdown-styling-follow-up--september-30-2026) |

  The initial finish pass covered the supported page and shell layouts. The user's
  subsequent comparison exposed omitted Thank-you details and Dining/Events email
  links, corrected in the [page-by-page copy/image re-audit](research/design-copy-and-image-reaudit-2026-09-24.md).
  The subsequent [CMS reconciliation](research/design-cms-reconciliation-2026-09-24.md)
  adds eleven property editorial variants, nine Blog excerpts, twelve new Help FAQs
  and the former Long Stays page (retired October 7). The original audit records pre-reconciliation
  differences; the follow-up identifies what remains. Visual acceptance,
  CMS editorial/factual reconciliation, product decisions and final consolidation
  remain open; the layouts are not a blanket literal-copy or launch sign-off.
- [x] Align the remaining reviewed component states with the opt-in design:
  Gallery lightbox controls/counter, Search-button hover and Partner enquiry submit
  typography. Preserve native gallery keyboard behavior,
  disabled enquiry delivery and the clean-URL design. Broader browser/device and
  interactive-state coverage remains part of the final typography review below.
- [x] Remove the city-count statistic and matching hero claim from the opt-in
  homepage in English and Japanese; keep the current homepage unchanged.
- [x] Remove the date-helper sentence from the shared opt-in search bar in both
  languages while retaining date validation and search behavior.
- [x] Remove the invalid-date warning from opt-in search results in both languages;
  keep native date constraints and server-side date parsing intact.
- [x] Render and compare all eleven supplied page designs plus the shared shell at
  desktop/mobile sizes; integrate supported composition fixes. See the
  [rendered fidelity audit](research/design-page-structure-audit-2026-09-15.md#rendered-fidelity-follow-up).
  This closes that comparison pass, not the content approvals and product decisions below.
- Review evidence for the completed meeting-feedback slices is recorded in
  [September 14 implementation review](research/redesign-feedback-2026-09-14.md).
  The image follow-up now selects the six exact supplied photographs in the local
  CMS and restores their image sizing and homepage overlay header. Shared-CMS
  schema migration is complete; image publication and final photo-rights approval remain open.
- [x] Audit all supplied imagery: [file-by-file image audit](research/supplied-image-audit-2026-09-14.md).
  Restore the complete ET logo, contain Blog cover artwork instead of clipping
  printed branding, use the supplied larger conference master, and share the
  duplicate AIR boardroom asset. Keep ordinary photo cover crops responsive.
- [ ] Obtain a larger approved master for the 704px Events banquet photo if larger
  or high-density placement is required. Do not invent detail by upscaling it.
- [x] Show full CMS publication dates on Blog/News cards and allow metadata wrapping.
  Keep unreliable tag/topic filters deferred; mobile cards retain UTC date formatting.
- [x] Restore Dining's Café Breeze location heading and supplied editorial copy;
  restore the shorter Events composition around the combined ten-venue capacity
  table. Fixed page artwork is optimized from the supplied HTML's selected photos;
  venue/property records and detail-page media remain CMS-owned. Verified phone
  and local contact actions replace unsupported table-booking promises.
- [x] Restore About's supplied story and director biographies, separate Sister
  Companies below the team with a dashed rule, and provide biography expansion.
  The September 24 new-mode handoff uses inline expansion; clean URLs retain native
  profile dialogs. Remove superseded new-mode sections/CSS; retain clean-URL content.
- [x] September 13 meeting follow-up: remove Destinations from the new V1 navigation
  and limit Explore Properties to the six supplied-design properties, retaining
  published CMS media and links. View All Stays reports the published record count.
- [ ] P2: expand the curated property set only after photography review; restore
  Destinations navigation only with researched city editorial content.
- [ ] Confirm the meeting's replacement Discover Dining image and provide the final
  Contact Us/Stays modal designs. Current supplied files do not identify those revisions.

- [x] Implement the [September 13 typography audit](research/typography-audit-2026-09-13.md)
  corrections across the new design: shared type roles, page-specific scales,
  property/contact/status hierarchy and mobile labels. Verified 30 routes at desktop
  and mobile widths, representative narrow/tablet layouts and Japanese wrapping.
- [ ] Before final typography approval, complete 200% text-enlargement and exhaustive
  interactive-state clipping checks, physical font/fallback confirmation and a
  rendered comparison with the supplied designs; see the audit's verification limits.
  September 24 checks cover 200% text on Home and Team in both languages plus
  English Help and Thank-you, with rendered spot-checks recorded in the handoff
  implementation review. Broader browser/device and interaction coverage remains.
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
  statistics remain paired homepage editorial content. The homepage now reuses six
  answers from the new CMS Help selections; Testimonials and Help remain CMS-owned. It does not
  adopt the HTML files' broken mobile widths, fixed heights, placeholder property
  facts, unsupported prices, or invented booking actions. Review the homepage at
  mobile, tablet, and desktop sizes before
  extending these tokens or components to another page family. Evidence and the
  deferred boundary are recorded in
  [`research/preliminary-design-system-2026-09-01.md`](research/preliminary-design-system-2026-09-01.md).
- [x] Implement the supported portion of every supplied standalone preliminary page
  direction as an incremental review slice. The shared Header and Footer, Home, All
  Stays, Property, Restaurants, Events, Managed Housing, Blog/News, About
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
- [x] Align supported new-design static copy with the supplied HTML after the
  September 14 correction. Restore the exact homepage eight-city sentence, dining
  and event copy, Story/Team labels, sister-company descriptions, property headings,
  navigation/footer labels and empty-state wording. Preserve current-mode copy and
  keep product/data exceptions in the approval items below. The comparison inventory
  is in [the static-copy audit](research/redesign-static-copy-audit-2026-09-14.md).
- [ ] Consolidate every temporary design-review flag before launch. While review is
  active, the plain URL remains the current guest experience and explicit
  `?design=current` and `?design=new` URLs may compare approved page-level
  compositions on the same path in Preview and Production without changing content
  or booking behavior. Pages without an approved new body composition must continue
  to render the current page content in both modes; the shared shell may still follow
  the explicit mode so sitewide navigation and footer styling can be compared. Once
  a variant is approved, delete the
  rejected composition, promote the approved composition to the normal page owner,
  remove the shared query resolver, comparison toolbar, its footer clearance,
  the layout's request-rendering guard and review-only indexing header, and remove
  any flag-specific tests or documentation. Verify clean URLs at
  mobile, tablet and desktop sizes, confirm the discarded query values can no longer
  change rendered output, and prove the site has returned to its intended caching and
  rendering behavior.
- [x] Replace the new-design stay-length selector with check-in/check-out inputs.
  Infer calendar nights server-side: under 30 nights uses the existing hotel search,
  30+ nights the apartment search, retaining the existing Parklane 10+ night exclusion.
  Preserve dates across search/category navigation; validate impossible/reversed
  dates. These are browse filters, not live availability or a booking commitment.
  Current-mode stay-length URLs and controls remain compatible. Date arithmetic,
  native validation and a real homepage-to-results submission were checked.
- [ ] Resolve every preliminary-design action that has no verified local function
  before implementing it. The current unresolved shell set is Manage
  Booking, property-specific live-rate/room actions,
  and any legal or governance link not present in the local route inventory. For each
  decision, compare the linked current Production page with the named preliminary
  HTML page and record whether the action is mapped, relabeled, implemented, or
  deliberately omitted. The September 24 header's Book a Stay/Book action maps to
  the implemented local stay search; it does not promise live availability or create
  a booking. The mobile action bars now use this search on Home/Help and the
  Gurugram-filtered search on Gurugram; All Stays links to its existing filters.
  The shared shell includes the verified production WhatsApp destination and
  preset message in both designs/locales, through footer links and the original
  bottom-right floating action. The floating link opens WhatsApp in a new tab,
  clears mobile booking bars and uses a local SVG without a third-party widget.
  All four mobile action bars link to Contact and the verified reservations telephone.
  Exit with no dead, placeholder, or misleading action.
- [ ] Review the proposed Blog filtering with Diya (design/product). The current
  Production `/blogs/` page has no archive filters, and the existing Post tags are
  optional, free-form SEO phrases rather than the normalized Hotels, Serviced
  Apartments, and Banquets topics proposed by `AR preliminary
  designs/news.dc.html`. The opt-in Blog redesign therefore keeps the real CMS
  archive and full publication dates but deliberately omits topic and month filter
  controls. September 13 feedback defers filters to P2; before introducing them, define an approved,
  editor-readable topic model that covers every retained Blog article; do not infer
  categories from titles or tags. Exit with every filter backed by complete CMS data
  and a defined empty, pagination, English, and Japanese state.
- [ ] Complete the homepage content-readiness review before approval. Populate an
  approved review dataset with published Properties and Venues so their real
  new-design states can be checked. This includes AIR and Mayfield homepage images,
  while the two homepage dining/event tiles now use the exact supplied fixed artwork.
  The complete isolated review checkpoint verifies the property relationships. The Hotel and Serviced Apartment
  category tiles use the exact supplied design artwork as fixed, optimized local
  assets rather than assigning those generic photographs to Property records. Before
  approval, confirm the same records and media rights in the owner-approved deployment
  dataset and confirm sources and usage approval for the two category images and four
  supplied review excerpts. The product owner confirmed the static 500+ Properties,
  2,500 Rooms, and 8 Cities figures for this redesign slice on 2026-09-02. The
  mobile booking actions now map to local stay search, Contact and reservations
  calling after the September 24 supported-function approval. The redesign's single `Explore properties` carousel and `View all stays`
  action are carried forward because the existing unfiltered property-search route
  already owns the complete published Hotel and Service Apartment ordering. The
  carousel selects the six supplied-design properties from that source and keeps each verified link; it does not copy the
  preliminary HTML's unverified sector, description, price, or rating placeholders.
  Migration `20260914_193001_redesign_homepage_image` was applied to the shared CMS
  on 2026-09-15 after backup/restore rehearsal; see [DEPLOYMENT.md](DEPLOYMENT.md).
  Publish the six approved `New design homepage image` selections through the
  authenticated Production CMS; they are currently selected only in local review.
  When consolidating the approved design, move these selections into `homepageImage`
  and remove the temporary review field and superseded variant.
  Exit with no placeholder records, prices, ratings, unsupported actions, or
  migration-only image fallbacks.
- [ ] Approve the All Stays redesign after product/design resolves its unsupported
  controls. The opt-in `/blogs/search-listing/?design=new` composition implements the
  supported portion of `AR preliminary designs/all-stays.dc.html`: the existing
  destination and inferred date-range stay-length query, all published Properties in their current
  ordering, Hotel and Service Apartment type filters, localized CMS summaries and
  images, and real detail links that preserve review mode. Current Production at
  `https://ahujaresidences.com/blogs/search-listing/` and the local `current` variant
  remain the simple established card grid. The new check-in/check-out browse filters
  now feed a design-aligned result-count/city heading and localized date caption.
  The September 24 All Stays follow-up also aligns result width/spacing, stacks search
  fields at tablet widths and corrects image source sizing at the 860px card boundary;
  see the [slice review](research/designer-handoff-implementation-2026-09-24.md#all-stays-follow-up).
  Decide whether the remaining guest, amenity, neighbourhood, sorting, price-pin map, nightly/monthly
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
  combined events landing page. The opt-in composition follows the supplied Café
  Breeze and Asagao focus using published Venue relationships and fixed design
  artwork, without asserting that these are the entire restaurant inventory. It maps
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
- [ ] Approve the separate Managed Housing standalone design and complete its
  eventual enquiry integration. The September 30 update adopts the newly supplied
  split hero, services/process layout, company form panel and mobile contact bar;
  [implementation evidence](research/managed-housing-handoff-2026-09-30.md) records
  supported copy and intentional differences. Public submission remains disabled with phone/email alternatives; the retained
  form is connected in synthetic TEST and protected staged Production. Confirm property-specific service scope, meal/cook
  availability, lead times, billing/account arrangements and Japanese copy before
  publication; do not restore prototype response promises or fake receipts. The
  [enquiry activation checklist](#enquiry-activation-checklist) owns field mapping,
  recipient, delivery, storage/privacy and safe-test gates before activation,
  including the expanded eleven-field form.
- [x] Retire Long Stays from the new design at Akshay's request (2026-10-07).
  Removed its page layout, header/footer entries, Home monthly-rate promotion and
  Help card in EN/JA. The Home Serviced Apartments tile now opens that listing;
  the shared mobile action opens Contact. Old URLs permanently redirect to the
  localized Serviced Apartments page, preserving valid design selection.
  [URL_MIGRATION.md](URL_MIGRATION.md#long-stays-retirement-2026-10-07) owns the route outcome.
  Existing CMS records and schema remain for persisted-data compatibility, labeled
  retired with preview disabled; the local editorial importer no longer creates
  this page. There is no Long Stays publication or enquiry-integration work remaining.
  Removal verification passed lint, TypeScript, all 198 tests, locale/route audits
  and the production build; local checks covered ten redirect variants, fourteen
  EN/JA page responses, sitemap exclusion and desktop/mobile navigation.
- [ ] Approve the combined Events redesign and reconcile its venue inventory and
  enquiry contract. The comparable Production page is
  `https://ahujaresidences.com/restaurants-banquet/`, the local route is
  `/restaurants-banquet/`, and the target is `AR preliminary
  designs/events.dc.html`; the narrower `/meetings/` and `/banquets/` routes remain
  separate detail pages whose opt-in styling keeps their current content and
  behavior. The combined Events composition uses the four existing event
  categories and their real local links, the selected design photographs, and the
  shared 10-row capacity dataset filtered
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
- [ ] Approve the separate Story/Team redesign, historical asset, and sister-company
  destinations. Current Production is `https://ahujaresidences.com/about-us/`, the
  local route is `/about-us/`, and the paired targets are `AR preliminary
  designs/story.dc.html` and `AR preliminary designs/team.dc.html`. The opt-in
  composition now separates Story at `/about-us/?design=new` from Team at
  `/our-team/?design=new`, matching the supplied page boundary. Clean About URLs
  retain their established composition and anchors; old new-design `#our_team` links
  forward to Team. The Team review route stays noindex and outside the sitemap until
  final design consolidation. Following the
  September 13 feedback, it uses the supplied story and director biographies, all
  16 leadership records, and the current contact handoffs. The September 24 handoff
  replaces new-mode profile dialogs with inline Know more/Less biography expansion;
  current-mode profile dialogs remain unchanged.
  Superseded new-mode statistics, offerings, promises and values were removed;
  the current variant retains them. Sister-company cards reuse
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
  preliminary caption. These supplied-design details are now in the opt-in review
  composition, not independently verified business records. The September 15
  [page-structure audit](research/design-page-structure-audit-2026-09-15.md) also
  corrects supported header/footer destinations. Exit when the content owner approves the quantitative About
  claims and people roster, asset rights and caption, final Story/Team information
  architecture, and every sister-company destination, with English/Japanese desktop,
  mobile, expansion-control, and link review passing.
- [ ] Approve the Help redesign and resolve its unsupported service actions and
  operating claims. Current Production is `https://ahujaresidences.com/faqs/`, the
  local route is `/faqs/`, and the target is `AR preliminary designs/help.dc.html`;
  the separate `/contact-us/` route remains the full property directory and enquiry
  page. The opt-in composition renders twelve supplied-design FAQs from separate
  CMS selections; current mode retains its nineteen original answers. Home reuses
  three new answers per group. Current Site Settings and paired Contact data supply
  telephone, email, office and CTA details. Its five quick routes point
  only to verified local search, contact, managed-housing, events and
  Japanese guest service journeys. The September 24 direct-contact section reuses seven existing
  apartment contacts, central hotel reservations and event contacts; it introduces
  no replacement phone records. Resolve the source-number conflicts in the content
  approval gate below before launch. Product and the Ahuja operations owner must decide whether the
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
  The September 24 re-audit resolved the local image-optimizer restriction through
  the documented public-original fixture repair; all 22 HAYs and 17 AIR full-size
  gallery photos decoded locally. See the [media evidence](research/design-copy-and-image-reaudit-2026-09-24.md#asset-identity-and-local-loading).
  Shared storage is unchanged. Recheck shared-media delivery on the deployment
  network before release; retain private-address protection.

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

- [x] Separate Blog and News in the redesigned Articles navigation, archive links
  and footer. News cards reuse an HTTPS publisher link from the final CMS content
  paragraph when one is present; local article routes remain available.
- [ ] Complete the October 13 owner feedback, one review PR per original tab, in
  the [feedback tracker](https://docs.google.com/spreadsheets/d/1xkNLxPJpgDc476qDUIRtj90cWPHbTr-F3qXCybirASI/edit).
  Its Implementation status column owns each row's review and dependency
  state. Akshay approved restoring the requested Property FAQs on October 13;
  both compositions again use the existing CMS-selected FAQ relationships.
  Property corrections are checked-in editorial plans under
  `scripts/data/property-feedback/`. The reviewed Property, Venue and Overall
  changes were published and audited on October 17; [DEPLOYMENT.md](DEPLOYMENT.md)
  records the owner-requested backend maintenance release and retained versions.
  The checked-in runners remain restricted to the disposable Docker fixture.
  Keep source screenshots, private fixture snapshots and inaccessible replacement media out of
  Git. Do not replace missing approved photos with generic imagery. The dated
  [AIR review](research/feedback-2026-10-13/air.md) records the initial verification
  and source-access boundary; other tab reviews are added in their own PRs.
- [ ] Publish the reviewed amenity copy/deduplication and localized News source
  links through authenticated Production CMS. The checked-in editorial rehearsal
  script is restricted to the disposable Docker fixture; committing its copy/link
  inputs does not change shared content. Verify published property amenities and
  News detail/archive links in both languages after publication.
- [ ] Close the post-migration credential and administrator handover with the
  operator. Verify whether the deferred rotation and migration-account replacement
  were completed; record safe evidence or complete the outstanding authorized work.
  Exit with no unresolved exposure/ownership follow-up hidden inside a completed
  migration item. Evidence: D1 in
  [`research/documentation-audit-2026-09-08.md`](research/documentation-audit-2026-09-08.md).
- [ ] Implement and verify the accepted CI/browser/accessibility and security-header
  baseline. Node tests and locale/route audits already run before builds, but there
  is no checked-in CI workflow, Playwright/accessibility automation or application-wide
  header configuration. Wire the relevant checks into CI; cover critical guest and
  editorial flows; define performance budgets; verify CSP and the remaining headers
  against booking, media and preview behavior. Exit with repository and deployment
  evidence for the claimed controls. See D2 of the documentation audit.
- [x] Complete the incremental Property cutover in decision 0003. All 41 retained
  Property identities use published Payload content; the frontend snapshots,
  ownership bridge and one-time import commands were removed on 2026-08-29.
  Detail, listing, search, homepage and sitemap consumers share that publication
  source. Import counts, deployment checks and recovery archives remain in the
  [migration evidence](research/staging-cms-verification-2026-08-22.md). Content
  approval, credential handover and operational recovery remain separate open items.
- [x] Replace Blog and News snapshots with localized Payload Posts. All 53 Blog and
  nine News identities, pagination, details, homepage, related cards and sitemap use
  the same published source. The superseded snapshots and import commands are deleted;
  lifecycle and restore proof are in the migration evidence.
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
- [ ] Reconcile portfolio metrics across Home, About and Partner With Us with the
  business owner. Current paired Home/About copy says 10 cities; the approved homepage
  redesign says 8 cities and 500+ properties, while Partner copy says 560+ properties.
  Record each metric's definition, scope, source and effective date before harmonizing
  values or assigning shared Site Settings ownership. Preserve the 2026-09-02 redesign
  approval; the 41 listed Properties and seven CMS Cities are not evidence of the full
  business portfolio. Exit with consistent, sourced claims across both languages.
- [x] Keep homepage-only `stayFeatures`, provider-card presentation, the exact
  approved statistics and supplied review excerpts in paired frontend content.
  The redesigned Home and Help now share the CMS FAQ selections; the duplicate
  homepage FAQ strings were removed. The redesign's six-property carousel selects from the
  canonical unfiltered search results and links to the complete route; the current composition retains its
  curated Hotel and Service Apartment carousels. Do not create separate card, Service,
  FAQ, or Testimonial records for this one composition until the same business content
  has a second real consumer or a confirmed independent editorial workflow.
- [x] Keep unique About, Managed Housing, Partner With Us, Hospitality Services and
  Contact bodies in paired frontend content. Shared records may be reused without a
  generic page builder. The factual-review and enquiry items below own launch approval.
- [x] Replace repeated dining/event identities and media with 16 reusable Payload
  Venues. Storytelling, metadata, layout and capacity facts remain in paired frontend
  content; guest consumers omit unpublished Venues. Migration and lifecycle evidence
  are in the staging record. Facts, rights and enquiry delivery remain open below.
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
  Oasis venue for up to 100 guests. The reconstructed Blog copy was aligned with the property
  facts provisionally, but an Ahuja content owner must approve the resolution before
  launch. Reconcile the historical source-defect inventory against today's CMS and
  paired content; do not treat deleted snapshots or old captures as current records.
  The inventory includes GCR identity/fact/alt-text conflicts, Cybercity-1 hero alts
  naming City Centre, Cybercity-2's name-only testimonial, five-star Google artwork,
  and third-party or watermarked floor plans. Record an approved correction, removal
  or evidence of prior resolution for each in the
  [property evidence](research/public-site/property-detail-content-2026-08-03.md).
  Also verify leadership roles, LPCS contacts, every Contact directory entry and
  legal/Japanese review of the Whistleblower Policy. The captured Mumbai and Bangalore
  telephone links differed from their displayed numbers; confirm the intended numbers
  against current content with the owner. The September 24 handoff gives Ahmedabad's
  Dharmesh `+91 99108 09659`, while the current contact source gives `+91 78389 47410`;
  Help retains the existing source until the owner resolves the conflict. Also
  confirm the office landline `+91 124 717746`. Apply the same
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
- [ ] Close the remaining Property launch-content approvals recorded in
  `research/public-site/property-detail-content-2026-08-03.md`: durable media rights
  and credits, factual and Japanese editorial review, enquiry delivery, Google-review
  artwork policy, final metadata-base/canonical normalization and certified
  booking-confirmation verification. The 2026-09-02 Vercel Production activation did
  not approve those claims or complete custom-domain launch. Enquiry submission stays
  disabled until its privacy, validation, spam, analytics, retention and failure
  contracts are approved.
- [x] Keep the Whistleblower Policy in paired frontend content and remove its unrelated
  theme-demo hero. Responsible legal and Japanese-language approval remains open in
  the content review above.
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
  outcome. The captured production PeopleStrong navigation destination returned 404;
  see `research/public-site/careers-handoff-2026-08-03.md`. Resolve the separately
  unreachable Ahuja Rentals destination before treating either integration as complete.
- [ ] Complete a production-behavior inventory before declaring parity. Reproduce only
  approved guest-visible contracts with the Next.js platform and current dependencies;
  do not port Elementor, TemPlaza/UIkit, Revolution Slider, Owl/Slick, Contact Form 7,
  Popup Maker, TranslatePress runtime, WP Job Openings, Advanced Product, duplicate
  jQuery stacks, or legacy tracking packages merely because production loads them.
  The [September 26 read-only functionality audit](research/wordpress-functionality-audit-2026-09-26.md)
  covers forms/integrations, booking scripts, popups, recruitment, tracking and
  204 redirect rows; it does not establish end-to-end parity. Close these findings:
  reconcile the Mumbai/Ahmedabad/Bangalore contact numbers; approve replacement
  of native job applications and map all six old job
  URLs; reconcile useful legacy redirects in `URL_MIGRATION.md`; preserve or retire
  cross-page campaign attribution, distinct restaurant/banquet lead flows and any
  active social feed. The six disabled virtual tours require keep/retire decisions,
  not automatic restoration. Complete the remaining public interaction checks
  and authorized delivery tests listed in the audit before closing this item.
  Partner (both designs) and current Managed Housing now disclose unavailable
  delivery before accepting input; their visible fields are disabled.
  Seven verified page aliases, footer WhatsApp links and the site-wide floating
  WhatsApp action are implemented locally. The number, like the footer phone, remains a
  fixed verified contact pending the existing Site Settings consumer migration.
  Release review found and corrected an 8px overlap with the separate Long Stays
  mobile call bar. The September 24 CMS migration was applied on September 30
  after a fresh backup and isolated restore/up/down/up rehearsal; all 18 migrations
  are applied with existing record counts unchanged (see `DEPLOYMENT.md`).
  Reviewed editorial publication still needs an authenticated Production CMS
  administrator. Long Stays was subsequently retired on October 7 and no longer
  requires publication.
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
- [ ] Establish ongoing database and independent Media backup/recovery operations.
  The September 2 archive extraction and isolated database restore prove that
  checkpoint, not a scheduled recovery service. Record the owner, schedule, retention
  and tested restore procedure before launch; keep destructive hosted Media actions
  disabled until that operational boundary is reviewed.
- [ ] Complete the first authenticated shared-CMS editorial smoke test with an approved
  administrator session. Prove one draft stays private in protected Preview, then use
  Production Payload to publish, unpublish and republish it and verify its detail,
  aggregate and sitemap consumers. Do not bypass access controls or use a local API
  override as evidence.

**Exit when**

- A representative guest and editorial journey works: authenticated Preview can
  render drafts without exposing them to anonymous guests, and an authorized
  Production release updates its detail, aggregate and sitemap consumers correctly.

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
  Capture before/after counts and prove rollback, then apply one reviewed,
  backward-compatible migration to the backed-up shared database under decision 0004.
  Never use the shared database as the first migration test.
- The CMS foundation and retained Property, Post, resource Page, Venue and Web Story
  migrations are complete; see the reconstruction ledger and dated migration evidence.
  Finish the remaining sitewide Settings consumers and content approvals without
  moving unique homepage or Service compositions into generic CMS records.
- Rebuild enquiry submission after delivery, privacy, consent, retention, spam,
  analytics and failure contracts are approved; keep it separate from content migration.
  The [September 26 authenticated WordPress inspection](research/wordpress-enquiry-routing-2026-09-26.md)
  establishes the eight main forms' staff recipients and guest acknowledgements,
  Microsoft 365 transport, enabled Google Sheets/Salesforce rules and evidence of
  stored WordPress entries. Recipient/integration discovery is no longer wholly
  unknown; configuration does not prove delivery or approve reuse. Confirm current
  owners and agency CCs, use the replacement-tracker plan below for Contact Us,
  correct banquet field mapping in the new email template and approve the new
  site's retained form journeys and downstream destinations. Finish remaining
  mappings, consent/retention and failure handling, then verify with authorized
  test recipients before enabling the rebuilt forms.
  Use the [enquiry activation checklist](#enquiry-activation-checklist) below for
  the operations/agency confirmation and implementation handoff.
  The September 24 new-mode Thank-you layout explicitly says online enquiry delivery
  is not connected and offers existing telephone/email contacts. Replace that notice
  with a receipt only after verified submission success; never infer delivery, guest
  identity or a reference from arbitrary query parameters. Verify response-time
  promises before displaying them.
- Map every indexable legacy URL to keep, redirect, replace, or retire.
- Add metadata, canonical URLs, schema, sitemap, robots rules, and analytics.
- [ ] Add an approved browser favicon. Component-state verification found
  `/favicon.ico` returning `404` on both localhost and the deployed baseline.
- Complete any professional copy, photography, legal, or translation work.

**Exit when**

- Every in-scope reusable family reads approved published Payload content with no
  competing frontend duplicate; one-off frontend pages remain paired, localized and
  audited. Each import has reconciled before/after counts and a reviewed rollback
  boundary, editors can complete the representative Blog and Property workflows,
  launch content is approved, and every existing indexed URL has an explicit outcome.

### Enquiry activation checklist

#### Scope and current evidence

Akshay's October 17 direction is to create and manage new lead trackers, their
sharing and application integration. Legacy tracker access is not a prerequisite
for collecting new website enquiries. WordPress is a read-only reference for the
replacement website; this work does not change or repair the legacy site. This
checklist now includes authorized spreadsheet provisioning. Five native Google
workbooks have been created under Akshay's explicitly selected account,
akshaypatel.y@gmail.com. Hosted TEST and protected staged Production delivery are
verified; public acceptance remains off. Google uses short-lived federation and
no permanent service-account keys. A dedicated Vercel recovery credential was
explicitly approved and stored in private Supabase Vault. No email/CRM message or
public form activation was performed.

The [provisioning manifest](research/lead-tracker-provisioning-2026-10-17.json)
records actual file, tab, table and protection IDs. All 21 tabs are provisioned.
Reservations contains one clearly marked synthetic production connection row;
the other three production files contain no lead rows. TEST contains 21 synthetic
fixtures and verification rows recorded in the manifest; do not repeat successful writes merely to reproduce evidence. Jaideep's planned
grants are saved. Diya's TEST Editor grant is saved and verified after Akshay's
explicit confirmation of diyais@stanford.edu. Remaining staff invitations are now
saved to the approved business addresses using Google's non-Google invite method;
recipient acceptance and the source-custodian follow-up remain to be verified.
Do not create replacement files on a later run.

The [October 17 evidence](research/lead-tracker-planning-2026-10-17.md) records
the meeting/email direction, fresh workbook metadata/header reads, an authenticated
read-only WordPress configuration inspection and code gaps.
The [WordPress routing inspection](research/wordpress-enquiry-routing-2026-09-26.md)
and [field inventory](research/wordpress-functionality-audit-2026-09-26.md) remain
the earlier baseline for the old forms. Configuration is not proof of delivery.

The old workbook has 26 tabs; nine documented website writes correspond to eight
form contracts, with Contact Us written to two tabs. Other Meta, manual and
campaign workflows must remain outside this cutover. The current connection
can read metadata/headers but cannot establish the old file's permission roster.
The authenticated inspection confirms the nine Sheets and eight Salesforce rules
are enabled. Partnership mail now routes to Medha, superseding September's Jaideep
recipient. Salesforce Email/Phone values were masked by the browser tooling and
still need verification through the new app's authorized Salesforce setup.

Local preparation validates eight legacy shapes and supplies new-tracker delivery
plans, provider clients, federation token acquisition code and a processor.
The old runtime worksheet mapping has been removed. All eight kinds now map to
the provisioned files/tabs and the new reference/context/attribution/notice fields.
Schema preflight, reference reconciliation and independent native-table maintenance
are implemented. The two keyless service accounts, project/environment federation
and file/protected-source grants are configured after Akshay's explicit approval.
Live Google token exchange, all eight TEST layouts and one exact synthetic
append/readback/table expansion passed. TEST was denied all four production files;
Development was denied impersonation of the production identity. Actual hosted
Preview and protected staged Production token exchange and immediate append/readback
also passed on October 18.
The submission endpoint, PostgreSQL journal, authenticated worker and retained
form hooks are implemented. Hosted Preview and protected staged Production now
use separate logical databases and limited identities in one new **$0 Free**
resource of the existing Supabase installation. Strict TLS, all four database
cross-access denials, scoped Vercel secrets and browser → journal → immediate
Sheets delivery passed. Supabase runs minute-level recovery using the explicitly
approved dedicated protection credential in private Vault; the four website SQL
identities cannot read Vault or invoke its owner-only function. Public Production
flags remain off and its domain was not promoted. At that October 18 checkpoint,
Salesforce/mail were disconnected; later Preview-only extensions are recorded below.
The normal suite and real PostgreSQL regressions cover duplicate races,
interrupted claims, changed payloads, maintenance, authentication, real role grants,
logical-database isolation and environment drift. Five-minute Supabase staging
health checks and failure/recovery alerts initially used temporary Resend to
Akshay's Gmail. The approved October 20 Microsoft connection replaced those
alerts with Reservations delivery; the local monitor remains paused. Company-domain
Resend is a deferred alternative, while current staging keeps its existing Vercel
hosting and verified Microsoft delivery. Optional DNS/sender setup is tracked in the
[email handover](#email-sender-and-lead-notification-handover). Both journals passed a
consistent backup/restore rehearsal. Independent production incident coverage,
scheduled backup/inactivity handling and public data-handling/release decisions
remain open.
See the [October 18 connection evidence](research/website-sheets-connection-2026-10-18.md). Authenticated Salesforce browser inspection became available
on October 18; Akshay then explicitly restricted Salesforce to **read-only**.
The later explicit approvals completed the separate Preview OAuth connection and
read-only metadata verification. October 24 also prepared the fixed mappings and
duplicate safeguards without sending leads. The current hosted runtime delivers
to Sheets and its approved synthetic Preview Microsoft mail mode, pinned to
Akshay's Gmail. Salesforce sending, guest mail and real staff delivery remain
inactive and retain separate test/release gates. Optional Resend Preview mail is
prepared but inactive.

The [October 18 Salesforce inspection](research/salesforce-readonly-inspection-2026-10-18.md)
confirms standard Lead ingress with the two legacy record types, followed by an
active redirect into the operational custom Lead tracker. The redirect runs on
both creation and updates with no entry conditions and matching-record checks
disabled; each category also invokes an email action. This creates a duplicate
and notification risk for blind upsert/replay. Apartment check-in maps to custom
Event Date, and downstream field lengths are narrower than the new website's
input bounds. These are planning findings, not changes to Salesforce or verified
historical delivery failures.

- [x] Prepare fixed, validated mappings for all eight kinds and expanded Company
  Housing against actual field and record-type picklist metadata. Full input and
  context are preserved in Description → Comments; short name/company labels are
  explicitly marked when abbreviated. Optional values without an exact supported
  structured field stay in the summary. The full hosted mapping metadata preflight
  passed with delivery disabled. No ownership/flow/schema change is made.
- [x] Implement reference/fingerprint reconciliation and duplicate safeguards:
  immutable journal claims, create-only transport honoring duplicate rules, no
  blind retry/upsert after uncertainty, and no merge on guest email alone. The
  read-only candidate helper never authorizes another create. Package-owned fields
  remain unused. See the [prepared contract](DEPLOYMENT.md#prepared-salesforce-mapping-and-duplicate-contract).
- [ ] Before any CRM test/activation, confirm preserved legacy business semantics:
  expanded Housing still selects Hotel Sales; Apartment check-in becomes custom
  Event Date; Restaurant booking date becomes Follow-up Date. Verify effective
  ownership, all custom-record propagation and native email actions. The plan
  builder blocks combining CRM with app staff/guest email until that policy is
  reviewed. Resolve the legacy Hotels text-to-lookup mapping before using it;
  current drafts preserve property context in the summary instead.
- [x] Create and authorize the separate Salesforce connector for website Preview
  only, using the explicitly approved Sohan identity/API/offline grant. Dashboard
  token issuance and the new app's 365-day refresh policy are verified.
- [x] Verify actual hosted Preview OIDC/token/API access through a private
  read-only check: the approved identity, both standard record types and selected
  standard/custom field metadata passed. Development token access was denied.
  See the [hosted evidence](research/salesforce-connection-preflight-2026-10-22.md#october-24-hosted-read-only-verification).
- [x] Run the separately approved direct Salesforce Contact/Others test without
  changing existing configuration. One standard Lead and its native custom
  tracker record retained the TEST description/reference, owner Sandeep and New
  status. This UI rehearsal does not verify the website write/replay path or
  notification inbox receipt. See the [direct-test evidence](research/salesforce-test-notification-review-2026-10-25.md#october-27-approved-direct-live-test--completed).
- [x] Verify one Contact/Others enquiry through the actual protected website form,
  acceptance API, private journal, worker and approved Salesforce connection.
  The standard Lead, native tracker copy and TEST Sheet retained the same
  reference and TEST details; delivery health was clean. The bounded one-enquiry
  Preview is separate from ordinary CRM activation. See the [website-test evidence](research/salesforce-website-test-2026-10-27.md).
- [ ] Keep Salesforce lead delivery disabled until the prepared mappings and
  reconciliation pass a separately approved controlled test of CRM/mail effects,
  and lead submission
  is separately approved. Review any Production identity/environment grant
  separately; the current credential is write-capable in the live org. No browser
  session, WordPress token or unrelated existing OAuth app is transferable access.

#### Tracker inventory and access boundaries

**Provisioned inventory: five Google spreadsheet files, 21 tabs total.**
There are four production workbooks, with eight enquiry tabs and four Overview
tabs (12 tabs), and one synthetic-only test workbook with the same eight enquiry
tabs plus Overview (nine tabs). No per-property spreadsheets, duplicate Contact
copy, all-leads master workbook or additional raw-data reporting copy is planned.

| Production workbook | Exact enquiry tab titles | Kind / legacy form ID | Intended operational editor (grant pending Google identity) |
| --- | --- | --- | --- |
| [Ahuja Website Leads - Reservations](https://docs.google.com/spreadsheets/d/1W4868ehG7sdSMAvfqe7n51xz7AR_630l9An7_JreCi4/edit) | Hotels Enquiries; Contact Us Enquiries | hotel / 25070; contact / 26668 | Verified reservations staff or restricted reservations group |
| [Ahuja Website Leads - Corporate Housing](https://docs.google.com/spreadsheets/d/1JCVUxm1eT7VdEmMV2GLd8CMv_LiqMehF04XWMbOAbyg/edit) | Service Apartments Enquiries; Managed Housing Enquiries | apartment / 25185; managed-housing / 26687 | Sandeep |
| [Ahuja Website Leads - Dining and Events](https://docs.google.com/spreadsheets/d/1a6Caj20tHccnlPA9mTK4zgoeMz3ysXR9tXhfooSG0L0/edit) | Restaurant Enquiries; Banquet Enquiries; Banquets and Lawns Page | restaurant / 26585; banquet / 23418; banquets-landing / 27342 | Jai |
| [Ahuja Website Leads - Partnerships](https://docs.google.com/spreadsheets/d/1JPjZ-goGNiTi7TsAYpxkEFR4lgcuvByjKyhMKvN8v80/edit) | Partner With Us Enquiries | partner / 26660 | Medha |

The fifth file is [Ahuja Website Leads - TEST](https://docs.google.com/spreadsheets/d/1Lz8cdAhMg1Cn-7rCoW1Sw_Eo7iTiQwCgkdBqhDedBDE/edit).
Actual IDs and URLs are recorded in the provisioning manifest. Each Overview
contains usage instructions, its owner/escalation,
the schema version and counts from that workbook's own tabs; it exposes no other
team's raw records. All production tabs are shared across properties, with
server-resolved property/venue columns. Separate files provide the team viewing
boundaries: [protected ranges and hidden tabs are not confidentiality controls](https://support.google.com/docs/answer/1218656?hl=en).

The eight-tab baseline covers the eight documented contracts; it does not approve
eight new UI placements. Resolve the retained new-site journeys before freezing
their schemas and activation scope:

- Contact Us's hidden second destination is replaced by attribution columns in
  the single Contact Us row. Confirm any reporting needed for the new site; the
  old second write remains unchanged while WordPress runs.
- Book a table 24390 and Contact Us Form_copy 27639 have no enabled AFI rules.
  The published restaurant popup uses the main Restaurant Form, not Book a table.
  Neither extra definition establishes a ninth new-site contract. Book a table
  has guest-count/date and optional-email differences: if that journey is retained
  in the new site, explicitly approve its contract and revise production/test tab
  counts before creation. Limited WordPress page searches do not prove either
  legacy definition unused; their legacy retirement is outside this work.
- Keep the banquet campaign tab separate initially because its form fields and
  source differ. Verify the journey behind the implemented
  /banquets-and-lawns/ to /banquets/ redirect; a URL redirect alone does not migrate
  the campaign form.
- Restaurant/event tabs can be provisioned empty, but remain disabled destinations
  until their retained local UI/handoff scope is settled. Do not invent a restaurant
  booking modal or turn a lead into a confirmed reservation.
- Leave the old workbook, existing WordPress rules and unrelated Meta/manual
  pipelines running while legacy public pages still use them. Historical data
  import, deletion and old-tracker access cleanup are separate work.

#### Ownership and sharing plan

Akshay explicitly selected the connected akshaypatel.y@gmail.com account for all
five files after the initial company-storage proposal. This user decision
supersedes the earlier company-owner creation gate. The files are in its private
ChatGPT folder, with no Shared Drive or other parent grants observed. Akshay owns
sharing and recovery; Sohan remains the intended technical custodian. No transfer
or company-domain ownership is implied, and no later ownership transfer is assumed.
The configured runtime service accounts write these existing files rather than own them.

Earlier non-notifying grants to Sohan, Namrata, Sandeep, Jai and Medha's known
company addresses were rejected; the unsigned invitation alternative was cancelled.
This does not establish that those people lack Google accounts or lacked access
to the old trackers. The October 18 read-only follow-up confirmed that the legacy
automated tracker permits **anyone with its link to view**, and the separate
website-feedback Sheet permits **anyone with its link to edit**. Link access is
not a verified named-person grant. The old automated tracker's viewer-facing UI
does not expose its individual permission roster. Existing Sheets reveal two
other Google accounts whose staff owners remain unverified; do not guess their
identity or grant them new tracker access solely from that association. See the
[sharing follow-up](research/lead-tracker-planning-2026-10-17.md#existing-sharing-and-google-identity-follow-up).

Outlook/Microsoft 365 addresses can also have a Google sign-in; a new Gmail
mailbox is not required ([Google guidance](https://support.google.com/accounts/answer/27441)).
Akshay instead explicitly approved sending the known company addresses Google's
non-Google invitations on October 18, after reviewing the warning that anyone
holding an invitation can access without signing in, including if forwarded.
All twelve staff Editor grants below are now saved and verified by Drive
readback. All five files retain Restricted general access, and no public or
whole-domain grant was added. This invitation method is not verified/PIN visitor
sharing and does not establish authenticated recipient identity. Do not ask for
the known company contact emails again or guess alternate personal accounts.

- [x] Send the approved staff invitations and verify the exact saved grants on
  all five files. Jaideep's, Diya's and both service accounts' grants are unchanged.
- [x] Confirm staff can access their trackers. Akshay confirmed staff tracker
  access on October 26, 2026; do not request alternate emails or resend invitations.
- [x] Confirm the Reservations/alert owner. Akshay confirmed Sohan monitors
  `reservations@ahujaresidency.com` and delivery-failure alerts on October 26.
- [ ] Sohan's authenticated source-custodian access remains a separate follow-up:
  his file Editor grants currently
  allow the same follow-up cells as other operational editors, without adding
  him to the protected-source editor allowlists.

| Business identity / role | Saved access |
| --- | --- |
| Sohan Sharma, sohan.sharma@ahujaresidency.com | Editor across all four, currently follow-up cells only; protected-source custodian access pending separately; Akshay controls file sharing |
| Namrata Bhujel, namrata.bhujel@ahujaresidency.com | Operational Editor across all four, restricted to follow-up cells |
| Jaideep Ahuja, jaideep@ahujaresidency.com | Editor for Partnerships; Viewer for the other three |
| Medha Tiwari, medha.tiwari@ahujaresidency.com | Partnerships operational Editor; current recipient of partnership enquiries |
| Sandeep, sandeep@ahujaresidency.com | Corporate Housing Editor only |
| Jai Nautiyal, jai.nautiyal@ahujaresidency.com | Dining and Events Editor only |
| Reservations mailbox, reservations@ahujaresidency.com | Reservations Editor only; staff tracker access confirmed by Akshay October 26; Sohan monitors the mailbox and failure alerts |
| Akshay, akshaypatel.y@gmail.com | Verified Owner of all five files, explicitly chosen by Akshay; controls sharing and recovery |
| Diya, diyais@stanford.edu | Verified TEST Editor after Akshay's explicit approval; source protections remain in place; no production access planned |
| Production Google service account | Verified Writer on the four production files only, and allowed editor of machine-owned ranges; exact Production subject only |
| Non-production Google service account | Verified Writer on TEST only; live checks denied all four production files; exact Preview/Development subjects only |
| Rudra, property managers and other reviewers | No blanket raw-sheet grant; retain approved event email escalation and provide only the access their verified work requires |
| Digitactix and other external parties | No new raw-sheet grant by default; only seo@digitactix.com retains the approved staff-email copy; SEM is excluded |

These saved grants use the business addresses approved by Akshay, not a claim
that their Google accounts or employment status were freshly verified. Additional
sharing still requires a recipient and role within authorized scope; an email CC
or Priya's sharing of meeting notes does not itself require access to guest leads.

All five currently use Restricted general access. Use no anyone-with-link, whole-domain grant, publishing
to the web or broad parent-folder inheritance. Disable editor resharing where
supported. Protect entire source tabs except the eight staff follow-up columns;
allow the app and verified source custodians to edit source cells. Protection prevents accidental
edits, not copying by authorized viewers. Verify effective inherited/direct ACLs,
named-user access and unauthorized-user denial after sharing; record non-secret
permission IDs/roles so offboarding and grant changes are reviewable.

#### Email sender and lead notification handover

Akshay approved temporary Resend staging alerts to **akshaypatel.y@gmail.com** on
October 18 while requesting Ahuja Microsoft 365 access. Replace that personal
staging arrangement with a company-controlled sender once access is available;
the intended mailbox is **reservations@ahujaresidency.com**, matching the observed
WordPress WP Mail SMTP connection. This is a future new-site authorization, not
permission to copy WordPress tokens or modify its working connection. The
failure-alert recipient moved from Akshay's Gmail to
**reservations@ahujaresidency.com** on October 20 after Microsoft sending and both
inboxes were verified. Akshay confirmed Sohan monitors Reservations and failure
alerts on October 26; a backup person remains a nonblocking handover todo.
No Google file ownership change is implied by this email handover. Supabase cloud
alerts remain enabled; Akshay explicitly confirmed keeping the local monitor off.

On October 20 Akshay deferred DNS/domain setup and retained protected Vercel
staging. The subsequent approved Reservations delegated connection now handles
synthetic website mail and cloud staging alerts through Microsoft Graph. Supabase
still schedules recovery and checks; Vercel renews access and sends. Real guest
and staff routing remains inactive, and Salesforce remains read-only.

- [ ] **Optional Resend fallback:** only if this provider is selected later, complete sending-domain setup in
  [DEPLOYMENT.md](DEPLOYMENT.md#resend-sending-domain-staging-setup). On October 19
  Akshay chose this alternative while Microsoft administrator/MFA access is
  unavailable. `notify.ahujaresidency.com` is pending in Resend; GoDaddy sign-in,
  three additive DNS records, verification and a domain-restricted sending key
  remain outstanding. Synthetic Preview mail is prepared in source but inactive;
  all test mail is pinned to Akshay's Gmail. Receiving stays with Microsoft 365.
  This deferred alternative is not required for the working Microsoft connection.
- [ ] **Production app-only alternative:** complete the approved Microsoft sender with administrator support,
  restricted to the approved mailbox. Prefer Graph send-only application access
  scoped with [Exchange Application RBAC](https://learn.microsoft.com/en-us/exchange/permissions-exo/application-rbac);
  verify effective permissions, including any additive Entra grants. No general
  mailbox reading, tenant-wide sending or WordPress credential reuse is required.
  On October 19, the browser account manager confirmed Outlook access as
  `reservations@ahujaresidency.com`. Microsoft 365 admin center explicitly denies
  this account administrator access; Entra setup additionally requires an
  Authenticator code Akshay cannot access. Mailbox sign-in therefore does not
  complete application authorization. The exact administrator handover and
  verification sequence are in
  [DEPLOYMENT.md](DEPLOYMENT.md#microsoft-365-sender-authorization-handover).
  On October 20 a helper completed Authenticator verification; Entra home opens
  for Reservations and shows **No roles assigned**. Akshay then approved and
  created **Ahuja Website Mail - Staging**, with keyless trust for only this
  Vercel project's Preview. Its default profile permission was removed. The
  keyless authentication client is prepared but inactive. Refreshed Exchange
  still shows Reservations personal-account access, so an Exchange administrator
  session is needed for the single-mailbox sending grant. Reuse the recorded
  app IDs in the deployment handover. App-only token exchange and its effective
  outside-scope checks remain outstanding if that route is selected.
  **Delegated alternative approved and connected on October 20:** Microsoft
  accepted Reservations' user consent, issued renewable send-only authorization,
  and delivered a synthetic test to Gmail and the Reservations Inbox. Authorization
  is saved in private Supabase Vault. Hosted website → TEST Sheet + Gmail,
  automatic cloud token renewal and Supabase → Microsoft → both inboxes passed.
  The Ready Preview is now the TEST recovery target, and job 6 uses Microsoft.
  Administrator access is
  required only for the separate app-only route. Current activation details are in
  [the delegated connection runbook](DEPLOYMENT.md#reservations-delegated-staging-connection).
- [x] Replace **akshaypatel.y@gmail.com with reservations@ahujaresidency.com**
  for cloud failure/recovery alerts after verified company sending and inbox delivery.
  Supabase job 6 now calls the Microsoft sender; the local monitor stays paused.
- [ ] Record Sohan's backup, agree a rollback window, then retire
  the inactive temporary Resend credential. Preserve notification receipts and
  never replay accepted or uncertain messages.
- [x] **Approve and configure new-site lead recipients.** On October 18 Akshay
  approved the observed WordPress staff To/CC routing with one explicit change:
  **remove sem@digitactix.com everywhere; retain seo@digitactix.com and all other
  staff copies**. Hotel/Contact go to Reservations; Apartments/Managed Housing to
  Sandeep and Namrata; Partnerships to Medha; Restaurant/Banquets to Jai. Namrata's
  copies, Reservations' Apartment copy and Rudra's Banquet copies are retained.
  The delivery-plan builder now selects the eight form routes from
  `src/enquiries/notification-routing.ts`; callers cannot supply alternate staff
  To/CC lists. Existing WordPress research remains historical evidence, not the
  current routing policy. Both Managed Housing variants share the approved route.
- [x] Verify isolated synthetic Microsoft staff-mail review in protected Preview,
  retaining Sheets/idempotency safeguards. The matching TEST row and Gmail inbox
  message were observed; a repeated submission produced no duplicate.
  After Akshay's October 25 email approval, a new protected Preview re-enabled
  this fixed-Gmail mode. One new browser reference matched a TEST row and actual
  Gmail Inbox message, with recovery still healthy; see the
  [current staging email evidence](research/enquiry-staging-mail-2026-10-25.md).
- [ ] Enable real staff recipients only in a reviewed release. Production's
  `microsoft-production` transport and restricted Reservations broker are prepared;
  acceptance/dispatch remain off. The approved synthetic Production test reached
  Gmail, addressed only to Gmail and Reservations. Preview still sends synthetic
  leads only to Gmail, with intended To/CC in the body. See the
  [Production preparation contract](DEPLOYMENT.md#production-enquiry-mail-and-record-expiry).
  On October 27 the approved controlled Contact test verified a matching
  Production row and Reservations Inbox message with the actual approved CCs.
  Latest code is deployed on the main Vercel alias with submissions off; the
  protected candidate is the existing Production recovery target. No Salesforce
  or guest acknowledgement task was created. See
  [controlled-test evidence](research/enquiry-controlled-production-2026-10-27.md).
- [x] Prepare guest acknowledgement wording and offline envelope checks. English
  and Japanese copy now includes the saved reference, receipt-only disclaimer
  and invitation to reply, without promising a response time. The inactive plan
  uses one guest To, no CC and the operational team's Reply-To. All eight kinds
  plus expanded Housing have offline copy/recipient coverage; see the
  [October 25 wording and form checks](research/enquiry-form-qa-2026-10-25/README.md).
- [ ] Approve the guest-only envelope's deliberate replacement of legacy CCs and
  personal Reply-To headers, then separately verify real provider/inbox delivery.
  Runtime guest sending remains disabled. Existing WordPress wording/headers are
  preserved as [historical evidence](research/wordpress-enquiry-routing-2026-09-26.md#guest-acknowledgement-recheck--october-20-2026).
  Salesforce notification overlap remains a separate activation gate.

#### Row schemas and staff workflow

Use one row per accepted website submission in exactly one enquiry tab.
A retry of that submission must retain its reference. All form/version mappings,
ordered headers and staff-column boundaries belong to one typed schema definition
in src/enquiries/tracker-schema.ts, now used for provisioning. The future validation,
row serialization and header preflight reuse that contract. The runtime delivery
plan now uses the provisioned tracker mappings and new row builder.

Every enquiry tab starts with these **22 machine-owned columns**, in this order:

1. Lead reference; Received at UTC; Form kind; Form version.
2. Property ID; Property name; Venue ID; Venue name.
3. Source page URL; Language; Full name; Email; Phone.
4. UTM source; UTM medium; UTM campaign; UTM term; UTM content; GCLID; FBCLID.
5. Privacy notice version; Notice acknowledged at UTC.

These are 4 + 4 + 5 + 7 + 2 columns. Optional context is genuinely blank rather
than guessed. Source URLs exclude query strings/fragments; campaign values use
the existing allowlist and bounds, with consent requirements applied before
persistence. Do not introduce attribution cookies/local storage by default.
Do not collect IP addresses, browser fingerprints, payment data or attachments
in the tracker. Phone and reference values remain text; dates use ISO values,
with display labels explicitly distinguishing UTC from India time. Machine date
and timestamp columns use canonical ISO text, matching the app's RAW append
interface; editable staff contact dates use native DATE_TIME columns.

Append the form-specific columns below, then the same eight staff-owned columns.

| Kind | Additional ordered columns | Machine / total column count |
| --- | --- | ---: |
| hotel | Check-in; Check-out; Adults; Children; Message | 27 / 35 |
| apartment | Move-in; Duration; Message | 25 / 33 |
| contact | Service; Query | 24 / 32 |
| managed-housing | Service (legacy variant only); Company; City; Preferred area; Start date; Duration; Residents; Rooms or apartments; Note | 31 / 39 |
| partner | Service; Message | 24 / 32 |
| restaurant | Booking date; Query | 24 / 32 |
| banquet | Location; Attendees; Event date; Event type; Details | 27 / 35 |
| banquets-landing | Location; Event date; Event type; Details | 26 / 34 |

The eight staff columns are **Assigned to; Follow-up status; Last contact at;
Next follow-up at; Attempt count; Notes; Booking value INR; Booking reference**.
Proposed status options: New, Contacted, Qualified, Booked, Closed, Spam/Duplicate.
A staff-entered Booked value is an operational follow-up label, not proof of a
provider-confirmed reservation. Blank booking value is distinct from zero.
Launch does not include two-way synchronization of staff Sheet edits with Salesforce.
Salesforce remains the intended long-term lead system; document the transitional
follow-up process and an explicit later tracker-retirement review.

Build readable native tables, frozen headers, filters/filter views, useful column
widths, plain-language instructions, dropdown validation and protected source
columns. No prefilled blank lead rows or whole-column formulas inside ingestion
tables; summaries live on Overview. Staff use filter views and do not move/delete
source columns. Test appends beyond the initial table size and after staff edits.
Keep structural provisioning/migration separate from routine append permission.
Native verification found that appendCells beyond a table's last row does not
extend its range. The app must explicitly maintain table coverage. Record an
accepted append before any table-maintenance retry; a failed resize must never
cause the lead row to be appended again. The actual values.append transport and
explicit native table coverage passed the app-identity TEST check.

Frontend/validation integration status:

- Implemented and browser-verified: apartment moveIn maps to canonical checkIn;
  Contact queryType maps to service, with published property context resolved on
  the server rather than accepting guest-supplied names or destinations.
- Both Managed Housing variants are implemented and browser-verified. The current form has required
  name/email/phone/service and a message; the redesigned eleven-field form uses
  company, name, work email, optional phone, city, optional area, start date,
  duration, residents, rooms/apartments and optional note. Its full-name, email-id,
  start and units identifiers are explicitly mapped, preserving its own city and
  duration options rather than apartment month codes or a legacy service choice.
- The redesigned optional phone is preserved. Current service-message UI now
  matches optional-message server validation; required labels, text bounds and
  numeric limits are applied to the wired fields. Confirm operational limits
  and notice/retention before live activation.
- Validate property/venue choices against current published CMS records and use
  stable IDs. Derive trusted names, canonical pages, locale and notification routes
  on the server; never accept a guest-supplied destination, mailbox, spreadsheet
  ID or arbitrary source URL.

#### Application connection and delivery behavior

The guest submits to the rebuilt application, not to Google or WordPress.
The current authorized path is:

Guest form → POST /api/enquiries → validation and durable acceptance →
immediate delivery attempt → exactly one selected Sheet.

After committing the enquiry, the route uses framework-managed Next.js `after`
to send that saved reference without making the guest wait for Google or cron.
The scheduled worker handles recovery/maintenance and expiry. Both paths reuse
the same immutable plan, SQL lock and task claims; completed/unknown writes never
become fresh appends. Immediate delivery cannot refresh the scheduler heartbeat.

Salesforce and real staff/guest mail remain disconnected. Protected Preview also
sends synthetic Microsoft staff-mail review to Gmail. The earlier live combined
flow remains future work.

Use a Next.js route handler at
src/app/(frontend)/api/enquiries/route.ts, outside the locale segment. Keep the
Payload catch-all API separate. Add the authenticated scheduled worker at
src/app/(frontend)/api/internal/enquiries/process/route.ts. These paths are
implemented and verified for local, hosted TEST and protected staged Production
Sheets-only operation. Public activation remains gated by the data-handling and
release decisions in DEPLOYMENT.md; extra backup/outage services are deferred.
The existing CMS Preview credential has role/database creation
and RLS bypass powers, so its database is rejected as the live enquiry store.

| Existing module / UI | Planned change |
| --- | --- |
| src/enquiries/tracker-schema.ts | Implemented version 1 header/status contract shared by row serialization and schema preflight |
| src/enquiries/enquiry.ts | Versioned form validation, expanded housing shape, context and notice validation |
| src/enquiries/tracker-destinations.ts and tracker-rows.ts | Implemented file/tab/table allowlist and row mapping, including the expanded Housing variant |
| src/enquiries/delivery-plan.ts and runtime.ts | Immutable plans and environment routing; Sheets active, Preview-only synthetic Microsoft mail, CRM and guest mail null |
| src/enquiries/microsoft-mail.ts/.sql and microsoft-alerts.ts/.sql | TEST-only Vault connection/renewal and durable alert claims; verified cloud renewal and Microsoft inbox delivery; ordinary incidents go to Reservations |
| src/enquiries/google-identity.ts and google-tracker.ts | Federation, preflight, reference lookup and table maintenance implemented; Cloud grants, hosted Preview and staged Production checks passed; recovery preflights all eight layouts before refreshing health |
| src/enquiries/provider-clients.ts | Existing bounded RAW/CRM/mail transports; preserve accepted-write and unknown-outcome safeguards |
| src/enquiries/journal.ts and journal.sql | Durable acceptance, immutable plans, claims, receipts, maintenance, heartbeat and completed-payload expiry implemented; real local database regressions passed |
| src/enquiries/database-access.ts, database-provisioning.ts and scripts/prepare-hosted-enquiries.ts | Verified TLS, separate limited identities and immutable environment binding implemented; real local role-grant tests passed; hosted TEST/production logical databases and all four limited identities provisioned and verified |
| src/enquiries/worker.ts and internal status route | Immediate reference-only dispatch and bounded recovery share claims, Sheet allowlists and strict synthetic Preview mail envelopes; environment identity and authenticated count-only health implemented; Supabase minute recovery and cloud staging alerts verified; production incident coverage/owner remains open |
| src/enquiries/delivery.ts | Isolates unavailable identities so other accepted destinations progress without resending completed work |
| PropertyEnquiryForm in PropertyActionCard/PropertyPageNew | Hotel/apartment hooks and published property context implemented; browser-to-TEST verified |
| contact-us/ContactEnquiryForm | General enquiry hook and normalized service selection implemented; browser-to-TEST verified |
| (other-services)/_components/ServiceEnquiryForm | Partner and current Managed Housing hooks implemented with explicit kinds; browser-to-TEST verified |
| managed-housing/_components/ManagedHousingEnquiryForm | Eleven-field variant implemented with optional phone/area/note; Japanese browser-to-TEST verified |
| DiningContact / restaurant and event pages | Preserve current telephone/Contact behavior until the retained dedicated form scope is settled; do not call a missing form implemented |
| Thank-you page and localized messages | Use only a server-confirmed receipt; never infer success/guest details from arbitrary query values |

Generate a random submission/idempotency key and reuse it for repeat clicks/retries
of the same attempt. A transaction must validate the key/payload fingerprint and
persist the accepted request, its reference and entire immutable destination plan
before returning a receipt. A reused key with changed data is rejected; a genuinely
new enquiry is allowed. Do not deduplicate unrelated guests by email alone.

Use isolated PostgreSQL enquiry storage with the access boundaries specified in
[DEPLOYMENT.md](DEPLOYMENT.md#enquiry-delivery-boundary).
No public Payload Enquiries collection, guest-data REST listing or in-memory
production fallback. The record retains per-destination status/receipt, atomic
claims, retry time and safe error class. No raw request bodies or tokens in logs.

Return received status only after durable acceptance; explain it is an enquiry,
not a confirmed booking or a promise that every provider has completed. If durable
acceptance fails, show an accessible error with the existing contact alternatives
and do not display a success receipt. Keep guest identity and provider details out
of response URLs. Protect receipt lookup with an unguessable, expiring capability
or session, rather than a public sequential identifier.

Normal delivery starts on Submit. Run a bounded, overlap-safe recovery worker on
a verified one-minute schedule, with
per-destination claims and backoff. Do not depend on an unawaited function after
the response. [Vercel's scheduling frequency depends on plan](https://vercel.com/docs/cron-jobs/usage-and-pricing);
verify the actual plan before choosing the schedule or promising recovery timing.
If the current hosting cannot support it, resolve an approved durable scheduler
before activation rather than silently falling back to daily processing.

Accepted destinations are never automatically resent. Retry only confirmed safe
rejections (for example quota rejection) after backoff. Timeouts, interrupted
in-flight claims and malformed success responses are unknown: block automatic
repeat, alert, reconcile by lead reference/provider receipt, and then record an
audited resolution. A lease expiry alone must not cause a second append or lead.
Reconcile Sheet rows by reference, not a row number that staff sorting can change.
For the future CRM slice, Salesforce POST creation also needs reconciliation. The inspected redirect
runs on updates as well as creates, so a unique external ID alone does not make
upsert/replay safe: it can create another custom lead and trigger email. Use an
administrator-approved reference and read-only reconciliation contract, retaining
the non-idempotent-write safeguards until downstream idempotency is established.
Never replay the complete plan for one failed task.

The approved `salesforce/ahuja-website-staging` connector is authorized as
`sohan.sharma@ahujaresidency.com` in the live Salesforce org and linked only to
the website's Preview environment. Dashboard app-token issuance passed, with
refresh access available; the generated app enforces a 365-day refresh-token
limit and IP restrictions. Production/Development links and triggers are off.
Ordinary runtime CRM routing remains null. The actual hosted
Preview SDK exchange, asserted Salesforce identity and both objects' selected
metadata passed; Development project OIDC access was denied. The earlier local
CLI-session denial does not apply to the verified Preview runtime. Fixed mappings
and duplicate/reconciliation safeguards are implemented and tested; the controlled
test of every form's business propagation and native mail receipt remains open.
The October 27 approved website Contact test verified the form/API/journal/worker
path and its native custom copy using a bounded one-enquiry Preview, after the
earlier direct UI test. Neither changed existing Salesforce configuration or
enabled ordinary/Production dispatch. A staging website or
connector name does not isolate live Salesforce data and automation. Do not submit
live test leads without separate approval. Identifiers and approval/verification evidence are recorded in
[the connection evidence](research/salesforce-connection-preflight-2026-10-22.md#october-24-hosted-read-only-verification).

For the future mail slice, treat staff and guest mail as distinct destinations. Verify actual inbox receipt,
not merely Microsoft Graph acceptance. Use the approved recipient policy in
`src/enquiries/notification-routing.ts`: SEM is excluded, SEO and the other
WordPress staff recipients/copies are retained. Akshay's October 18 correction
supersedes the historical WordPress and meeting agency-copy direction.
Verify former staff, aliases, reply destinations and property-specific routing.
The proposed guest acknowledgement goes to the guest only, with the appropriate
team Reply-To; approve that deliberate simplification of legacy guest CCs.
Use the same reference in Sheet rows, Salesforce data and email subjects.

#### Delivery slices, verification and launch gates

1. **Freeze the new-site business contract.** Use the authenticated read-only
   WordPress inspection as evidence for the eight form definitions, staff/guest
   mail and 17 enabled AFI rules. Decide which dining/campaign journeys the new
   site retains; the two extra legacy definitions do not automatically add scope.
   Keep a single Contact row with attribution for the new site. Any legacy
   consumer or historical-storage audit belongs to a separately authorized
   retirement effort and does not block the replacement tracker plan.
   Staff To/CC routing is approved with SEM excluded. Salesforce's field mappings,
   record-type choices and complete Housing summary are prepared; confirm the
   preserved legacy routing/date meanings, effective owner/native notifications,
   guest wording and intended lead follow-up process before a controlled test.
   The [October 25 notification review](research/salesforce-test-notification-review-2026-10-25.md)
   identifies potential delayed staff escalations and unresolved dynamic users;
   a fully staging-only write test needs verified Salesforce sandbox/email
   isolation. Akshay separately approved and completed one direct live Contact
   test on October 27; further tests and ongoing delivery remain gated. Before a
   website CRM write, align its prepared context validation with the approved live
   form behavior that omits a privacy checkbox; do not fabricate acknowledgement.
   Do not ask for legacy sheet permissions merely to begin a clean tracker.
2. **Finish identity access and retention.** Akshay's Google ownership is settled.
   Google Cloud identities, trust and file/source grants are configured and TEST
   access/isolation is verified. Akshay confirmed staff tracker access on October
   26. He also approved 12-month retention for the main enquiry record, with no
   retention-period copy added to the frontend. On October 27 he asked to preserve
   the existing flow without added behaviour. The new automatic expiry job is
   inactive, its route/implementation and private deployment are removed, and the
   delivery monitor no longer depends on it. Retention remains an internal policy;
   do not reactivate automation from the earlier approval. See the
   [scope correction](DEPLOYMENT.md#production-enquiry-mail-and-record-expiry);
   temporary outbox payloads, processing evidence, mail, backups and Salesforce
   retain separate schedule decisions. Confirm the external agency contract and
   offboarding owners, and retain the October 27 legacy form-parity decision below. Salesforce's approved Preview
   OAuth connection and read-only metadata verification are complete; record
   submissions remain disabled and require separate test/release approval.
   Historical WordPress records remain outside the new-site implementation scope.
   Successful payloads must be purged on the agreed schedule; unresolved records
   must be escalated before their deadline, never silently discarded.
3. **TEST connection and QA sharing complete.** Its nine tabs, native tables,
   dropdowns, source protections and retained synthetic rows are recorded in the
   manifest. Diya's QA sharing and the app's connection/append are verified. Resume by the
   verified IDs rather than creating another file on every run. After a timeout,
   inspect the owner,
   parent and marker to recover the creation result before retrying. Never use
   a matching title alone as authority to overwrite an existing workbook.
   The separate identities and TEST denial of live files are verified. Rehearse
   journal schema changes against isolated PostgreSQL before shared writes.
4. **Complete public release preparation.** Hosted TEST and staged Production
   Sheets delivery are verified in the existing Supabase installation. The new
   Free resource contains isolated logical journals with scoped identities, TLS
   and environment bindings. Minute recovery runs from its private Vault; no paid
   scheduler or storage upgrade was needed. Keep Production project flags off and
   preserve the existing public alias until the reviewed release is authorized.
   Cloud staging checks, Microsoft alert delivery to Reservations and a
   consistent restore rehearsal are complete; the local monitor is paused.
   Akshay explicitly deferred additional backup/outage services on October 26;
   retain the existing Supabase recovery and alerts without adding services or
   changing billing. Retain the legacy form-parity decision below and review separate journal
   retention before collecting guest details. The approved main-record retention is 12 months;
   automatic tracker expiry is outside the current implementation scope.
   The prepared seven-day Production journal
   setting is for synthetic staging, not approval of live temporary-storage retention. No new account login
   is needed for the current Sheets hookup. Salesforce sending and real staff/guest
   mail remain inactive; synthetic Preview mail is verified.
5. **Staff tracker access confirmed.** Akshay confirmed staff access on October
   26, 2026. All planned staff invitations
   are saved to the approved business addresses using Google's non-Google invite
   method, following Akshay's explicit forwarding-risk approval. Do not wait for
   different Google addresses or recreate invitations. Sohan monitors Reservations
   and failure alerts; his protected-source custodian grant
   remains separate. File IDs, roles and source protections are recorded under
   the deployment contract and [sharing plan](#ownership-and-sharing-plan).
   No additional email/chat outreach is assumed.
6. **Run the complete acceptance matrix.** For every retained form/version,
   verify exact field values, one correct tab/row, property/venue/source/locale,
   approved attribution and acknowledgement/receipt wording. The current matrix
   must prove that no Salesforce, guest-mail or real staff-recipient request is
   made. Synthetic Preview Microsoft review is allowed only to the fixed Gmail
   recipient; live CRM/recipient tests belong to their later authorized release. Check both
   supported designs, EN/JA, mobile and keyboard
   operation; disabled/unimplemented form placements remain explicitly out of scope.
   Cover invalid/missing fields, new Housing optional phone, non-ASCII/Japanese
   text, formula-looking input, repeat clicks, concurrent requests, changed keys,
   unauthorized IDs, spam/rate/body-size limits and forged origins.
   The [October 25 no-send review](research/enquiry-form-qa-2026-10-25/README.md)
   completes 41 dimension-verified layouts, 12 local-intercepted receipt flows,
   browser failure/retry/keyboard states and adapter-to-row-plan regressions for
   the six existing placements. These checks do not claim live provider writes,
   hosted journal acceptance or guest inbox receipt. The new QA Preview has all
   submission/dispatch/mail modes off; existing recovery targets remain intact.
   Akshay subsequently authorized [protected TEST-only submissions](research/enquiry-staging-submissions-2026-10-25.md):
   a separate Preview now accepts synthetic details into the TEST journal/Sheet,
   with enquiry mail and Salesforce off. One hosted Contact receipt matched
   exactly one TEST row; a non-TEST name was rejected before storage. The previous
   no-send QA deployment, existing recovery URLs and public alias are unchanged.
   This Sheets-only activation does not approve real guest collection, inbox
   delivery or CRM writes. The later, separately approved
   [staging email verification](research/enquiry-staging-mail-2026-10-25.md)
   delivered one synthetic enquiry notification to Akshay's Gmail only.
7. **Prove failure and recovery.** Simulate expired tokens, removed Sheet access,
   renamed/reordered/missing tabs or headers, quotas, provider timeouts, ambiguous
   writes, database failures before/after dispatch, overlapping workers and
   deployment interruption. Show that successful destinations stay singular,
   unknown writes remain blocked, retryable failures recover and staff edits
   survive. Preflight headers/configuration before enabling any form; schema
   drift blocks the affected Sheet task and alerts without dropping the enquiry.
8. **Review and enable a controlled production pilot.** Run the required lint,
   type and build checks plus synthetic browser/provider verification. Obtain
   operations acceptance of routing, data handling and monitoring and the release
   authorization in DEPLOYMENT.md. Enable one form family first and reconcile it
   before expanding. Keep other paths visibly unavailable until they pass.
9. **Cut over and hand over.** Separate new-site acceptance from the old WordPress
   flow. At custom-domain launch, verify traffic reaches exactly one application,
   both languages/aliases/campaign redirects resolve locally and no double-post
   handler remains. Do not disable old rules while public legacy pages or
   unrelated consumers need them. Deliver actual links/ACLs, field/routing
   manifest, test evidence, monitoring/reconciliation guide and ownership list.
   Train staff on filter views, follow-up fields, escalation and offboarding.
10. **Monitor and retire deliberately.** Sohan owns technical alerts, Namrata
    operational escalation and the named functional owner each lead queue.
    Proposed thresholds for the pilot: alert on every unknown outcome or
    permission/schema failure, and on accepted enquiries still pending after five
    minutes; escalate unresolved incidents after fifteen minutes. Final coverage
    and response commitments must be agreed before activation. Report only
    references/counts/error classes in alerts, with authenticated access to detail.
    Reconcile accepted references against destination receipts during the pilot,
    then set the ongoing schedule. Once Salesforce use is verified, review ending
    the parallel tracker; do not introduce silent bidirectional synchronization.

**Remaining release decisions:**
retained new-site dining/campaign form scope;
separate journal retention and
separate provider-history/export handling;
operations/public release acceptance above. Sohan's source-custodian grant,
backup contact, independent outage coverage and scheduled backup/inactivity
handling remain follow-ups; Akshay deferred additional backup/outage engineering
on October 26, so they do not block this preparation slice. Cloud health checks and a
consistent restore rehearsal are complete; cloud email delivery is verified and
the local monitor is paused. Hosted storage, limited
credentials, minute recovery and protected TEST/staged Production verification
are complete. Microsoft delegated staging authorization and cloud alerts are also
verified. Salesforce and live staff/guest mail contracts remain separate
integration/release work. The plan resolves how to build and run the replacement; these
are concrete access/business gates, not reasons to require all legacy sheets.

October 28 activation: Akshay explicitly approved real main-site enquiries,
including Salesforce and the existing staff notifications. The implemented five
form kinds use the Production trackers, create-only CRM routing and Microsoft
staff envelopes. Preview-only CRM trust was extended only to this project's
Production environment; Development/triggers remain off, and existing Salesforce
automation was unchanged. The temporary TEST UI and idle banner are removed;
no notice acknowledgement is fabricated. Guest mail and dedicated dining/campaign
forms remain outside this activation. Current deployment/verification and rollback
are owned by [DEPLOYMENT](DEPLOYMENT.md#current-activation--october-28-2026).

October 27 form-parity correction: Akshay asked not to add a privacy notice absent
from the old flow. The legacy CF7 definitions and current public Contact form
have no acknowledgement checkbox. The added live checkbox is removed, and live
Sheet notice fields stay blank. On October 28, Akshay requested retiring the
temporary TEST banner and checkbox after the controlled website-to-Salesforce
test. Those are removed from the shared website form UI; it stays disabled for
synthetic-only responses and requires explicit non-synthetic acceptance before
enabling. Normal receipts and phone/email availability guidance remain.
This resolves the added form-notice gate for this slice. The unrelated historical
`/privacy-policy/` URL/content migration remains separately tracked, without
inventing a new front-end requirement here. The separate public-submission
enabling instruction was subsequently given on October 28, as recorded above.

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

### October feedback release

The [Overall review](research/feedback-2026-10-13/overall.md) records the additive
Coming Soon schema and brand/contact changes. Its migration was backed up,
rehearsed on a fresh isolated shared restore and applied before the October 14
application merge; [DEPLOYMENT.md](DEPLOYMENT.md) owns the release evidence. Property
and Venue corrections were published on October 17; the source Sheet's
Implementation status column marks verified completion with **Done**.
The remaining approved-media, genuine-review, outlet-phone, capacity, profile,
offer and booking-engine inputs stay open in that tracker. Retire the review
flag and superseded variants only after the redesigned site is approved.

The [post-merge audit](research/feedback-2026-10-13/verification.md#post-merge-audit--october-14)
confirmed all 15 original PRs are present. The
[October 17 publication audit](research/feedback-2026-10-13/verification.md#publication-audit--october-17)
verified 104 public pages, 184 content assertions, 18 mobile pages, keyboard controls
and the sitemap after publication. The Café directory now has all seven locations,
hotel ordering and reviewed Property facts are live, and Coming Soon has three
localized announcements. Keep the remaining input blockers in the Sheet. The
Coming Soon navigation still needs an empty-array guard before editors remove all
announcements, so it cannot point to a missing section.
