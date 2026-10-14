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
  supported copy and intentional differences. The form remains disabled with
  phone/email alternatives. Confirm property-specific service scope, meal/cook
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
  Its Codex implementation status column owns each row's review and dependency
  state. Akshay approved restoring the requested Property FAQs on October 13;
  both compositions again use the existing CMS-selected FAQ relationships.
  Property corrections are checked-in editorial plans under
  `scripts/data/property-feedback/`, rehearsed only against the disposable Docker
  fixture by `scripts/apply-property-feedback.ts`. After review and merge, apply
  their changes through authenticated Production CMS and verify the affected guest
  pages; a PR deployment alone does not publish these CMS edits. Keep source
  screenshots, private fixture snapshots and inaccessible replacement media out of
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
  owners and agency CCs, confirm whether both Contact Us worksheet destinations
  remain needed, resolve the observed banquet mail-tag mismatch and decide
  whether the legacy Book a table form is used, and approve which downstream
  consumers/storage must be retained or replaced. Finish remaining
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

Working proposal, pending operations confirmation: the new site receives enquiries
directly and replaces the WordPress form integrations. Preserve the required business
destinations; do not proxy submissions through WordPress. Existing configuration is
documented in the [September 26 inspection](research/wordpress-enquiry-routing-2026-09-26.md).
No live form activation or test submission has been approved by this checklist.

The [September 30 Managed Housing recheck](research/wordpress-enquiry-routing-2026-09-26.md#managed-housing-live-recheck--september-30-2026)
confirms WordPress entry storage and enabled Sheets/Salesforce/email configuration.
It records storage/tracking settings and current entry counts, not end-to-end
delivery. The eleven-field redesign still needs mappings beyond the original
five-field form; its controls remain disabled until the steps below pass.

Local preparation on 2026-09-27 added validation for the eight observed enquiry
shapes, [header-verified worksheet row plans](research/enquiry-integration-2026-09-27.md)
and low-level Google Sheets, Salesforce and Microsoft Graph request clients.
These are not connected to a public submission route; no provider credentials,
guest data or live write was used. Partner/current Managed Housing now disclose
unavailable delivery before accepting input, matching the other disabled forms.

September 30 preparation adds explicit delivery plans for all eight forms and a
processor tested with mock providers/journals. It requires a previously persisted
immutable plan and atomic per-destination claims: accepted writes are skipped,
known quota rejections can be retried after backoff, and uncertain/time-out writes
remain blocked for reconciliation. Provider calls have timeouts, refuse redirects
and verify receipts; Microsoft acceptance is not inbox delivery. Current-URL
campaign values are allowlisted and bounded for booking/enquiry use. No public
submission route, persistent guest store, scheduler, token acquisition or analytics
storage was activated; existing form/booking states were preserved in this pass.
Verification: 198 tests, locale/route audits, lint/type checks and the production
build passed using the existing local PostgreSQL container. Footer checks covered
both designs and English/Japanese at mobile/desktop sizes, keyboard focus and the
Contact alias with query preservation; no live enquiry was sent.

**Quick confirmation with Ahuja operations and the current agency**

| Confirm | Specific answer needed | Suggested person |
| --- | --- | --- |
| Which workflows stay? | For hotels, apartments, Contact Us, managed housing, partnerships, restaurants and the two banquet forms: keep email, guest acknowledgement, Salesforce and Sheets, or explicitly replace/retire any? Identify the system staff actually use to follow up. | Reservations/operations owner |
| Who receives and handles enquiries? | Approve or correct the recorded To/CC/Reply-To list, including agency copies. Confirm any property-specific routing, lead assignment and who monitors failures. | Operations owner + agency |
| Where do Salesforce leads go? | Confirm the Ahuja Salesforce organisation, current administrator, required fields/record types and assignment rules. Verify current Lead Email and Phone mappings against the September 26 findings; Managed Housing values were masked in the September 30 recheck. Identify who can authorize the new site's integration and provide a sandbox or approved test route. | Salesforce administrator |
| Which spreadsheets stay? | Confirm the inspected [tracker and nine worksheet destinations](research/wordpress-enquiry-routing-2026-09-26.md#follow-up-inspection-of-all-eight-main-forms), their owner and whether both Contact Us worksheet writes are intentional. Identify who can grant the new integration write access. | Tracker owner + agency |
| Which mailbox sends? | Confirm whether the new site should continue sending through the Microsoft 365 reservations mailbox and who can authorize it. Approve guest acknowledgement text and reply destination. | Microsoft 365 administrator + operations |
| What is retained and how is success handled? | Decide whether separate website entry storage is required beyond Salesforce/Sheets, what happens to old WordPress entries, retention/deletion periods across retained destinations, guest privacy wording, and what guests/staff see if one destination fails. Explicitly decide whether tracking cookies, IP addresses and browser details are needed instead of copying WordPress defaults. No guest enquiry storage in Payload by default. | Operations/privacy owner |

Ask for named owners, corrections and access arrangements; passwords, API keys and
guest records must not be pasted into this document or the confirmation message.

**Remaining work after those answers**

1. [ ] Confirm the inspected per-form mappings and finish any missing field,
   subject/template, property identifier, UTM and success-action details. Resolve
   the unverified Salesforce Email/Phone mappings, banquet mail-tag mismatch, intent
   behind the second Contact Us worksheet write, and usage of legacy Book a
   table and Contact Us copy forms. Verify the anomalous first-column headers,
   row placement and date formats in the tracker. Fix Book a table's two configuration errors
   if it remains in use. Preserve intended behavior, not accidental mistakes.
   For Managed Housing, map all eleven design fields into validation, each retained
   delivery destination and any approved entry store: company, name, work email,
   phone, city, area, start date, duration, residents, rooms/apartments and note.
   Define required/optional fields,
   Salesforce Company/custom-field mapping, Sheet columns and email templates;
   the existing five-field validator and row plan do not cover the expanded form.
2. [ ] Set up authorized server-side Salesforce, Sheets and email connections under
   approved ownership. Verify permissions and test destinations; keep credentials
   in the deployment's secret store. WordPress browser access alone is insufficient.
3. [ ] Connect the prepared validation, delivery-plan builder and processor
   to an approved submission route with spam protection and privacy copy. Connect
   staff email, guest acknowledgement and approved downstream destinations.
   Implement the durable journal/immutable-plan contract in `src/enquiries/delivery.ts`,
   plus acceptance, request rate limits/spam checks, scheduled backoff, reconciliation
   and alerts. The mock journal is test-only, not a production storage adapter.
   Any temporary guest-data storage needs an explicit retention/deletion outcome.
4. [ ] Run approved synthetic tests for each retained form: correct recipients,
   acknowledgement, Salesforce fields/assignment, Sheets tab/columns, property and
   campaign context. Test invalid submissions, repeat clicks and partial outages;
   a failed destination must not silently lose an enquiry or duplicate successful
   writes. Verify English/Japanese and mobile success/error states.
5. [ ] Review results with operations, authorize release, enable the forms and
   replace the disconnected Thank-you notice with verified receipt behavior.
   Assign monitoring and rollback ownership; retire old integrations only after
   confirming no live WordPress pages still depend on them. Treat historical entry
   migration/deletion as a separate approved action.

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
and Venue corrections are rehearsed local editorial plans; the source Sheet's
Codex status column distinguishes prepared CMS changes from published content.
The remaining approved-media, genuine-review, outlet-phone, capacity, profile,
offer and booking-engine inputs stay open in that tracker. Retire the review
flag and superseded variants only after the redesigned site is approved.
