# Page-by-page copy and image re-audit — September 24, 2026

The user's second comparison found that “supported design pass complete” was too
broad: the Thank-you page omitted the boxed checkmark and rewrote several ordinary
text lines alongside its necessary delivery disclaimer. A page can pass layout and
navigation tests without matching the design's copy or visual details. This audit
supersedes any blanket implication of literal text/image parity in the earlier
[implementation review](designer-handoff-implementation-2026-09-24.md).

The later [CMS reconciliation](design-cms-reconciliation-2026-09-24.md), authorized
by the user after this audit, resolves the editorial-copy and separate Long Stays
items below. This table preserves what the audit originally found.

Source: `/Users/akshay/Downloads/design_handoff_ahuja_residences/pages/`.
Compared rendered text and image references across all twelve templates and local
new-mode pages. Included content below the initial viewport and collapsed biography/
FAQ content; extracting only `innerText` at the top of a page misses content-visibility
sections. Compared complete documents, not just their titles and introductory text.
Live CMS data, current capability limits and prior product decisions explain
remaining differences, but those differences are still recorded as differences.
Current-mode content is outside this port and must remain unchanged.

## Corrections made in this re-audit

- **Thank-you:** restored the supplied 56px bordered checkmark, its 28px heading gap,
  “Thank you for getting in touch.”, “What happens next”, the first two step headings
  and descriptions, and “Central reservations can help with anything else.” Paired
  Japanese copy carries the same meaning. The tick is decorative, not an input.
- **Dining and Events:** restored the supplied direct email link using the existing
  contact source. These are ordinary email handoffs; they do not require a new form
  backend or a new content field. Phone selectors no longer depend on being the last
  contact link, so adding email does not change their styling or verification.
- **Thank-you delivery boundary:** retained the explicit online-enquiries-not-connected
  notice instead of “Your message has reached our guest relations team”. There is
  still no generated reference, unverified one-working-day promise, or query-derived
  guest identity. Generic headings and decoration no longer get omitted merely
  because the delivery integration is unfinished.

## Actual page-by-page differences

| Page and comparison | Copy: match and remaining difference | Pictures and visual details |
| --- | --- | --- |
| [Home design](http://localhost:3100/home.dc.html) / [local](http://localhost:3000/?design=new) | Hero sentence and eight-city line, story, press quotes, supported editorial headings and dining copy match. Search says **Search**, not **Check availability**, because dates filter stays and do not query inventory. Monthly-rate action and guest counter remain deferred. Property teasers use CMS summaries. “What to expect” qualifies portfolio-wide kitchen/staff/amenity claims; the prototype's 100-person event limit remains omitted. | The AIR facade is the same photograph; visually compared both desktop heroes. Press artwork and editorial tiles use complete optimized supplied masters. Homepage property cards use their existing new-design CMS image selections. The 60px/400 hero typography follows the written system, differing from the sample's 80px/light override. |
| [All Stays design](http://localhost:3100/all-stays.dc.html) / [local](http://localhost:3000/blogs/search-listing/?design=new) | **Not a literal copy match.** Prototype defaults to “11 stays in Gurugram” and sample August dates/2 adults; local initially shows all **41 published stays**, real filters and selected dates. Card names, city labels and descriptions come from CMS. “Check availability”/“Request a monthly rate” become **View Property**. Prototype Sort/amenity controls and the quote strip are absent. Existing empty-state heading and Clear the filters match. | Cards use published listing photographs, which can differ from the prototype's selection/order. The three prototype photography placeholders are not copied; the app uses existing property photos. This is distinct from a broken-image loading issue. |
| [Property design](http://localhost:3100/property.dc.html) / [local HAYs](http://localhost:3000/hotels/hays-air-by-ahuja-residences/?design=new) | **CMS body differs.** Prototype has a short rewritten overview and three room cards; the current HAYs record has its published overview/key facts but no structured room records. Its actual facts include the 38-room breakdown, but that is not a verified room-selection contract. Local has **22 photos and 15 amenities**, not the prototype's 9 and 21. Current provider booking handoff remains. Missing Google review/policy data is not fabricated. | Full published gallery stays authoritative; it includes the supplied HAYs sources but uses CMS order. The rooftop pool is not reassigned to a “suite” merely because prototype data labels it that way. Gallery contain behavior preserves the complete photograph. |
| [Dining design](http://localhost:3100/restaurants.dc.html) / [local](http://localhost:3000/food-beverages/?design=new) | Café description, locations heading/summary, cuisine/dietary labels, supported Asagao prose and Get in touch copy match. Omits the two-restaurant/public-access generalization, 58-seat claim, same-day confirmation and reservations-hours promise. Venue identities/addresses/hours retain their verified source. The email link was an omission and is now restored. | Three fixed dining photos match supplied masters through existing optimized derivatives. No new replacement dining photograph was supplied in this handoff. |
| [Events design](http://localhost:3100/events.dc.html) / [local](http://localhost:3000/restaurants-banquet/?design=new) | Four event-type headings/descriptions and supported contact sentence match. Intro omits conflicting “ten venues” and dedicated-coordinator promise. Capacity rows/names follow existing structured venue data: e.g. source's 580/400 sq ft overrides and “Sky Pavilion, rooftop” are not authoritative replacements. Email link restored; unapproved WhatsApp handling remains absent. | Three supplied photographs are mapped. The larger supplied conference master is used; the banquet master remains limited to its supplied resolution. Detail venue galleries retain CMS media. |
| [Long Stays design](http://localhost:3100/long-stays.dc.html) / [local Managed Housing](http://localhost:3000/managed-housing/?design=new) | **Largest intentional composition/copy gap; not a match.** Design describes personal month-plus stays, relocation, medical/family stays, individual quotation and three-step follow-up. Local route still describes company-dedicated Managed Housing and its existing contact flow. Resolving whether to create a distinct long-stay product/route or replace this page remains a product decision in ROADMAP.md. | Local retains the verified corporate-housing photographs. The four broader Long Stays photos are reference assets, not missing optimized files. Choosing them would accompany that product/composition decision. |
| [Gurugram design](http://localhost:3100/destination-gurugram.dc.html) / [local](http://localhost:3000/gurugram/?design=new) | Supported short/long-stay editorial sentences match. Local says **26 published properties**, not 11. It omits unverified four-neighbourhood and proximity claims, uses CMS card descriptions, and retains supported event data. Monthly-rate CTA remains deferred. | Same supplied Mayfield atrium hero. Inventory/listing images follow published CMS selections rather than the prototype's eleven-card subset and placeholders. |
| [Story design](http://localhost:3100/story.dc.html) / [local](http://localhost:3000/about-us/?design=new) | Five narrative paragraphs match. Sister Companies is on **Team**, following the recorded September 13 decision; it is not missing from the application. Written-system section labels differ in typography from conflicting sample overrides. | Same supplied historical 900×600 photograph, optimized without upscaling. |
| [Team design](http://localhost:3100/team.dc.html) / [local](http://localhost:3000/our-team/?design=new) | Introduction, six biographies and sixteen leadership roles match, including the new-mode punctuation/role adjustments. Know more/Less is inline. Extra Sister Companies content is the approved relocation from Story. Ahuja Rentals uses a supported contact action until its external destination is resolved. | All **22 portrait URLs match exactly**. Both raw reference lists were compared, including portraits outside the initial viewport. |
| [Help design](http://localhost:3100/help.dc.html) / [local](http://localhost:3000/faqs/?design=new) | **FAQ copy is not a literal match.** Local retains **19 published CMS FAQs**, while the prototype shows twelve rewritten questions/answers. Booking/cancellation/pet/prepayment/GST policy wording must be reconciled with the content owner, not silently rewritten to a visual mock-up. Five quick links describe implemented destinations. All ten contact numbers match numerically except the already recorded Ahmedabad conflict: design **+91 99108 09659**, current directory **+91 78389 47410**. Formatting/order also differs. | Neither main composition requires photography. Phone displays may group digits differently while retaining the same number; this is not a missing contact. |
| [Blog design](http://localhost:3100/news.dc.html) / [local](http://localhost:3000/blogs/?design=new) | Title, introduction and action wording match. Article titles/excerpts and full dates come from CMS; four first-page excerpts differ from the sample truncation/text. Topic/month filters remain deferred to P2. The archive contains 53 posts rather than a fixed nine-card mock-up. | Nine first-page cover identities map to the same original articles; local filenames differ because they are imported/optimized assets. **16:9 contain** is intentional so printed artwork is not cut by the sample's 3:2 cover crop. Older-image loading is tracked separately from image selection. |
| [Thank-you design](http://localhost:3100/thank-you.dc.html) / [local](http://localhost:3000/thank-you/?design=new) | Ordinary title/step/contact copy is now restored, as listed above. The delivery notice remains explicitly different. No fake reference or response-time guarantee. Topic parameters do not prove a prior submission or select a delivered receipt. | Restored bordered decorative checkmark. No photograph in either new main composition. Old photographic thank-you page remains available on its clean URL. |

## Shared header/footer

Supported labels and logo sources remain in place. Destinations navigation is still
omitted per the earlier V1 decision. WhatsApp, Manage Booking and missing legal/
governance destinations are not represented as working actions. Footer “Managed
Housing” names the implemented product instead of promising a broader Extended Stays
flow; company links use actual local/contact destinations. Language flags and the
review toolbar are application additions. The new footer reserves room for the
comparison toolbar and accommodates enlarged text. These are disclosed differences,
not pixel-identical header/footer claims.

## Asset identity and local loading

Rehashed all **51** handoff uploads against the earlier pack: **51/51 byte-identical**,
with no additions/replacements. The complete placement inventory is in the
[supplied-image audit](supplied-image-audit-2026-09-14.md#every-uploaded-image).
That inventory distinguishes active artwork from unplaced screenshots/alternates.
This check establishes source identity; it does not mean every CMS card uses the
same photograph as the prototype or that every remote image has loaded.

The pre-existing local repair procedure copies approved public originals into ignored
`media/` storage and changes only local fixture storage pointers. It preserves source
bytes, shared Blob objects, property/post relationships and image-request security.
The local repair cached and decoded 77 originals (76 initially and one additional
AIR room photograph found during the gallery checks), checking their image type,
byte size against the Media record and native image decoding before changing the
local `prefix`/`url`. The previous local data cache was retained outside the repo
before starting the refreshed preview. The strict Blog check subsequently passed
all 53 covers in each language; the former forty-cover failure is resolved locally.
All 22 HAYs and 17 AIR full-size gallery images also decoded with contain fitting.
No image source or property/post relationship was replaced to achieve these passes.

The broader scan covered 147 main-image elements across the twelve comparison pages
and Meetings/Banquets. The 145 displayed images decoded. The two apparent failures
were the same legacy contact photograph, explicitly `display:none` in the new mode;
native lazy loading correctly left it unloaded. A follow-up check of Meetings,
Banquets and AIR decoded all 22 displayed images, separately identifying eight hidden
elements (the two contact images and six room-gallery thumbnails). Hidden thumbnails
must be tested through the room gallery rather than counted as broken visible images.
Opening all three AIR room galleries with the keyboard and advancing through their
nine full-size photos passed decoding and contain-fit checks; Escape returned focus
to each room's gallery control.

## Review boundaries

The corrections above affect only new-mode components/strings. Current content,
booking behavior, shared CMS records and public image relationships are unchanged.
No new dependency, generic content override map, speculative CMS field or form
submission was introduced. Pending factual/product decisions remain in
[ROADMAP.md](../ROADMAP.md); this audit makes their visible impact explicit rather
than calling the whole site a literal match.


## Verification of this correction

- Production build passed with 176 tests, TypeScript, 208 messages, 1,646 paired
  content values and 177 route identities. The first cold-cache build exceeded
  local PostgreSQL's connection limit; rerunning with four local build workers
  (`CIRCLE_NODE_TOTAL=5`, supported by the installed Next version) passed without
  altering repository build configuration or database limits.
- The retained Dining, Events and Thank-you browser checks passed in English and
  Japanese at their desktop/mobile boundaries and 200% text. They cover the new
  email destinations, existing phone links, local navigation, the restored tick/title,
  and unchanged behavior for fake receipt/name/topic/success query parameters.
- Inspected the corrected Thank-you page at 1024px and 390px. The boxed tick and
  ordinary copy are present; the explicit delivery notice remains visible.
- Lint and whitespace checks passed. Review separated copy/layout correctness,
  keyboard/phone/email accessibility and no-false-receipt behavior from complexity.
  Existing content getters and CSS suffice; no new abstractions or dependencies.
- No live enquiry, email or booking was submitted. All edits remain uncommitted.
