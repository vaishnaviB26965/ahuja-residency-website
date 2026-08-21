# Production booking redirects and enquiry behavior — 2026-08-21

## Scope and method

This is dated reconstruction evidence, not a new product specification. The public
production property pages and the authenticated WordPress booking implementation were
inspected read-only at desktop and mobile widths. No guest enquiry or real booking was
submitted. Provider destinations were intercepted or inspected before completing a
reservation.

## What production does

- Each of the 16 hotel detail pages has one property-level `Book Now` form. Room
  descriptions do not have separate booking links.
- Submitting the form hands the guest to the mapped BookMyStay or Sabre SynXis
  property in the same browser tab. There is no `target="_blank"` and no popup.
- The legacy site submits a GET back through WordPress and returns a `302` to the
  provider. The rebuild performs the same-tab provider navigation directly after
  hydration and does not use a WordPress endpoint.
- All 25 serviced-apartment detail pages are enquiry-only. They do not expose a
  provider booking redirect.
- The booking form defaults to the current UTC date and the following day. Check-in
  accepts today through 30 days ahead. Checkout starts one day after check-in and has
  a 30-day maximum from check-in. Adults default to 1, children to 0, and rooms to 1.
- BookMyStay does not receive the room-count field. SynXis receives room count capped
  to the adult count.
- Japanese pages retain an English-language-provider notice. Production keeps
  `Room Details`, `No. of Adults`, `No. of Children`, and `No. of Rooms` in English.

## Exact provider map

| Hotel slug | Provider | Hotel ID | Chain ID |
| --- | --- | ---: | ---: |
| `ahuja-residences-gcr` | BookMyStay | 41419 | — |
| `ahuja-residency-city-centre` | BookMyStay | 69869 | — |
| `ahuja-residency-cyber-city-1` | BookMyStay | 41417 | — |
| `ahuja-residency-cybercity-2` | BookMyStay | 41413 | — |
| `ahuja-residency-dlf-phase-2` | BookMyStay | 41415 | — |
| `ahuja-residency-mayfield-garden` | BookMyStay | 41416 | — |
| `ahuja-residency-noida` | BookMyStay | 41408 | — |
| `ahuja-residency-parklane` | BookMyStay | 41405 | — |
| `ahuja-residency-sage` | BookMyStay | 41418 | — |
| `ahuja-residency-sunder-nagar` | SynXis | 96788 | 34682 |
| `air-by-ahuja-residences` | SynXis | 96784 | 34682 |
| `ar-suites-fontana-bay` | BookMyStay | 41411 | — |
| `ar-suites-jewels-royale` | SynXis | 96787 | 34682 |
| `ar-suites-klj-square` | SynXis | 96786 | 34682 |
| `ar-suites-sohna-road` | BookMyStay | 41421 | — |
| `hays-air-by-ahuja-residences` | BookMyStay | 41420 | — |

## URL and query contract

BookMyStay:

```text
https://bookmystay.io/rooms/{hotelId}/{YYYY-MM-DD check-in}/{YYYY-MM-DD checkout}/{adults}/{children}
```

SynXis first hop:

```text
https://be.synxis.com/?Hotel={hotelId}&Chain={chainId}&arrive={MM/DD/YYYY}&depart={MM/DD/YYYY}&adult={adults}&child={children}&rooms={min(rooms,adults)}&locale=en-US
```

Both providers forward only these source-page parameters, in this order when present:
`utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `gclid`, and
`fbclid`. Unrelated query parameters are discarded. The browser behavior keeps the
first value when a parameter is repeated. When none are present, BookMyStay receives
`utm_source=brandWebsite` and SynXis receives `utm_source=AhujaResidences`. A default
source is not added when any audited tracking field is already present.

## Responsive and sticky behavior

The action card remains in the content flow below the property details through 1024
px and becomes a 360 px right column at 1280 px. Audited production card widths were
320 px at a 390 px viewport, 470 px at 615–1024 px, and 360 px at 1280 px. The date
fields stack at 390–768 px, keep their production 46% width from 615 px, and sit in a
row from 1024 px. On desktop the card is sticky at 100 px below the viewport top so it
clears the fixed header.

## Other redirect-like CTAs

- Homepage property search uses a same-tab GET to the localized
  `/blogs/search-listing/` route with `post_type=ap_product`,
  `field[ap_locations]`, and `field[ap_how-many-days]`.
- The About page `Book Now` link is a same-tab internal link to
  `/service-apartments/`; it is not a provider handoff.
- Asagao and Cafe Breeze table-booking CTAs are telephone links to
  `+91 9311751847`, not online booking-engine redirects.

## Enquiry submit behavior and migration boundary

The production hotel and serviced-apartment forms use separate Contact Form 7 forms
and mail routes. A successful `mail_sent` response redirects in the same tab to
`/thank-you/`; validation or delivery errors remain on the form. The operational
recipients, downstream integrations, retention/deletion policy, consent basis, spam
controls, non-production routing, monitoring, and failure ownership are not approved
for the rebuild. The local enquiry fields therefore remain visible and disabled, and
the rebuild does not proxy personal data to WordPress.

## Rebuild changes in this slice

- Added the exact 12 BookMyStay and four SynXis property mappings.
- Replaced the inactive hotel booking panel with production-matching dates and
  occupancy fields and same-tab provider navigation.
- Preserved the audited tracking allowlist, ordering, defaults, SynXis room cap, and
  Japanese provider notice.
- Added strict calendar-date and numeric validation.
- Matched the audited mobile/tablet card widths, desktop column, and sticky offset.
- Added focused unit tests for both provider URL contracts and the property mapping;
  verified the interactive and responsive behavior in browsers without adding a new
  browser-test dependency to the project.
- Left enquiry submission disabled and made no guest-data delivery change.
