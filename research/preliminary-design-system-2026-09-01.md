# Preliminary design-system evidence — 2026-09-01

## Purpose

Record the recurring visual patterns in the unfinished HTML designs supplied outside
the repository and define the boundary of the first component migration. The HTML is
the target direction for opt-in redesign compositions and supported editorial copy;
it is not executable production code or an authority for placeholder facts,
responsive behavior, routes, prices, or booking capabilities. Verified local routes,
CMS records, and implemented interactions remain authoritative.

## Design inventory reviewed

The pass covered the standalone header and footer, the large redesign board, and the
Home, All Stays, Property, Long Stays, Gurugram destination, Restaurants, Events,
News, Story, Team, and Help page compositions. Every full page was rendered at
1440 by 900 pixels and the page compositions were also checked at 390 by 844 pixels.
The large redesign board and media library are reference inventories, not additional
public routes; the standalone Header and Footer directions belong to the shared shell.

The desktop files consistently express one visual language, but they remain
exploratory. Some desktop compositions clip content at the right edge. The mobile
files are not an implementation baseline: the Home composition expands to 558 pixels
inside a 390-pixel viewport, and several other pages collapse or clip fixed-width
content even when their document width reports 390 pixels. The durable system below
comes from repeated visual choices, not from copying those layouts or breakpoints.

## Recurring system

| Role | Repeated treatment |
| --- | --- |
| Canvas | Warm off-white `#F5F4F1` |
| Primary ink | Deep navy `#12253C` |
| Action and link | Blue `#123A66` |
| Action hover and accent | Rust `#9C5B3F` |
| Primary copy | Slate `#3C4753` to `#5E6670` |
| Muted copy | `#737B85` |
| Alternate panel | Soft neutral `#E9E8E4` |
| Rule | `#DCDBD5` |
| Display type | Newsreader, commonly weight 300 for major headings and 400 for card headings |
| Interface and body type | Archivo, commonly 14.5–17.5 pixels with 1.6–1.8 line height |
| Labels | Archivo 10.5–11.5 pixels, weight 600, uppercase, 0.14–0.16 em tracking |
| Actions | Archivo 12–13.5 pixels, weight 600, uppercase, 0.06–0.09 em tracking; rectangular solid or one-pixel outline treatment |
| Major heading | Usually `clamp(30px, 3.6vw, 46px)`, 1.1 line height, light negative tracking |
| Page gutter | `clamp(20px, 4vw, 56px)` |
| Section rhythm | Commonly 40–64 pixels vertically |
| Cards | Square corners, restrained surfaces, image crops, and thin rules rather than decorative shadows |

Source frequency supports the palette and type choices: `#DCDBD5` and `#123A66`
each appear 217 times, `#5E6670` 178 times, `#12253C` 148 times, and `#F5F4F1`
73 times. The common fixed text sizes are 14.5, 13, 12.5, 13.5, and 15 pixels.
Across the files, 0.16 em, 0.08 em, 0.06 em, and 0.14 em are the dominant tracking
values. Only two explicit corner radii were found—four and five pixels—which confirms
that rounded cards and pill-shaped text actions are not part of the proposed
direction.

## Implemented component slice

- The homepage now opts into the proposed semantic palette through a scoped
  `home-design-system` boundary. Shared tokens outside that boundary retain their
  current values, so unfinished page families are not restyled implicitly.
- `ActionLink`, `ActionButton`, and `ActionLabel` share one accessible solid-action
  treatment. Existing non-home consumers preserve their current pill treatment;
  inside the homepage scope the same component becomes rectangular and uses the rust
  hover color.
- The old exported CTA class string is deleted after its real consumers move to the
  component.
- Homepage section headings lose the legacy decorative dot and use primary ink.
  Homepage feature, service, Property, and Blog cards use square white surfaces and
  thin rules. Existing content and component responsibilities remain unchanged.
- Sage homepage panels are expressed through their existing semantic tokens and map
  to the proposed soft neutral only inside the homepage scope.
- Every standard public page accepts explicit `?design=current` and `?design=new`
  values through the shared site shell. The clean URL, unknown values, and repeated
  values keep the current composition; valid review values show one localized
  same-path comparison control, preserve unrelated query values, and emit a noindex
  response header while preserving the clean canonical. Pages without an approved
  new body composition render their current page content in both modes. The approved
  shared redesign header and footer still follow the explicit mode, and their verified
  links carry that mode across page navigation without cookies or global guest state.
- The homepage `new` comparison now owns a distinct target composition through a
  route-scoped stylesheet and cohesive route components. Paired English and Japanese
  content covers the supplied hero, origin story, press, stay types, managed housing,
  expectations, dining, meetings, and exact supplied FAQ treatment. The 500+
  Properties, 2,500 Rooms, and 8 Cities statistics are static values approved by the
  product owner on 2026-09-02. AIR and Mayfield images resolve from their published
  Property media, while dining and meetings resolve from the existing
  `air-cafe-breeze:food-card` and `air-aura-meeting-room:meeting-card` Venue roles.
  These four roles require their published CMS relationships and have no local photo
  fallback. The two stay-type category images and publication logos remain fixed,
  optimized local artwork. The redesign's single `Explore properties`
  carousel consumes the existing unfiltered all-property search order, category,
  localized city label, CMS image, and verified detail link for every published Hotel
  and Service Apartment. `View all stays` points to that same existing result route
  with the active review mode. The current composition retains its two curated
  carousels. The homepage review grid instead owns the four supplied excerpts,
  property attribution,
  Tripadvisor source labels, quote marks, and five-star presentation in paired
  redesign content; the standalone Testimonials route remains Payload-driven.
- Asset comparison found that the supplied hero is the AIR `Copy-of-3.6` property
  image. The supplied Serviced Apartment category photo matches the existing `77582-1`
  media source, which current production evidence owns under the AR Suites KLJ Square
  Hotel. The category tile therefore treats it as fixed editorial artwork rather than
  relabeling or assigning it to a Service Apartment record. The inspected
  local database initially contained only 65 Media and two draft Properties, so it was
  not used to approve the image roles. A fresh isolated database restored from the
  later complete checkpoint supplies the real published relationships without
  relabeling or duplicating Media.
- The redesigned search intentionally retains the verified location and stay-length
  query fields. It does not add the mockup-only date, guest, availability, or monthly
  rate controls, and an active `current` or `new` review mode is submitted with the
  existing search so comparison remains available on the results route.
- The redesign shell implements the supplied utility bar, primary navigation,
  responsive drawer, and footer geometry with verified local routes only. It omits
  WhatsApp, Manage Booking, a universal Book a Stay action, the proposed mobile sticky
  booking bar, and unverified legal or governance links until the product owner
  assigns an implemented local function or explicitly omits each one.

## Local verification

- At 1280 pixels, all 17 rendered homepage action instances resolve to square
  corners and the proposed action blue. The Blog cards resolve to white, one-pixel
  rule surfaces with zero radius.
- At 390 pixels, the homepage document width equals the viewport width. Feature cards
  resolve to zero-radius, one-pixel rule surfaces, and the shared actions remain
  rectangular.
- A focused hero-plus-introduction render verified both comparison layouts at 1280
  by 720 pixels and 390 by 844 pixels. The new English and Japanese heroes stayed
  within the viewport width, resolved to 51-pixel desktop and 20-pixel mobile left
  gutters, and retained the exact `field[ap_locations]` and
  `field[ap_how-many-days]` search fields and localized search destination.
- Clean, unknown, and repeated design values rendered the centered current hero with
  no comparison control. The explicit current state marked Current as the active
  review link and exposed both localized same-path comparison destinations.
- The shared control rendered on the English About page, Japanese Contact page, and
  English-only Web Stories archive. On the About page it retained an unrelated
  tracking query value while switching designs; primary navigation carried the New
  mode from the homepage to About without cookies, an error overlay, or overflow.
  Valid single design values emitted `X-Robots-Tag: noindex, nofollow`; clean and
  repeated values did not.
- A representative About-page action outside the homepage scope retains the existing
  pill radius, confirming the palette and geometry migration does not leak into an
  unreviewed page family.
- The focused Next.js preview recompiled and served the reviewed lead without a
  visible framework error. `pnpm lint`, `pnpm typecheck`, all 172 Node tests, the
  locale and route audits, the 325-page optimized production build, and
  `git diff --check` pass on Node 24.
- The complete homepage was subsequently verified against an isolated copy of the
  local CMS database. The existing database remained unchanged; 65 legacy derived
  thumbnail-metadata rows were cleared only in the copy before its pending migrations
  ran. `/`, `/?design=current`, and `/?design=new` then returned the full homepage
  without a framework error or horizontal overflow. Reconciliation of the existing
  local database remains tracked in `ROADMAP.md`; its migration guard was not bypassed.
- The later page-wide composition was checked at 1440 by 900 and 390 by 844 pixels.
  Both variants loaded without a framework overlay or horizontal overflow; the new
  search submitted its real Gurugram and 2–3 day values to the local results route and
  preserved `design=new`. The current isolated review database contains 65 Media rows
  but no Property or Post rows, so Property and Blog card visuals could not be
  rechecked with populated CMS content; no fallback records were introduced.
- The target-content homepage was then verified at 1280 by 900 and 390 by 844 in
  English and Japanese. The four fixed publication logos load through `next/image`,
  the current variant loads none of them, and both variants remain exactly viewport
  width with no framework dialog. The native FAQ expands, and the retained search
  submits Gurugram plus 2–3 days to the real local results route while preserving
  `design=new`. Lint, typecheck, all 172 Node tests, the locale and route audits,
  `git diff --check`, and the 325-page Node 24 production build pass.
- On 2026-09-02, the recorded final archive
  `preview-post-web-stories-public-20260901.dump` matched SHA-256
  `3f307e47d264bb6704598ab5ad911adb26c38d59185a983fed98c55eb46f44fb` and was
  restored into a new loopback-only review database. The restore reproduced 16
  migrations, 1,079 Media, 41 published Properties, 16 published Venues, 89
  Testimonials, and 31 Web Stories without changing the prior local review database
  or Production. The English redesign rendered its hero, Mayfield, Café Breeze, and
  Aura images from the existing public Preview Blob store using only its validated
  read-only hostname. None resolved from Payload's local `/api/media/file/` route.
  Temporary migration-only photo fallbacks and their content fields were removed;
  the two approved stay-type images and four publication logos are intentional fixed
  artwork under `/images/home-new/`.
- On 2026-09-02, the completed styling audit confirmed the redesign header and footer,
  exact four-card review grid with 20 rust stars, six expectation icons, static
  statistics, corrected Mayfield atrium, explicit stay-type imagery, and exact FAQ
  subset at a 1225-pixel desktop viewport. The 390 by 844 responsive check showed no
  horizontal overflow, full-width stacked review cards, and a functional modal
  navigation drawer. The clean/current mode resolved to Jost and Marcellus; the new
  mode resolved to Archivo and Newsreader. Lint, typecheck, all 172 Node tests, locale
  and route audits, and `git diff --check` passed on Node 24.
- The same-day property follow-up replaced the redesign's two curated carousels with
  the supplied single `Explore properties` treatment. Desktop and 390-pixel checks
  confirmed one responsive carousel, square previous and next controls in the heading,
  Hotel-to-Service-Apartment progression, and no horizontal overflow. `View all stays`
  preserved `design=new` and rendered 41 unique published property links through the
  existing unfiltered search route. No preliminary placeholder sector, description,
  price, or rating was introduced.
- On 2026-09-03, design feedback confirmed that the Hotel and Serviced Apartment
  category tiles should use the exact photographs selected in `home.dc.html`, while
  the property carousel should continue to use each published property's real CMS
  media and existing order. The two category photographs were converted to optimized
  local WebP artwork without changing the carousel query or card media behavior. The
  desktop local preview loaded both category images with no browser error, while all
  visible carousel cards continued to resolve from published Preview Blob media.
  Node 24 checks passed ESLint, strict TypeScript, all 173 Node tests, the locale and
  route audits, and `git diff --check`.

## Property-template readiness audit — 2026-09-02

- The deployed published Property API returned 41 records: 16 Hotels and 25 Service
  Apartments. Every record had its core identity, summary, hero media, amenities, and
  booking or enquiry mode. Optional content was uneven: 17 had gallery media, 12 had
  room records, 16 had maps, 38 had nearby groups, 14 had testimonials, and 11 had
  FAQs. No published record had a structured address or coordinates value.
- The shared property redesign therefore uses one conditional composition rather than
  a property-specific page. It combines only each record's approved hero and gallery
  media for the preliminary mosaic, retains the current hotel booking-provider or
  serviced-apartment enquiry state, and omits absent optional sections.
- `property.dc.html` additionally proposes prices, availability language, aggregate
  ratings, room size/count/capacity facts, policies, a WhatsApp action, a monthly-rate
  action, and fixed nearby categories. Those values and actions do not have complete
  current sources or local functions. The product owner confirmed that prices should
  not be introduced when they are absent from the current setup and that rooms need
  not render where the current Property has no room records. Structured addresses and
  the remaining unsupported sections are explicit product/design follow-ups in
  `ROADMAP.md`; they do not block supported styling and composition.
- Local review covered AIR as a content-rich Hotel and Belgravia Central Park II as
  a sparse, enquiry-only Service Apartment. At 1280 by 720 and 390 by 844 pixels,
  both new variants stayed within the viewport, retained their verified action state,
  and emitted no price copy. Belgravia omitted the absent room section; AIR retained
  its room, map, FAQ, testimonial, and related-property content. The explicit current
  Belgravia URL still rendered the unchanged hero template. The Japanese AIR variant
  resolved Shippori Mincho in the display stack, localized the conditional navigation
  and photo count, and stayed within the 390-pixel viewport.
- Lint, strict TypeScript, all 173 Node tests, the locale and route audits, and
  `git diff --check` passed on Node 24 after the Property slice.

## All Stays slice review — 2026-09-02

- Current Production at `https://ahujaresidences.com/blogs/search-listing/` presents
  a simple property-card grid. The paired local route is `/blogs/search-listing/`,
  and the target composition is `AR preliminary designs/all-stays.dc.html`.
- The opt-in redesign keeps the verified destination and stay-length search contract,
  adds server-rendered Hotel and Service Apartment links over that same result source,
  and renders the real 41 published Property images, localized titles, cities,
  summaries, types, and detail routes in the preliminary horizontal-card rhythm.
  Property links preserve `design=new`; the clean and explicit `current` variants
  keep their established grid.
- The preliminary check-in, check-out, guests, amenity and neighbourhood filters,
  sorting, price-pin map, prices, availability buttons, monthly-rate action,
  long-stay quote handoff, and mobile sticky bar remain excluded. Their complete
  current behavior or authoritative data does not exist, so they remain the explicit
  product/design decision in `ROADMAP.md` rather than dead or speculative controls.
- Browser review at 1280 by 720 pixels rendered all 41 records with no framework
  error or horizontal overflow. The type filter returned 16 Hotels or 25 Service
  Apartments, and the existing Gurugram plus 2–3 day query returned 11 Hotels while
  preserving review mode. The Japanese Service Apartment view rendered 25 localized
  cards with its expected display stack and no overflow. At 390 by 844 pixels, the
  search fields, tabs, heading, image, type, title, summary, and action stacked within
  the viewport; the shared mobile navigation drawer remained functional.
- The separate correctness and Ponytail review fixed Property links that initially
  dropped the active review mode, extracted the second real search-form consumer into
  one shared component, consolidated its duplicated redesign CSS, and retained a
  single cached CMS listing query. Long result cards use `content-visibility` and no
  client state, dependency, fallback record, compatibility layer, placeholder fact,
  or unsupported action was added.
- Lint, strict TypeScript, all 173 Node tests, the locale and route audits, and
  `git diff --check` pass on Node 24 after the All Stays slice.

## Restaurants slice review — 2026-09-02

- Route tracing corrected the initial comparison mapping: the target
  `AR preliminary designs/restaurants.dc.html` corresponds to current Production
  `https://ahujaresidences.com/food-beverages/` and local `/food-beverages/`.
  `/restaurants-banquet/` is the broader current dining-and-events landing page and
  has not been given this narrower composition.
- Current Production and the published Venue query expose six dining venues. The
  opt-in composition follows the preliminary hero, two-column feature, numbered
  location, ruled-detail, secondary-card, and split-contact treatments while keeping
  all six current records. Café Breeze remains grouped across AIR, Mayfield Garden,
  and AR Suites KLJ Square; Asagao remains featured; the omitted Warm Welcome Café
  and Atrium Restaurant remain visible with their current CMS summaries, media, and
  links. The preliminary statement that there are only two restaurants is not used.
- Read-only browser inspection found no general reservation form on the Production
  Food & Beverages listing. Café Breeze links to `#book-form` and Asagao links to
  `#book-a-table`; both expose Contact Form 7 form `26585`, POST to their own page,
  and collect `full-name`, `email-id`, `phone`, `booking-date`, and `queries` with a
  reCAPTCHA field. Multiple page/popup instances of that same form appear in the DOM.
  No form was submitted. Public markup cannot establish recipients, delivery,
  redirects, CRM/Sheets/Salesforce routing, storage, retention, consent, analytics,
  or failure behavior. The previously inventoried Contact Form 7 Redirect, Advanced
  Form Integration, WP Mail SMTP, reCAPTCHA, and advertised Google Sheets/Salesforce
  surfaces make the WordPress-admin audit in `ROADMAP.md` necessary; they do not prove
  that any connector is active.
- The new composition therefore uses the already implemented local telephone
  handoffs for the Café Breeze and Asagao table actions, keeps the listing's existing
  `Explore More` destinations, and omits the preliminary general modal. It adds no
  client state, form fields, guest-data storage, frontend fallback Venue, or runtime
  WordPress dependency.
- The live Asagao page also displayed `NH-8, Sector 83, Gurugram, Haryana 122004`
  and daily `7:30 AM – 10:30 PM` hours. Those values now populate the paired
  English/Japanese page content used by the redesign because both Production and the
  target agree, but they remain provisional until the Ahuja content owner completes
  the factual and translation review tracked in `ROADMAP.md`.
- At 1280 pixels, the latest new composition rendered its six Venue records and three
  telephone actions with no missing image or horizontal overflow. The explicit
  current mode retained the established nine-region body, and an unknown design value
  retained that body without the review toolbar. At 390 by 844 pixels, the hero,
  Café Breeze feature, three numbered locations, Asagao details, two retained dining
  cards, and contact block stacked within the viewport; the shared mobile drawer
  opened with focus on its close control and preserved `design=new` through internal
  navigation. Japanese used the Shippori Mincho display stack and remained within
  the viewport.
- The separate correctness, accessibility, risk, and Ponytail review retained the
  page's existing single cached Venue query and kept the composition server-rendered.
  Missing unpublished Venues are conditionally omitted rather than replaced with
  fallback records; every internal action preserves review mode; telephone actions
  have real `tel:` destinations; headings, definition lists, regions, image `sizes`,
  keyboard focus, and reduced-motion handling remain explicit. The review found no
  new dependency, client state, API round trip, duplicated Venue inventory,
  compatibility wrapper, placeholder fact, dead form control, or unused scoped
  selector. The 316-line route component remains cohesive around this one genuinely
  distinct composition, so it was not split into speculative section abstractions.
- Lint, strict TypeScript, all 173 Node tests, the locale and route audits, and
  `git diff --check` pass on Node 24 after the Restaurants slice. A production build
  remains a pre-commit gate because the shared visual-review dev server currently
  owns `.next`; it was not interrupted during client review.

## Events slice review — 2026-09-02

- Route comparison maps `AR preliminary designs/events.dc.html` to the combined
  current Production landing page at
  `https://ahujaresidences.com/restaurants-banquet/` and local
  `/restaurants-banquet/`. Production `/meetings/` owns meeting-room detail and
  `/banquets/` owns banquet detail, so neither narrower route receives the combined
  composition.
- The opt-in composition follows the supplied two-column introduction, three-image
  editorial strip, dark event-type grid, horizontal capacity table, and split contact
  treatment. It retains all current information the incomplete target omits: four
  event categories with their existing Meetings or Banquets links, three location
  summaries with their local links, and three current guest stories. Its 10 shared
  capacity rows render only while each corresponding Venue remains published; the
  clean/current route does not pay for that query.
- The target's exact count conflicts with current paired content: its table contains
  10 venues while current location summaries claim nine Gurugram, one Pune, and one
  New Delhi venue. No new count is asserted in the introduction. Venue areas and
  configurations remain the existing paired capacity data rather than copied from
  the HTML where values differ, and the conflict is assigned to the events/content
  owner in `ROADMAP.md`.
- Read-only Production inspection found Contact Form 7 event form `23418` on the
  combined landing, Meetings, and Banquets pages. It collects `full-name`, `phone`,
  `email-id`, `location`, `no-of-attendees`, `event-date`, `type-of-event`, and
  `other-details` with reCAPTCHA. No form was submitted. Public markup cannot prove
  recipients, redirects, CRM/Sheets/Salesforce routing, inbox delivery, storage,
  retention, consent, analytics, duplicate handling, or failure behavior. Because
  the supplied design itself maps Request a Proposal to the current Central
  Reservations telephone number, the local redesign keeps that phone handoff plus
  Contact Us and does not invent a form.
- At 1280 pixels the new route renders three loaded editorial images, four dark event
  cards, three location cards, three guest stories, and all 10 capacity venues with
  no runtime overlay, broken image, or horizontal page overflow. At 390 by 844 pixels,
  each content grid resolves to one column, the document remains exactly viewport
  width, and the 836-pixel table stays inside a labelled, keyboard-focusable
  horizontal scroll region. The See capacities anchor lands on the table. Japanese
  remains 390 pixels wide, retains all records, uses Shippori Mincho in its display
  stack, and localizes the proposal, capacity, event-type, location, and contact copy.
  Explicit Current keeps the established body; an unknown design value keeps that
  body without a review toolbar.
- The separate correctness, accessibility, risk, and Ponytail pass reuses the current
  paired event content, shared capacity source, existing cached Venue query, and
  `CapacityTable` grouping/number formatting. The only shared change is an optional
  redesign root class plus the labelled focusable overflow region; current callers
  retain their existing presentation. No dependency, schema, duplicate capacity
  inventory, client state, fallback Venue, placeholder action, compatibility layer,
  or guest-data path was added. Full repository verification is recorded after the
  final check below.

## Managed Housing / Long Stays slice review — 2026-09-02

- Route tracing maps `AR preliminary designs/long-stays.dc.html` to current
  Production `https://ahujaresidences.com/managed-housing/` and local
  `/managed-housing/`. The comparison is not content-equivalent: Production and the
  local current route describe company-dedicated managed guest houses, while the
  supplied target broadens the offer to individual and corporate stays of a month or
  longer. The target's audience segments, universal inclusions, quote process,
  Japanese support, property ranking, and response promises therefore remain
  product/content proposals rather than verified current facts.
- Read-only inspection found one page-specific Contact Form 7 form `26687`. It POSTs
  to `/managed-housing/`, includes reCAPTCHA, and collects `full-name`, `email-id`,
  `phone`, a `services` choice of Hotel, Suites, or Apartment, and `message`. The
  page also contains global popup form `26585` and event form `23418`; no form was
  submitted. Public markup cannot establish recipients, conditional routing,
  redirects, CRM/Sheets/Salesforce delivery, inbox delivery, storage, retention,
  consent, analytics, duplicate handling, or success/failure behavior. The complete
  WordPress-admin audit and testable approval gate are recorded in `ROADMAP.md`.
- The opt-in local composition consequently reuses only the existing paired
  English/Japanese Managed Housing content and images. It adopts the target's split
  hero, square actions, warm neutral surfaces, editorial type hierarchy, and dark
  conversion panel. The panel now includes a disabled, localized five-field form that
  mirrors Production form `26687`'s public Full Name, Email ID, Contact Number,
  Services, and Message contract and exposes a clear phone alternative. The only
  active actions remain the existing local Contact Us route and
  `tel:+918899770770`; no guest data is accepted or sent. It does not add the mock
  quote form's extra fields, WhatsApp, a response-time promise, new property claims,
  a CMS query, client state, or a WordPress runtime dependency. Clean and explicit `current` URLs retain the established composition;
  an unknown design value also falls back to that composition without a review bar.
- Desktop review at 1280 pixels found a document width equal to the viewport, no
  broken images, and all four regions in the intended editorial order. At 390 by 844
  pixels, the hero, image, statement, feature, conversion panel, and footer stack
  within the viewport. The modal navigation opens with focus on its close control and
  every internal navigation destination preserves `design=new`. The Japanese route
  also remains 390 pixels wide, uses Shippori Mincho in its display stack, and keeps
  both localized Contact Us destinations and telephone handoffs. Browser logs contain
  no runtime error.
- The separate correctness, accessibility, risk, and Ponytail review keeps the route
  server-rendered and limits the implementation to one 128-line page composition and
  scoped CSS. Existing content and image sources are passed through directly; no
  schema, query, dependency, form abstraction, speculative component, compatibility
  wrapper, fallback record, dead control, or unsupported action was added. Headings,
  labelled regions, image `sizes`, visible keyboard focus, and reduced-motion handling
  remain explicit. Full lint, strict TypeScript, all 173 Node tests, the locale and
  route audits, and `git diff --check` pass on Node 24. The production build remains
  the final pre-commit verification gate while the shared visual-review server stays
  available.

## About Story and Team slice review — 2026-09-02

- Current Production at `https://ahujaresidences.com/about-us/` and local
  `/about-us/` combine the company overview, offering groups, promise, values, board,
  and leadership roster on one page. The preliminary package instead separates the
  visual direction into `AR preliminary designs/story.dc.html` and
  `AR preliminary designs/team.dc.html`. The opt-in implementation keeps the current
  route and its `#overview` and `#our_team` anchors, composing the two target rhythms
  without adding public URLs that have no current migration requirement.
- The preliminary files are shorter than the current page. The new composition keeps
  all four current introduction paragraphs, all three statistics, four offering
  groups and their points, both promise sections, all five values, all six directors
  and their complete biographies, all 16 leadership records, and the current contact
  copy and actions. Director biographies use native `details` disclosure rather than
  new client state. The sister-company area consumes the existing localized homepage
  service records instead of copying their titles, descriptions, icons, or links.
- The target's archival PNG was optimized from 769,042 bytes to a 62,884-byte WebP and
  is fixed local artwork. Its visible caption is omitted pending factual and rights
  review; the current generic alternative text describes only what is visible. The
  target-only claims about Rashmi Ahuja's age, teaching and family circumstances, the
  company's seven-property and 27-room 2002 scale, and the pictured person and room
  are not treated as verified facts. Their owner and exit criteria are recorded in
  `ROADMAP.md`.
- Read-only destination checks confirmed that the current LimeProp Care and Yuhi
  Hospitality external URLs resolve. The current `http://ahujarentals.com/` action
  returns `ERR_NAME_NOT_RESOLVED`. Ahuja Rentals content remains visible without a
  dead individual action, while the verified local `/hospitality-services/` route
  remains available for the group. No replacement URL was invented.
- At 1280 by 900 pixels, the story typography, archival image, three sister-company
  cards, four offering cards, two promise rows, five value cards, three-column board,
  and four-column leadership grid follow the target palette and ruled editorial
  rhythm without horizontal overflow. At 390 by 844 pixels, the story and long-form
  sections stack, directors become one column, leadership remains a readable two-card
  grid, and contact actions stay inside the viewport. All six director disclosures
  render and the first expands to expose its complete biography. Japanese localizes
  the new labels, uses the shared Japanese redesign typography, and retains all
  records. Explicit Current retains the established body and comparison toolbar;
  an unknown design value retains the established body without the toolbar.
- The correctness, accessibility, risk, and Ponytail pass keeps the composition
  server-rendered and splits the two genuinely independent Story and People concerns
  into route-local components. It reuses paired About, Contact, and Home content,
  exports the two already-hardcoded promise image URLs from their existing owner, and
  adds no CMS query, schema, dependency, client state, people inventory, compatibility
  layer, fallback record, placeholder fact, or unsupported action. Full lint, strict
  TypeScript, all 173 Node tests, the locale and route audits, and `git diff --check`
  pass on Node 24. The production build remains the final pre-commit gate while the
  shared visual-review server stays available.

## Help and FAQ slice review — 2026-09-02

- Route comparison maps current Production at `https://ahujaresidences.com/faqs/`
  and local `/faqs/` to `AR preliminary designs/help.dc.html`. The separate current
  Production and local `/contact-us/` pages remain the complete property directory
  and enquiry surface; the redesign does not collapse those responsibilities into
  the shorter Help mockup.
- The target is treated as composition and editorial direction, not the support-data
  source. The opt-in route renders the complete published FAQ Page: 13 Hotel & Suites
  and six Service Apartments questions and answers. Central Reservations, corporate
  office, email, and the lower CTA come from the same paired Contact content and Site
  Settings query used elsewhere. Five route cards point to verified local search,
  Contact, Managed Housing, Events, and Japanese guest-service pages and preserve
  `design=new`; no frontend FAQ or property fallback records were added.
- Read-only Production inspection confirmed the current FAQ inventory and that the
  Contact page owns the full directories and WordPress form. It did not establish a
  local Manage Booking flow, WhatsApp contract, property-specific calling rule,
  reservation hours, 24-hour front desks, a month-plus personal-quote flow, response
  promise, or Japanese language availability. Those target-only actions and claims
  are omitted and tracked with owners and exits in `ROADMAP.md` rather than inferred.
- At 1280 pixels, the five-route grid, two-column contact summary, two-column FAQ
  groups, ruled accordion rows, and dark contact panel follow the target's editorial
  hierarchy without replacing real content. At 390 by 844 pixels, routes and FAQ
  groups stack without horizontal overflow, the English and Japanese headings and
  actions fit the viewport, and the shared mobile header remains operable. All 19 CMS
  FAQs render; activating the second hotel disclosure closes the initially open item
  and reveals the existing credit-card answer. Explicit Current retains the existing
  FAQ body with the comparison toolbar, while an unknown design value retains it
  without the toolbar.
- The separate correctness, accessibility, risk, and Ponytail review keeps the route
  server-rendered and reuses the existing FAQ Page and Site Settings queries,
  structured FAQ data, localized Contact content, native `details`, shared review
  routing helper, and local navigation. It adds no schema, dependency, client state,
  network request, form, booking behavior, compatibility wrapper, placeholder fact,
  or fallback record. Focus treatment and semantic labelled regions remain explicit.
  Full lint, strict TypeScript, all 173 Node tests, locale and route audits, and
  `git diff --check` pass with Node 24 and pnpm 10.12.1. The production build remains
  the final pre-commit gate while the shared visual-review server stays available.

## Gurugram destination slice review — 2026-09-02

- The preliminary `AR preliminary designs/destination-gurugram.dc.html` does not have
  a one-to-one current page. Production `/gurugram/` is the Gurugram dining-and-events
  page, while accommodation is split between `/hotels/gurugram/` and
  `/service-apartments/gurugram/`. Read-only Production inspection found 11 hotel and
  15 serviced-apartment cards. The opt-in `/gurugram/?design=new` composition follows
  the supplied destination direction without changing the clean/current route or
  inventing a new public URL.
- The target's imported sample says there are 11 total properties and attaches areas,
  prices, and placeholder values to its cards. The real local search contract returns
  26 published CMS Property records for Gurugram in the established cross-type order.
  The new composition renders all 26 localized identities, summaries, listing media,
  types, and detail routes, with a Mayfield Property relationship image in the hero
  and no duplicate frontend property inventory or media fallback. Its all-stays links
  use the existing Gurugram filter and preserve `design=new`.
- Because the current route already owns meaningful information that the destination
  mockup omits, the new composition also retains all five current event-property
  groups, their current headings, description, property destinations, literal legacy
  cards, and every Venue-backed card that resolves from the published CMS query. The
  existing Venue resolution was extracted once and reused by both compositions; the
  clean and explicit Current variants still render the original events page.
- The target-only area descriptions, two-hotels-in-Cyber-City statement,
  property-area labels, airport/transit/market distances, nightly and monthly prices,
  availability and monthly-rate actions, and mobile sticky booking controls have no
  complete current source or implemented contract. They remain omitted and are
  assigned to product/design in `ROADMAP.md`. The dark CTA instead links to the real
  filtered property listing and current Managed Housing page with accurate labels;
  the retained event contact area uses the current Contact route and telephone data.
- Desktop review confirms the hero, count, three-column property grid, secondary
  event section, all five resolved event groups, and contact and destination actions
  render without missing media. At 390 by 844 pixels, the hero, count, property cards,
  event heading, and venue cards stack inside the viewport. The Japanese route renders
  all 26 Properties and five event groups with localized new labels and no English
  redesign residue. Explicit Current retains the events body and review toolbar; an
  unknown design value retains that body without the toolbar.
- The correctness, accessibility, risk, and Ponytail review keeps the route
  server-rendered and reuses the existing Property search, City labels, Venue query,
  Event content, Property media, review-link helper, and empty-state copy. It adds no
  schema, dependency, client state, fallback record, placeholder fact, price, booking
  behavior, or speculative public route. Full lint, strict TypeScript, all 173 Node
  tests, locale and route audits, and `git diff --check` pass with Node 24 and pnpm
  10.12.1. The production build remains the final pre-commit gate while the shared
  visual-review server stays available.

## Cross-slice redesign review — 2026-09-02

- The supported standalone directions are represented by ten reviewable local page
  families: Home, All Stays, Restaurants, Managed Housing/Long Stays, Events, About
  Story and Team, Help, Blog/News, the shared Property template, and Gurugram. Their
  shared Header and Footer direction is active throughout explicit review mode. The
  large redesign board and media library remain references rather than invented
  routes or duplicate data sources.
- Desktop browser review loaded each English `?design=new` route with one main
  landmark, one level-one heading, the comparison toolbar, and no runtime error.
  Mobile review at 390 by 844 pixels repeated the full route set in English and
  Japanese; every page stayed exactly viewport width, retained one level-one heading,
  and produced no visible framework error. Current and unknown design fallbacks were
  separately checked on the page families whose bodies now diverge.
- Interaction spot checks covered the shared mobile navigation, homepage search,
  homepage property-carousel advance, FAQ disclosure behavior, About biography
  disclosure, and Property review navigation. The carousel advances through real CMS
  listings without reproducing the earlier undefined-card or undefined-slide runtime
  failures. Internal redesign links keep `design=new`; unsupported forms and actions
  remain absent or explicitly disabled with a working phone or local-route alternative.
- The final correctness and Ponytail pass found no new dependency, speculative schema,
  frontend fallback record, duplicated property or venue inventory, hidden price or
  rating, dead placeholder link, compatibility wrapper, or unnecessary client state.
  The new compositions remain server-rendered. Shared code was extracted only for
  the property search form and event-group resolution, each with more than one real
  consumer. ESLint, strict TypeScript, all 173 Node tests, the 167-message and
  1,548-value locale audit, the 176-route audit, and `git diff --check` pass with Node
  24 and pnpm 10.12.1.
- Production-build diagnosis first used isolated temporary copies to avoid disrupting
  the active `.next/dev` review output. After visual review, the exact localhost
  process was stopped and the normal Node 24 `pnpm build` was run in the repository:
  its 173-test and locale/route prebuild gate passed, but Turbopack then remained
  asleep at zero CPU with every compiler worker waiting and no output-file changes for
  almost nine minutes. It was stopped rather than left as a runaway process. Next's
  supported Webpack build compiled and typechecked the same source successfully, then
  exposed the stale local Docker database's missing `web_stories` table during static
  generation rather than a redesign source error.
- On 2026-09-03 the stale local database was preserved under a dated rollback name.
  A public-schema-only dump of the reviewed shared CMS was restored into an isolated
  database first, checked for all 16 migrations and exact published-family counts,
  and then promoted to the active local database. The resulting local data has 1,079
  Media, 41 Properties, 62 Posts, 16 Venues, 69 FAQs, 89 Testimonials, three Pages and
  31 Web Stories. Local guest rendering uses the validated public Blob hostname from
  an ignored development environment file without enabling its write token. English
  redesign smoke checks then loaded Home, Property, Events, Restaurants, Blog, FAQ,
  Gurugram and Web Stories with their real hosted media and without a runtime overlay,
  local file proxy, broken image, horizontal overflow or browser console error. The
  current and Japanese Events variants passed the same runtime checks. A Node 24
  Webpack production build compiled, typechecked and generated all 325 pages against
  the restored local data. No migration guard was disabled and no frontend fallback
  records were added.

## Pattern-led current-only route pass — 2026-09-03

- The route manifest and implemented route sources resolve the requested scope to
  exactly 89 retained identities: 11 Hotel and Service Apartment listings, the News
  archive and 62 Blog/News details, four restaurant/event details, two destination
  pages, two business/service pages, three resource pages, three utility/legal pages,
  and the English-only Web Stories archive. The 31 individual AMP Web Stories and the
  Careers redirect remain outside this styling pass.
- Accommodation listings reuse the completed All Stays card and listing treatment
  without changing each route's Hotel or Service Apartment boundary or city filter.
  Blog and News details share one new editorial article component while preserving
  Blog tags, News sharing, localized CMS bodies, structured data, metadata, and
  related-post behavior. Contact, Gallery, Testimonials, status pages, the policy,
  and Web Stories keep their existing data sources and interactions beneath the
  established typography, surfaces, rules, cards, and action geometry.
- Asagao, Café Breeze, Meetings, Banquets, New Delhi, Pune, Hospitality Services and
  Partner With Us retain their current information order and use semantic classes
  under one scoped pattern stylesheet. Their existing telephone, email, Contact,
  property, About and venue links remain the only actions. The pass adds no new CMS
  field, schema, dependency, route, query endpoint, client state, price, availability,
  rating, statistic, policy, review, fallback record, form, booking behavior, filter,
  or unsupported claim.
- Desktop review covered each English route family; 390-by-844 mobile review covered
  representative English and Japanese pages, including listing filters, Gallery tabs
  and lightbox, Web Stories, event-capacity content, destination sections, and service
  calls to action. The checked pages retained one main landmark and level-one heading,
  stayed within the viewport, used real hosted media, and produced no browser console
  error. Internal route actions retained `design=new` only while explicit review mode
  was active.
- A paced HTTP smoke audit generated its inventory from the route manifest and loaded
  all 177 supported review URLs: English and Japanese for 88 localized identities,
  plus the English-only Web Stories archive. Three Blog requests exceeded the initial
  45-second development-server warm-up timeout and returned HTTP 200 immediately when
  rerun individually. A separate 65-case mode audit across seven representative page
  families confirmed that clean, explicit `current`, unknown, and repeated values all
  omit the new body marker, while the single explicit `new` value selects it in both
  languages where supported.
- The final Node 24 checks passed ESLint, strict TypeScript, all 173 Node tests, the
  167-message and 1,548-value locale audit, the 176-route audit, and
  `git diff --check`. The normal Turbopack `pnpm build`, supplied with the existing
  local database and read-only public-media settings, compiled in 10.8 seconds,
  typechecked, and generated all 325 pages. Payload emitted its expected warning that
  a read-only local build has no upload adapter; no upload or write path was exercised.

## Deferred intentionally

- The preliminary mobile layouts, exact fixed heights, and clipped desktop widths are
  not migrated.
- New editorial content and section composition are part of the target direction when
  supported by verified data and local routes. A redesigned route may add, restyle, or
  reposition only an action that has a current, verified destination and function.
  When that mapping does not exist, pause the action and ask the product owner how to
  handle it. The question must link the exact current-production page, identify the
  exact preliminary HTML page to open, describe the proposed action, and ask whether
  to omit, relabel, or implement it. In particular, the Restaurants listing currently
  offers venue exploration plus Contact and phone handoffs, not a general
  table-booking flow. Asagao and Café Breeze already use venue-specific
  table-reservation labels, but both actions are telephone handoffs; they do not
  authorize an online reservation integration.
- Final source-imagery approval and information architecture still need their own
  reviewable slices. The populated Property state must still be confirmed in the
  owner-approved deployment dataset before design approval. Mockup-only shell actions
  remain blocked on the explicit product decisions listed above.
- The observed outlined-action treatment will be added only when an approved slice
  has a real consumer.
- Page-family palette adoption remains opt-in. Remove each scoped compatibility
  boundary only after every current consumer has migrated and passed mobile and
  desktop review.
