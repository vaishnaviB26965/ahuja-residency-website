# Supplied redesign static-copy audit — 2026-09-14

Source: the 15 HTML files under `/Users/akshay/Downloads/AR preliminary designs/`.
Compared the supplied text and the opt-in components/content, including script-defined
Property headings. User correction: supported static editorial copy should match the
supplied design rather than being paraphrased. Existing product/content exceptions
remain owned by [ROADMAP.md](../ROADMAP.md).

## Corrections

| Surface | Outcome |
| --- | --- |
| Home | Exact “Eight cities. Book a room by the night, or ask for a monthly rate.”; the eight-city figure already had owner approval. Reused the new search labels (Destination / All cities). Restored story punctuation, press-quote punctuation, monthly apartment copy and visible link/title casing. Dining copy matches in full; the CMS SAGE page confirms South Delhi and an open restaurant. Events uses the supported portion of the supplied sentence. |
| Restaurants | Supplied Café Breeze/Asagao overlines, three-location summary, table-booking labels, contact opening and call label. Existing phone handoffs remain. |
| Events | Supplied four event headings and contact sentence; removed inherited marketing overlines and their unused CSS. Navigation now names and opens the combined Meetings & Banquets page. |
| Story / Team | Supplied Our team, Board of directors and Leadership team headings; leadership introduction; sister-company descriptions and Learn about labels. Story and director biographies already matched. |
| Help | Supplied supported booking, current-guest, company-housing, events and Japanese-enquiry descriptions; route labels still describe their actual destinations. |
| Gurugram | Supplied short/long-stay editorial wording, excluding the conflicting property count and unsupported geographic claims. |
| All Stays | Supplied empty-state heading and clear-filter action. Main title, filter names and property links already matched. |
| Property | Supplied About this hotel / A place to settle in, Rooms & suites / Apartments, Rooms navigation and Location labels. Property descriptions and facts stay in CMS. |
| Header / Footer | Our Story, Restaurants, Meetings & Banquets, Blog, The Ahuja Story, Contact, address presentation and copyright, scoped to the new design. |
| Blog | Existing title, introduction, Read more and More posts already match; CMS owns articles. |

Paired Japanese strings carry equivalent meaning. Current-design strings and data
are preserved; only new variants consume the added labels. The copy changes require no CMS writes or new
runtime dependencies.

## Remaining deliberate differences

- Home “What to expect” retains qualified service claims: the design generalizes
  Gurugram locations, 24-hour staff, restaurants at every property, daily laundry and
  venue capacity to the whole portfolio. Events omits the inconsistent 100-guest
  limit. Property teaser facts remain
  CMS-owned. Availability/quote CTAs continue to describe supported browse/handoff
  behavior, without implying live inventory or a connected quote form.
- Restaurants excludes the ambiguous two-restaurant count, 58-seat assertion, universal
  public access, same-day confirmation and reservations opening hours pending the
  existing content/enquiry review. Events excludes the conflicting venue count,
  assigned-coordinator promise and WhatsApp handling.
- Managed Housing still serves company-dedicated housing. Replacing it with the
  broader personal month-plus Long Stays product is an unresolved route/product
  decision, not a copy substitution. Its current content remains intact.
- CMS FAQ policies, property descriptions, people roles and article content remain
  authoritative. Prototype placeholder prices, ratings, travel times, inventory,
  filters and nonfunctional actions remain excluded.
- The complete design board and media library are references, not guest pages.

## Verification and cleanup

- Lint, TypeScript and production build passed; 176 tests, 181 message keys,
  1,611 content values, 176 route identities and 325 generated pages passed.
- Browser-checked expected text and horizontal overflow at 375 and 1440px across
  Home, Restaurants, Events, About, Help, Gurugram, Blog, All Stays, HAYs, AIR,
  DLF Crest, Managed Housing and Japanese Home: 26 checks passed. HAYs correctly
  has no room section without CMS room records; AIR verifies Rooms & suites.
- Captured homepage screenshots at both widths. Checked the Events menu handoff,
  mobile Our Story navigation and drawer closure, and the supplied empty-state
  wording. Clear the filters returned all 41 properties and retained design=new.
- Compared rendered current-mode text before and after on ten routes: unchanged.
- Separate correctness/accessibility/security/data-loss review and Ponytail/React
  cleanup review found no blocking issue. Removed the unused Events overline CSS;
  added no dependencies, client state, schema or shared-data mutations.
- The added DLF Crest apartment check exposed three existing public-Blob image
  failures caused by this computer’s NAT64 resolution and Next’s private-IP guard.
  Cached the same public originals in ignored local media and changed only those
  three local fixture Media prefixes, using the established local-review procedure.
  Shared objects, property selections and image security checks were unchanged.
  Confirmed the facade and both remaining gallery photos load in the browser.
  This is review-machine data, not a release change.

