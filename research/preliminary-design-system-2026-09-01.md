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
  Property media, the stay-type images resolve from the explicitly selected Sunder
  Nagar Hotel and Shanti Niketan Service Apartment, and dining and
  meetings resolve from the existing `air-cafe-breeze:food-card` and
  `air-aura-meeting-room:meeting-card` Venue roles. These six roles now require their
  published CMS relationships and have no local photo fallback; publication logos
  remain fixed optimized local assets. The redesign's single `Explore properties`
  carousel consumes the existing unfiltered all-property search order, category,
  localized city label, CMS image, and verified detail link for every published Hotel
  and Service Apartment. `View all stays` points to that same existing result route
  with the active review mode. The current composition retains its two curated
  carousels. The homepage review grid instead owns the four supplied excerpts,
  property attribution,
  Tripadvisor source labels, quote marks, and five-star presentation in paired
  redesign content; the standalone Testimonials route remains Payload-driven.
- Asset comparison found that the supplied hero is the AIR `Copy-of-3.6` property
  image. The supplied apartment card photo matches the existing `77582-1` media source,
  but current production evidence owns that image under the AR Suites KLJ Square Hotel,
  so the redesign does not relabel it as a Service Apartment record. The inspected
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
  or Production. The English redesign rendered its hero, Hotel, Service Apartment,
  Mayfield, Café Breeze, and Aura images from the existing public Preview Blob store
  using only its validated read-only hostname. None resolved from Payload's local
  `/api/media/file/` route or `/images/home-new/`; the six temporary local photos and
  their fallback content fields were removed. The four publication logos remain the
  only homepage redesign images in that fixed local directory.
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
