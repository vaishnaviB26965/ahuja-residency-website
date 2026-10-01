# Designer handoff implementation review — September 24, 2026

## Scope

Implemented the supported portions of the September 24 designer handoff against
baseline commit `6b67cde`. The baseline preserves the earlier reconciliation work;
this implementation is recorded separately from that baseline. The source assessment
and asset comparison are in the [handoff audit](designer-handoff-audit-2026-09-24.md).
Outstanding approvals and integration work belong to [ROADMAP.md](../ROADMAP.md).

## Reviewable changes

1. **System and editorial presentation:** added a shared token layer scoped to
   `?design=new`, retained the self-hosted Newsreader/Archivo fonts and Japanese
   fallback, mapped existing new-mode styles to the tokens, and applied weight-400
   headings. Removed superseded Home/Dining overlines and aligned supported labels
   and the restaurant CTA. Existing image sources and complete-logo/Blog-artwork
   sizing remain in place; the new pack contains no replacement photography.
2. **Navigation:** moved the new header's collapse boundary to 1180px, retained
   the utility bar down to 860px and smaller logos below 560px, and used native
   mobile accordions inside the existing accessible dialog. Book actions use the
   implemented local stay search. Footer layout retains its separate 1100px boundary.
3. **Team and Help:** inline Know more/Less biographies reuse the existing roster;
   current-mode profile dialogs remain. Help's direct contacts reuse the existing
   contact directory, with seven apartment contacts plus hotel and event teams.
4. **Property:** title-level booking/enquiry and telephone actions reuse current
   booking configuration and central reservations. Amenities show eight unique
   entries initially, expand into groups and collapse without duplicated lists.
   Verified location and review links remain.
5. **Thank-you:** adopted the supplied layout with truthful contact guidance.
   The page does not claim an enquiry was delivered or invent a reference, name or
   response-time promise. Current-mode presentation remains unchanged.

## Deliberate differences and unresolved inputs

- Written typography rules take precedence over inconsistent sample overrides:
  hero maximum 60px/weight 400, section maximum 38px and plain-title maximum 46px.
  These choices remain part of the visual approval, not a claim of pixel identity.
- Muted small text uses `#5e6670` on cream (approximately 5.29:1) because the supplied
  `#737b85` is approximately 3.90:1. The homepage search shadow was removed per the
  written shadow rule. Keyboard focus and reduced-motion behavior are preserved.
- Sister Companies stays on Team per the September 13 decision. Deferred navigation,
  Blog filters, placeholder prices and unsupported forms are not made functional by
  the handoff. Their existing roadmap gates still apply.
- Ahmedabad retains the existing contact-source number pending owner confirmation;
  the handoff's conflicting replacement and the office landline remain tracked in
  the roadmap. No contact records, CMS schemas or shared data were changed.
- Existing booking providers and contact paths remain authoritative. A delivered
  enquiry receipt requires a real submission contract and verified success.

## Verification and cleanup

- `pnpm lint`, `pnpm typecheck` and `git diff --check` passed.
  The pre-commit rerun also passed lint, type checks and the complete 48-page browser
  regression with interaction checks against the production preview.
- `pnpm build` passed using the existing local fixture database: 176 tests,
  205 translated messages, 1,629 paired content values, 177 route identities and
  327 generated pages. No shared database writes or deployment were performed.
- `node scripts/check-design-system.mjs http://localhost:3000` passed: 12 pages
  × English/Japanese × 390px/1440px (48 page checks), checking titles, heading
  weight, token activation, horizontal overflow and browser errors. Additional
  checks cover navigation boundaries, accordion/Escape/focus return, biography
  expansion, unique amenities, booking anchor, contact links, untrusted confirmation
  query parameters, enlarged text, reduced motion and current-design isolation.
- Rendered spot-checks covered Home, press logos, mobile navigation, Team, Help,
  Property and Thank-you, with supplied and existing production references inspected
  at comparable viewports. This is not an exhaustive pixel or external-provider audit.
- The built preview passed the Story/Team separation, locale redirects, legacy
  anchor and sitemap check in `scripts/check-about-routes.mjs`. Final browser checks
  against the built preview also passed at 1181, 1180, 1101, 1100, 861, 860, 560 and
  320px, covering header/footer boundaries, menu/Escape, overflow and amenities.
- Correctness, security, accessibility and data-loss review found no blocking issue
  in the supported change. Complexity review removed unused tokens, obsolete overline
  styles and the new Team's copied dialog content. No dependencies or speculative
  CMS controls were added. The browser regression script is retained for these flows.
- Live bookings, email delivery and telephone calls were not submitted. Content
  approvals, original photography limitations and final visual acceptance remain
  the roadmap's open work.

## Compare the pages

The designer preview serves the unmodified handoff `pages` directory on port 3100;
the application preview runs on port 3000. Both links require these local servers.
The [supplied Design System](http://localhost:3100/Design%20System.dc.html) is the
visual reference; [design-system.css](../src/app/design-system.css) is the scoped
application implementation.

| Page | Designer | Local new design |
| --- | --- | --- |
| Home | [Design](http://localhost:3100/home.dc.html) | [Local](http://localhost:3000/?design=new) |
| All Stays | [Design](http://localhost:3100/all-stays.dc.html) | [Local](http://localhost:3000/blogs/search-listing/?design=new) |
| Property | [Design](http://localhost:3100/property.dc.html) | [Local HAYs AIR](http://localhost:3000/hotels/hays-air-by-ahuja-residences/?design=new) |
| Dining | [Design](http://localhost:3100/restaurants.dc.html) | [Local](http://localhost:3000/food-beverages/?design=new) |
| Events | [Design](http://localhost:3100/events.dc.html) | [Local](http://localhost:3000/restaurants-banquet/?design=new) |
| Long Stays | [Design](http://localhost:3100/long-stays.dc.html) | [Local](http://localhost:3000/managed-housing/?design=new) |
| Gurugram | [Design](http://localhost:3100/destination-gurugram.dc.html) | [Local](http://localhost:3000/gurugram/?design=new) |
| Story | [Design](http://localhost:3100/story.dc.html) | [Local](http://localhost:3000/about-us/?design=new) |
| Team | [Design](http://localhost:3100/team.dc.html) | [Local](http://localhost:3000/our-team/?design=new) |
| Help | [Design](http://localhost:3100/help.dc.html) | [Local](http://localhost:3000/faqs/?design=new) |
| Blog | [Design](http://localhost:3100/news.dc.html) | [Local](http://localhost:3000/blogs/?design=new) |
| Thank-you | [Design](http://localhost:3100/thank-you.dc.html) | [Local](http://localhost:3000/thank-you/?design=new) |

Use `/ja/` before the application path for the Japanese counterpart. Clean URLs
retain the original experience; the review toolbar also provides Current/New.

## All Stays follow-up

A separate slice after `87ffd9b` aligns the supported result presentation with
`all-stays.dc.html`: the heading now shows the real count and selected city, with
a localized, UTC-formatted date range alongside it when valid dates are selected.
The result column uses the supplied 1180px maximum, left alignment, 30/60px vertical
padding and 26px image-to-copy gap. Obsolete fixed-title translation keys were removed.

Search fields stack at 1100px and use one column below 560px. Because guest controls
are deferred, Destination spans the tablet row above the two date fields. Type links
have 44px tap targets and wrap instead of requiring horizontal scrolling. New-mode
listing images now request an appropriate source width through the existing 860px
card breakpoint; this shared correction also benefits Hotel/Apartment new-mode lists.
At an 800px viewport, the inspected 736px-wide image requested the 750px source.

The retained `scripts/check-all-stays.mjs` browser check passed in English/Japanese:
320/800/1440px layouts, count headings, search submission, city/date retention through
type filtering, empty/reset states, actual property-link navigation, invalid-date
feedback and clean-URL isolation. Dates are seeded through the route because this
browser tool did not reliably fill native segmented date inputs; native date editing
and other browser engines remain outside this check. Desktop/mobile design and
production references were inspected, along with local mobile/tablet results.
Lint, type checks, locale/route audits and the production build passed, including
all 176 tests. The built preview also rendered the filtered result heading and dates
without horizontal overflow or browser errors.

No CMS records, prices, guest controls, filtering rules or booking contracts changed.
Counts and property copy continue to come from published CMS data, so they can differ
from prototype records. Correctness/accessibility/security review and a separate
complexity pass found no blocking issue. This slice adds no dependency, new client
state or abstraction; outstanding product/content decisions remain in the roadmap.

## Home follow-up

The page-specific finish pass found that the September 24 Dining tile uses
“See the restaurants” as its heading and “View Restaurants” as its link. The earlier
port had retained “Discover Dining” and placed the new heading in the link instead.
This slice corrects both English and Japanese and removes forced uppercase from
the design's underlined text links, while retaining uppercase button treatment.
Underlines and image-hover transitions follow the supplied interaction rules.

The search form now follows the 1100/560px responsive boundaries, with Destination
above paired date fields on tablet because the unimplemented guest control is
omitted. New-mode carousel and editorial image source sizes follow their actual
860/1100px layout boundaries. Property cards keep CMS content, show three-line
summary previews and align their detail links along the bottom of each row.

At 320px with 200% text, the former fixed image-tile height clipped the Dining and
Events copy. Tiles now grow with their content; long words wrap, statistics reflow,
and the managed-housing button and carousel controls remain within the viewport.
The same check found the shared new footer email and review toolbar needed wrapping;
those fixes are limited to the new design. Removed the managed-heading offset left
behind by the deleted overline and the superseded property-link hover rule.

The retained design-system browser check now covers Home's 3/2/1 carousel counts,
next-page controls and search layout at 1440/1100/1000/861/860/560/320px, Dining copy,
text-link case, keyboard FAQ expansion, and actual text containment at 320px/200%
in both languages. Its interaction checks passed, including current-design isolation.
The 48-page language/viewport sweep also passed before these targeted refinements;
that broad sweep is not proof of every page's final design fidelity. Desktop/mobile
reference inspection and section-level visual checks supplement the assertions.

An actual Home search for Delhi reached the local new-mode results with six stays,
and the Dining tile reached the local new-mode Dining page. No enquiry or booking
was submitted. Lint, TypeScript and the production build passed; the build ran all
176 Node tests, the locale/route audits and generated 327 pages. Correctness,
accessibility, security/data-loss and complexity reviews found no blocking issue;
the slice adds no dependencies, CMS records or client-side state.
The built preview also passed English/Japanese Home copy and 320px/200% text
containment checks after fonts/layout settled, plus clean-URL Home isolation.

The written 60px/400 hero and 38px section-title rules remain the chosen resolution
of contradictory sample overrides. Source approval for review excerpts, the final
Dining replacement image, shared-CMS image publication, monthly-rate flow and
unsupported guest/sticky-booking controls remain tracked in the roadmap. No new
claims, records, prices, provider behavior or shared-data writes are introduced.

## Property follow-up

Compared `pages/property.dc.html` with HAYs AIR at desktop/mobile sizes and inspected
the existing production page. The supported template now keeps the booking panel
below the gallery instead of covering its photo-count control, allows the title to
use the available width, and places the city directly beneath it. The full breadcrumb
remains visible on mobile. Gallery/main layout changes at 860px; narrow columns and
200% text reflow booking inputs, enquiry fieldsets and buttons without hidden overflow.
Room cards put their image first when stacked and use a side-by-side layout only
when their content column has enough room. This avoids copying the prototype's
cramped tablet room rows.

The new gallery uses the supplied View all photos wording, image-hover treatment,
published focal points and correct responsive image sizes. Arrow keys now navigate
its existing native dialog, with Escape and focus return retained. Room image sizes
also reflect their new layout, correcting visibly soft tablet previews. Expanded
amenities use columns of groups and single-column lists within them; the collapsed
eight-item view remains deduplicated. Removed superseded amenity selectors and the
unused photo-count translation key.

Restored the closing photo/action section with the property's existing final hero
image and the implemented booking/enquiry anchor. It does not offer a monthly quote,
select a room, display prices, or imply the disabled enquiry preview delivers messages.
Published content remains authoritative: HAYs AIR currently has no room records,
whereas AIR has three; the prototype's extra room facts are not copied into either.

The retained `scripts/check-property-design.mjs` covers English/Japanese, gallery/main
layout at 1440/1000/861/860/560/390/320px, clear gallery controls, actual gallery clicks,
arrow keys, Escape/focus return, amenities expansion/collapse, closing booking anchor,
enquiry state, room galleries, FAQ keyboard toggling, and 320px/200% containment for
HAYs AIR, AIR and DLF Crest. Clean-URL Property isolation is checked separately.
Visual checks include desktop/mobile galleries, room rows, the closing photograph
and enlarged enquiry content. Booking-provider submission and message delivery are
outside this check; no guest data or CMS records were written.

Media limit: the HAYs AIR shared Blob object
`dsc01334-copy-scaled-7c7dff9656-55fZRj9RDuZYti1R8xPKLmoxp5JNjD.jpeg`
and AIR hero object `copy-of-16-scaled-9c5966a959-1-JHGYe2bYMo24wwq9KGzIVD1xsAPdh8.webp`
were blocked by the local Next image optimizer because this machine resolved their host
through a NAT64 address flagged as private. The new closing band uses the published
hero image; existing gallery records remain intact. This is not a claim that every
shared photo loads on this local network: HAYs AIR's closing image decoded, while AIR's
closing image remains affected. The preview did not have local CMS release writes
enabled, so no fixture records were altered to replace shared URLs. The deployment-network
check and existing photography/content approvals remain in the roadmap; no image
security bypass was added.

Lint, TypeScript, `git diff --check` and the production build passed (176 tests,
208 messages, 1,628 content values, 177 route identities, 327 generated pages).
The complete Property interaction check passed against the built preview in both
languages. Correctness/accessibility and security/data-loss review found no blocking
code issue; complexity cleanup removed superseded styling and translation content.
No dependency, speculative CMS field, new booking state or shared-data write was added.

## Dining follow-up

Compared `pages/restaurants.dc.html` with the local Dining page and the production
reference at 1440px and 390px. The three optimized local editorial photographs already
match the supplied artwork. The Café Breeze image now has an alt description tied
to that artwork rather than a different CMS card image; both feature images request
sources appropriate to their 860px layout boundary.

Added the supplied Cuisine and Dietary rows in English/Japanese, using information
already present in the Café Breeze description/menu. Location cards now use published
property names and addresses without repeating venue summaries. Their existing local
detail links remain, with 44px targets. Asagao keeps the target's Hours/Address table;
its extra cuisine/bar/event rows remain available on the existing detail page rather
than being repeated here. Removed obsolete line-clamping, the redundant nested venue
condition and unused image resolution from the fixed-artwork presentation.

Removed the inconsistent wide-screen content cap and the old Asagao heading offset;
sections now share the supplied page gutters. Enlarged-text inspection found that
the hero's hidden overflow could crop its heading without making the document scroll.
The heading/copy now wrap within the available width, and action labels have room to
grow vertically.

The retained design-system interaction check passed: Dining at
1600/1440/861/860/560/320px in English/Japanese, three loaded photographs, detail-row
composition, restaurant/central-reservations telephone destinations, link target sizes,
320px/200% containment, and actual Café Breeze/Contact navigation preserving `design=new`.
The existing Home, navigation, amenities, biography, Help and Thank-you interaction
checks also passed. Clean Dining URLs retain the original composition.

No reservation modal, guest-data submission, daily response promise, exhaustive
two-restaurant claim or unapproved 58-seat claim was added. The existing phone-only
reservation decision and hours/address/cuisine/translation approvals remain in the
roadmap. Published CMS data, the current design and restaurant detail content are
unchanged. Correctness/accessibility, security/data-loss and complexity reviews found
no blocking issue in this slice; no dependency, client state or CMS field was added.

Lint, TypeScript, `git diff --check` and the production build passed (176 tests,
208 messages, 1,633 paired content values, 177 route identities, 327 generated pages).
The built Dining preview also passed detail-row, all-three-photo loading and 320px/200%
text checks in both languages. Telephone calls and guest submissions were not made.


## Events follow-up

Compared `pages/events.dc.html`, the local combined Events page and the production
reference at 1440px and 390px. The three fixed gallery photographs still match the
supplied artwork; corrected their source-size hints to the actual 3/2/1-column
breakpoints so tablet layouts can request sufficient resolution. The 704px banquet
master remains the supplied resolution limit, tracked in the roadmap.

The capacity heading and Venue/Area labels now match the supplied editorial copy in
new mode, with paired Japanese content. Removed the legacy column-width constraints
from that variant and aligned its heading gap, cell spacing and row typography with
the handoff. Existing table semantics, published-venue filtering, row values and
clean-URL labels/proportions remain unchanged. The source's additional area values
are still unapproved and were not substituted for unknown values in the shared data.

Fixed overflow at 320px with 200% text: headings and contact/proposal labels now wrap,
buttons grow vertically, and only the capacity region scrolls horizontally. Text
links and event-category links have at least 44px target height. Removed unused
paragraph rules and excess whitespace. Existing category detail links are preserved,
which makes the cards taller than the non-interactive prototype cards.

The retained design-system browser check covers Events in English/Japanese at
1440/1101/1100/861/860/560/320px, all three loaded photographs, the ten capacity rows,
telephone destinations, enlarged-text containment, the capacities anchor and actual
keyboard scrolling, all four category-link clicks and the local Contact Us link.
The shared table on the clean Meetings route keeps its original labels, column group
and identical capacity rows; the clean combined Events composition stays separate. No telephone
call, enquiry submission or CMS write was made.

Existing venue-count, capacity/area and service-claim approvals and the unresolved
enquiry-delivery contract remain in ROADMAP.md. The current phone/Contact Us handoff
is preserved. Category destination pages open successfully, but their shared Blob
photos can hit the same local NAT64/private-address optimizer restriction recorded
under Property above. The combined page's three fixed local images load; this does
not establish that every detail-page photo loads on this network.

Correctness/accessibility, security/data-loss and complexity reviews found no
blocking code issue in the supported slice. No dependency, client-side state,
replacement inventory or new form was introduced.


Lint, TypeScript, `git diff --check` and the final production build passed (176 tests,
208 messages, 1,636 paired content values, 177 route identities, 327 generated pages).
The shared interaction suite passed before the final table-spacing adjustment;
Events checks were rerun against the final built preview and passed in both languages,
including comparison of capacity rows with the clean Meetings table. One rebuild
encountered exhausted local database connections from stopped preview processes;
terminating those stale processes resolved it without data or configuration changes.


## Long Stays / Managed Housing follow-up

Compared `pages/long-stays.dc.html`, the local Managed Housing variant and production
at 1440px and 390px. The existing scope gate remains material: the prototype offers
individual monthly stays and a selected-property section, whereas the current route
is for company-dedicated housing. This pass preserves the existing paired corporate
copy and imagery, five-field disabled enquiry preview, local Contact Us links and
Central Reservations handoff. It does not adopt unapproved guest segments, universal
inclusions, featured-property recommendations, quote delivery or WhatsApp behavior.

Aligned the supported presentation with the supplied system: the hero uses the
34–60px display scale without the old 12-character width cap, sections share the page
gutters, the contact panel has the target's top-aligned 1:1.15 columns, and two-column
layouts stack at 860px. Image source-size hints follow that boundary. Corrected the
new hero alt text to describe the visible dining area rather than a lounge; the
current route's text and imagery are unchanged.

Fixed a contact-description selector that could not match its rendered paragraph.
Headings, buttons and telephone text now wrap at 320px with 200% text; the fieldset
and inputs can shrink to their available width. The disabled button occupies its
own row and can grow vertically. Phone targets have at least 44px height. Removed
an unused color variable and superseded narrow-screen padding rules. No dependency,
client state, CMS field or data write was introduced.

The retained design-system browser check covers both languages at
1440/1000/861/860/560/390/320px, actual rendered field columns, both decoded photos,
all telephone destinations, the five disabled fields and non-submitting button,
keyboard activation of both Contact Us links, 320px/200% containment, and clean-URL
isolation. Telephone calls and guest submissions are not made. The five-field
contract deliberately differs from the designer's proposed monthly-quote form.

Correctness/accessibility and security/data-loss review retain the disabled submission
boundary and verified local links. Complexity review removes stale CSS without adding
another form implementation. Product/content and enquiry-delivery approvals remain in
ROADMAP.md; supported visual refinement is not approval of the broader Long Stays product.


Lint, TypeScript, `git diff --check` and the production build passed (176 tests,
208 messages, 1,637 paired content values, 177 route identities, 327 generated pages).
The page-specific checks passed again against the built preview in English/Japanese;
visual review included the desktop hero/contact panel, mobile content and enlarged
form, and Japanese contact panel. No browser runtime errors were reported in the
inspected built page.


## Gurugram follow-up

Compared `pages/destination-gurugram.dc.html`, the combined local destination and the
production event-location page at 1440px and 390px. The hero had selected Mayfield's
old homepage/listing restaurant photograph. It now uses the published Mayfield
primary gallery image, the exact atrium photograph specified by the handoff and
already used by the homepage's Managed Housing tile. The existing cached property
query supplies it; no CMS record was written, fixed duplicate image created, or
arbitrary first-property fallback retained. If Mayfield is unpublished or lacks an
image, the hero remains a readable solid background.

Property cards use the CMS redesign image when present and their published listing
image otherwise. The count heading follows the design's wording with the actual
localized inventory count rather than the prototype's eleven-property claim.
All 26 published properties and five event groups remain. Property cards now follow
the 3/2/1 layout at 1100/860px, 28px gaps, 200–260px image frames, wrapping names/type
labels, and full-width action rules. Actions align within each row; three-line CMS
summary previews remain. Image source-size hints track their rendered layout.

The introduction uses the supplied equal-column grid. Headings, category labels,
event content and CTA buttons now wrap within 320px at 200% text. Link targets were
expanded, and the breadcrumb explicitly marks the current page. Removed the mobile
rule that reversed property name/type order and redundant first-property hero
selection. No dependency, new interaction state, booking promise, price, neighbourhood
claim, fallback record or guest-data write was added.

The design-system browser check preserves local query/locale state while testing
property and event links, both city-filtered search links, Contact Us, Managed Housing
and the Home breadcrumb. Responsive verification includes
1440/1101/1100/861/860/560/390/320px, scrolling every deferred property card into view
before checking 320px/200% containment. Clean, explicit-current and unknown review
values retain the event-location page. Runtime media decoding is reported separately
from link navigation; successful page navigation does not assert every destination
page's shared gallery media loads.

The first desktop capture briefly showed the current header before its existing
client-side variant switch settled. Waiting for the new header confirmed the correct
stable shell; the shared initial-render transition remains follow-up work. Current
City/Property and Venue data are preserved. The existing route/area/distance/action
approval gate remains in ROADMAP.md. An actually empty CMS was not created or written
for this check; empty-inventory and absent-hero handling were inspected in the component.


The development browser run decoded all 32 Gurugram-page images in each language and
activated all 26 property cards plus all five event-group links with the keyboard.
Both filtered-search actions, Contact Us, Managed Housing and Home navigation passed.
The Japanese Home link correctly resolves to `/ja?design=new`; an initial check
expected `/ja/?design=new` and was corrected after confirming the live destination.
Current/unknown isolation checks then passed in both languages. HTTP checks confirmed
200 responses, clean locale canonicals and `noindex, nofollow` on review responses.
Some galleries on property/detail destinations still encounter the previously recorded
local shared-Blob optimizer restriction; the 32-image result concerns Gurugram itself.

Correctness/accessibility and security/data-loss review found no blocking issue in
this supported page change. Complexity review reused the existing published-property
query and removed the old arbitrary hero fallback rather than adding media copies or
another CMS schema. Content/route approval and the shared initial-header transition
remain explicitly tracked.


Lint, TypeScript, `git diff --check` and the final production build passed (176 tests,
208 messages, 1,637 paired content values, 177 route identities, 327 generated pages).
The built preview decoded all 32 images in each language and passed inventory,
breakpoint and enlarged-text checks. Final mobile visual review caught a right-aligned
properties heading caused by the stacked header; its alignment was corrected and the
final built layout check passed in both languages. The retained regression check now
asserts the mobile heading's left alignment. No browser runtime error appeared in the
inspected built page; the shared initial-header loading transition remains open.


## Story follow-up

Compared `pages/story.dc.html`, the local Story variant and the current production
About page at 1440px and 390px. All five English narrative paragraphs exactly match
the rendered handoff. The existing optimized historical photograph uses the same
900×600 supplied master; it was not replaced or upscaled. Its source-size hints now
follow the 860px figure breakpoint.

Aligned the opening paragraph gap, section spacing, figure-to-section spacing and
mobile page gutters with the supplied layout. Removed narrow-screen title/image
spacing overrides and a duplicate label rule. Section labels retain the written
system's 13.5px sentence-case treatment and accessible muted color, rather than the
HTML sample's conflicting 20px display label. Sister Companies remains on Team per
the existing September 13 decision; this pass does not move that content back to Story.

The Explore All Stays button now has a 44px minimum target, content-sensitive height,
responsive horizontal padding and a maximum width tied to its text column. This fixes
its spill at 320px/200% without clipping its label. Story copy can wrap long words.
All changes are confined to new-mode Story selectors; Team styling and clean About
content/anchors retain their existing behavior. No new dependency, client state,
content assertion, asset or CMS write was introduced.

The retained browser check covers English/Japanese at
1440/1000/861/860/672/560/390/320px, figure/section columns and matching gutters, loaded
photography/caption, 320px/200% text containment, keyboard activation of Explore All
Stays, old new-mode `#our_team` navigation to Team and clean About's original team
anchor. An initial development navigation exceeded the browser's wait while All Stays
compiled; the request subsequently returned 200, so verification continues against
the production build instead of classifying that timeout as a broken link.

Correctness/accessibility, security/data-loss and complexity review preserve local
navigation, the existing legacy fragment handler and the Story/Team boundary. Archival
rights/caption and historical factual approvals remain in ROADMAP.md. This visual pass
does not independently verify those business claims.


The final development preview passed the retained Story browser checks in both
languages and the separate Story/Team route, redirect, legacy-anchor and sitemap
checks. A final 320px/200% screenshot confirms the button wraps at word boundaries
and remains inside its text column. Lint and `git diff --check` passed. The first
production attempt passed 176 tests, the 208-message/1,637-value locale audit,
177-route audit, compilation and TypeScript; widespread static-generation timeouts
then failed the build during severe local machine load. No application timeouts,
worker limits or network protections were relaxed to hide that failure.

The unchanged production-build retry passed: compilation in 7.8 seconds, TypeScript
in 4 seconds and all 327 pages generated. The earlier passing prebuild tests/audits
were not repeated. The built preview then passed both the complete retained Story
browser block and the Story/Team HTTP route check in English/Japanese. This resolves
the transient build-verification limit; content approvals and the shared initial
header transition remain open. The Story refinement is uncommitted for review.


## Team follow-up

Compared the supplied `pages/team.dc.html` and opt-in `/our-team/` at desktop and
mobile widths. All 22 portrait sources and alt labels, six complete biographies and
16 leadership role labels match the rendered handoff. Corrected the Chairperson
label, abbreviated/punctuated leadership roles and visible LinkedIn label only in
new mode. Paired English/Japanese role overrides live on the existing people records;
current-mode role labels and profile dialogs remain unchanged. No portraits or
people were replaced or added.

Aligned leadership grid gaps and section spacing, retained consistent system gutters,
and corrected portrait source-size hints to the actual 1100/780px breakpoints.
The mobile leadership grid retains two columns at normal text sizes and can become
one column when enlarged text requires it. Director cards now allow their grid width
to shrink: breakpoint testing found off-screen content-visibility cards could retain
a wider intrinsic size after resizing. Names and descriptions wrap within their
columns; contact and biography actions accommodate enlarged labels. Inline biography
and LinkedIn controls retain visible keyboard focus and at least 44px target height.

The retained browser block checks both languages at
1440/1101/1100/781/780/672/390/320px, decodes all 22 portraits, expands/collapses all six
biographies with Enter/Space, checks 320px/200% content containment, follows Contact Us,
and confirms current-mode Team redirects to the original About anchor. These checks
passed on the development preview. Exact portrait/biography/role comparison to the
handoff passed separately. The two supported sister-company destinations returned
HTTP 200; no phone call, guest form or booking was submitted. The existing Ahuja
Rentals destination and people/factual approval gates remain in ROADMAP.md.

Correctness/accessibility review preserves independent expansion state, unique
ARIA-controlled paragraph IDs, full biography text and descriptive profile link
labels. Security/data-loss review found no new external destination, data write,
unsafe rendering or client-supplied content. Complexity review removed redundant
narrow gutter overrides and reused existing content/components with no new dependency,
CMS schema or state abstraction. Sister Companies stays on Team per the prior decision.


The final production build passed all 176 tests, TypeScript, 208 translated messages,
1,646 paired content values, 177 route identities and 327 generated pages. The locale
audit first caught an untranslated new LinkedIn action label; the Japanese action
now reads “LinkedInで見る” and the final audit passes. Lint and `git diff --check`
also passed. On the built preview, the complete Team and Story browser blocks and
Story/Team route/redirect/sitemap checks passed in both languages. Native keyboard
activation of each supported sister-company link reached the expected external site.
Profile link sources were checked against the supplied content; LinkedIn account
access and profile content were not authenticated or independently verified. No
browser runtime errors appeared on the inspected Team page. The slice is uncommitted.


## Help follow-up

Compared `pages/help.dc.html` with `/faqs/?design=new` at 1440px and 390px. Corrected
the quick-route grid to 3/2/1 columns at the supplied 1100/860px boundaries, the FAQ
columns to stack at 860px, the mobile FAQ/team gaps, directory column gaps, route
spacing and shared page gutters. Direct-contact names use the supplied ink color;
FAQ signs keep their specified size and do not shrink beside long questions.
Contact CTA padding and long-word wrapping prevent content from clipping at enlarged
text sizes. Removed redundant mobile overrides rather than layering new exceptions.

The rendered handoff allows several FAQ answers to remain open. Removed the new-mode
exclusive details group to match that behavior using native HTML; no JavaScript state
or new component was added. Clean FAQ disclosures keep their original behavior.
All 19 CMS FAQs (13 Hotel & Suites, six Service Apartments) and their structured-data
answers remain intact, including current published wording. This intentionally retains
more verified records than the prototype's 12 selected/rewritten answers. Editorial
wording/operating-policy corrections belong to the CMS approval gate, not a frontend
replacement list. Existing contact values and directory order remain sourced from
paired Contact data; conflicts with prototype phone numbers remain gated. No new
hours, booking-change, WhatsApp, quote or language-support claims were introduced.

The retained browser check passed in English/Japanese at
1440/1101/1100/861/860/672/390/320px. It opens and closes all 19 FAQs with Enter/Space,
verifies simultaneous open states and exact FAQPage JSON-LD/visible-answer equality,
checks every heading/answer/link at 320px and 200% text, validates telephone/email
labels against their targets, follows the five quick routes plus Contact Us, and
compares all FAQs across clean/current/unknown/duplicate-design fallbacks. The directory
contains all seven apartment contacts. A visual 200% check confirms the formerly
spilling URL in a CMS answer wraps within its column. No browser runtime errors
appeared in the inspected page. Telephone/email links were inspected without placing
calls or sending messages.

Correctness/accessibility review keeps native disclosure semantics and focus outlines,
shared data/structured answers and local route behavior. Security/data-loss review
found no new external endpoint, data write or rendering path; CMS/contacts remain
read-only. Complexity review removes exclusive-group markup and obsolete narrow-screen
CSS, without adding dependencies or a disclosure abstraction. Existing unsupported
actions, contact conflicts and FAQ policy approval remain owned by ROADMAP.md.

The final production build passed 176 tests, TypeScript, 208 messages, 1,646 paired
content values, 177 route identities and 327 generated pages. Lint and
`git diff --check` passed. The complete Help browser block also passed against the
built preview in both languages. HTTP checks confirmed 200 responses, review noindex
and clean locale canonicals. The Help slice remains uncommitted for review.


## Blog follow-up

Compared `pages/news.dc.html` with `/blogs/?design=new` at desktop/mobile sizes.
Aligned the title band's vertical padding and 640px text measure with the handoff,
using a short archive-only stylesheet so other pages using PageIntroNew keep their
own composition. Pagination actions now remain within their column at 320px/200%
text. Testing page two exposed long title words overflowing cards; the shared new-mode
card now allows wrapping, including its related-article use. No source image, post,
publication timestamp or excerpt was rewritten.

Retained the explicitly approved complete 16:9 artwork containment from the September
14 image audit instead of reinstating the prototype's cropped 3:2 frames. The CMS
archive and full publication dates remain authoritative. Topic/month filters remain
deferred to P2 by the September 13 decision; no inferred categories, fake filters or
frontend editorial records were added. Article links and pagination stay local and
preserve locale and the design review query.

The expanded retained browser check exercises all six archive pages per language,
checks unique records and date labels, attempts every card image, verifies 200% text
and pagination containment, clicks both pagination directions and representative
image/title/Read more article entries, and compares clean/current/unknown/duplicate
fallbacks. Image failures are collected until the end, then fail the check explicitly
so navigation verification can proceed without hiding broken artwork.

The first run found the previously recorded local shared-Blob optimizer limitation
on older posts starting on page two: the storage hostname resolved through NAT64 to
`64:ff9b::36b1:ba`, which Next rejects as a private image address. First-page artwork
loads. This is a real local verification limit; no DNS/SSRF protection or CMS media
record was changed to make the audit pass. Detailed final results follow below.

Correctness/accessibility review preserves full titles, descriptive image links,
semantic dates, keyboard focus, local route handling and the current-design branch.
Security/data-loss review found no new input or write path. Complexity review keeps
seven lines of archive-specific CSS and reuses the existing intro/card components;
no new dependency, CMS field, client state or compatibility wrapper was introduced.


Both-language archive runs reached all six pages and 53 distinct posts, with all
layout, dates, forward/back pagination, representative image/title/Read more keyboard
navigation and current-design isolation checks passing. The full browser command
correctly exits nonzero for image coverage: 13 artworks decoded in each language and
40 did not. The same 40 posts failed in both languages, starting with the fifth card
on page two. These affected article paths are listed here so this limit is auditable:

- `/blogs/4-reasons-to-incorporate-corporate-hospitality-in-your-workplaces-at-pune/`
- `/blogs/5-benefits-of-choosing-serviced-apartment-operators-for-owner-rental-properties/`
- `/blogs/9-reasons-to-rethink-your-search-for-party-venues-in-gurgaon/`
- `/blogs/a-luxurious-romantic-hotel-gateway-curated-guide-for-romance/`
- `/blogs/beat-the-heat-hosting-the-perfect-summer-wedding-at-a-banquet-in-delhi/`
- `/blogs/boutique-hotels-privacy-delhi-ncr-designed-for-privacycomfort-security/`
- `/blogs/business-excellence-redefined-top-hotel-near-huda-city-center-in-gurgaon/`
- `/blogs/business-hotels-in-gurgaon-offering-wellness-workspace-comfort/`
- `/blogs/conscious-living-the-new-differentiation-for-travellers-in-gurgaon/`
- `/blogs/discover-business-comfort-like-no-other-at-ar-suites-klj-square/`
- `/blogs/earth-day-2026-why-sustainability-hospitality-is-the-core-of-our-luxury-experience/`
- `/blogs/eat-sing-play-repeat-your-guide-to-the-best-weekend-getaways-near-delhi/`
- `/blogs/everything-you-need-to-know-about-corporate-housing-in-gurgaon/`
- `/blogs/experience-modern-hospitality-comfort-and-luxury-with-ahuja-residences/`
- `/blogs/gurgaon-bar-and-restaurant-guide-where-happy-hours-turn-into-great-evenings/`
- `/blogs/how-luxury-service-apartments-in-delhi-make-your-winter-stay-comfortable/`
- `/blogs/how-to-make-solo-trips-for-women-in-india-safe-and-unforgettable/`
- `/blogs/luxury-serviced-apartments-in-gurgaon-for-work-family-and-every-day-living/`
- `/blogs/luxury-suite-accommodations-gurugram-the-balance-space-safety-service/`
- `/blogs/service-apartments-in-chennai-for-rent-smart-stays-for-modern-professionals-2/`
- `/blogs/service-apartments-vs-airbnb-finding-the-right-stay-for-you/`
- `/blogs/serviced-apartments-a-win-win-for-operators-and-property-owners-in-2025/`
- `/blogs/sohna-road-apartments-for-business-travelers-space-comfort-and-cost-effective-luxury/`
- `/blogs/staycation-goals-boutique-hotels-in-delhi-ncr-worth-booking/`
- `/blogs/the-best-restaurants-in-manesar-you-need-to-try/`
- `/blogs/the-heart-of-festivity-unforgettable-moments-in-banquet-hall-celebrations/`
- `/blogs/the-rise-of-bleisure-travel-redefining-work-life-balance-in-luxury-leisure-hotels/`
- `/blogs/the-timeless-journey-of-taste-exploring-biryani-restaurants-in-delhi/`
- `/blogs/tips-to-consider-while-going-for-rental-furnished-apartments-2/`
- `/blogs/tips-to-consider-while-going-for-rental-furnished-apartments/`
- `/blogs/unwind-over-food-best-restaurants-in-manesar-for-weekend-cravings/`
- `/blogs/wedding-reception-venues-in-delhi-what-makes-the-perfect-choice/`
- `/blogs/why-boutique-hotels-in-delhi-ncr-redefine-grand-accommodations/`
- `/blogs/why-classic-service-apartments-are-the-best-choice-for-a-temporary-stay-in-gurgaon/`
- `/blogs/why-luxury-short-term-rentals-are-outperforming-hotels-in-2026/`
- `/blogs/why-service-apartment-rentals-are-the-best-choice-for-long-term-stays/`
- `/blogs/why-service-apartments-are-the-best-accommodation-choice-for-corporates/`
- `/blogs/why-serviced-apartments-are-perfect-for-family-winter-vacations/`
- `/blogs/why-your-next-hotel-stay-should-be-on-the-iconic-golf-course-road-in-gurgaon/`
- `/blogs/workation-meets-relaxation-the-best-staycation-near-delhi-for-2025/`

The final production build passed 176 tests, TypeScript, 208 messages, 1,646 paired
content values, 177 route identities and 327 generated pages. Lint and
`git diff --check` passed. Read-only HTTP checks on the built preview covered all 62
retained Blog/News article routes in both languages (124 responses): each returned
200, review noindex and the new article layout. A final mobile archive screenshot was
reviewed on the built preview with no browser runtime errors. The directly requested
source for one blocked artwork returned HTTP 200, further distinguishing this local
optimizer limitation from a missing source asset. The full image assertion remains
failing for the 40 listed artworks; this slice does not claim complete visual coverage.
The Blog refinements remain uncommitted for review.


## Thank-you follow-up

Compared `pages/thank-you.dc.html` and the local new-mode status page at 1440px and
390px. Matched the supplied 3/2/1 step grid at 1100/860px, card spacing, title tracking,
intro color, contact description/telephone sizing and emphasized contact links.
Long headings now wrap, and responsive action padding keeps Back to Home/Browse Stays
inside their column without breaking short words at 320px/200% text. Added explicit
visible keyboard focus for contact links. No image is required by this page's supplied
new composition; the existing clean-mode photographic hero remains unchanged.

Preserved the explicit not-connected enquiry notice and current call/email handoffs.
This pass omitted the prototype's success checkmark along with its delivered-message
claim, generated reference, query-derived guest name/topic, WhatsApp action and
unverified response-time promise. The later user correction identified the checkmark
and ordinary copy as independently portable; see the
[copy/image re-audit](design-copy-and-image-reaudit-2026-09-24.md) for their restoration.
Delivery assertions and unverified promises remain gated. No receipt, booking or
submission behavior was invented to fill the design.

The retained browser block passed both languages at
1440/1101/1100/861/860/390/320px, including 200% text/action containment, exact phone/email
targets and keyboard navigation to Home, All Stays and Help's direct contacts anchor.
All six supplied/unknown topic query cases combined with arbitrary name, reference
and success values leave the entire visible notice unchanged. Clean/current/unknown/
duplicate-design fallbacks keep the old page and noindex metadata. No calls, emails
or enquiry submissions were sent. The final enlarged-button screenshot was inspected;
labels wrap on word boundaries and remain fully contained.

Correctness/accessibility review preserves semantic headings, the shared contact
source, keyboard focus and locale/design-aware local routes. Security/data-loss review
confirms arbitrary query values cannot imply delivery or guest identity; this change
is CSS-only. Complexity review adds no runtime state, components, data fields or
dependencies and removes the obsolete mobile step-gap override. Replaced the older
single receipt-query assertion with the complete page block, and removed duplicate
Team/Help/Thank-you enlargement smoke checks now covered by their stronger per-page
checks. Delivery and response-time approval remains owned by ROADMAP.md.

Lint and `git diff --check` passed. Prebuild passed 176 tests, 208 messages, 1,646
paired content values and 177 route identities. The first optimized build hit the
local PostgreSQL connection limit during Web Story generation. A stale preview
process, confirmed to have no listening port and an idle local database connection,
was stopped; the unchanged optimized-build retry passed TypeScript and generated all
327 pages. No database limits, pool settings or application behavior were changed.
The complete Thank-you browser block then passed against the built preview in both
languages; HTTP checks also confirmed 200, noindex and clean canonicals. The slice
remains uncommitted. The next supported work is the shared-shell finish pass and
completion audit; previously recorded media and product/content gates remain open.


## Shared shell follow-up

Compared the shared header/footer in the unmodified `pages/story.dc.html` at
1440px and 390px, including the desktop Stay dropdown and mobile navigation.
The corresponding sources are `pages/SiteHeader.dc.html` and
`pages/SiteFooter.dc.html`; open them through a complete page to inherit the
handoff's styles. [Designer comparison](http://localhost:3100/story.dc.html) and
[local comparison](http://localhost:3000/about-us/?design=new).

Fixed the initial old-design flash recorded in the Gurugram pass. The frontend
layout now awaits Next's request connection before rendering the query-dependent
shell, and both variant switches have lost their obsolete current-design Suspense
fallbacks. Before the fix, the raw new-mode response contained both old and new
headers/footers. After the fix it contains exactly one of each, for the requested
variant, before browser hydration. Clean, explicit-current, unknown and duplicate
query values retain the current variant. No proxy header, cookie, inline bootstrap
script, new state, dependency or duplicated shell was introduced.

All rendered frontend pages already depended on the request. The build's only
rendering classification change is Careers, whose existing external 307 redirect
now runs on demand with the frontend layout instead of being prerendered. Its
location and behavior were checked. Static Web Story detail pages remain static;
the Web Stories archive already awaits search parameters before rendering its shell.
Remove the request guard together with the design-review flag at consolidation,
as tracked in ROADMAP.md.

Added review-only footer clearance so the floating Current/New toolbar cannot
cover the footer language control when scrolled to the bottom. This extra space is
intentional during comparison and is scoped to the new-design review state. It does
not change the current footer. The extended desktop/200% check also found that the
footer's fixed minimum column widths forced horizontal scrolling. Flexible minimums
now let those same four columns wrap their text while retaining the normal-size
layout; the existing tablet/mobile column changes remain intact. Existing complete-logo sizing and supported links
remain; Destinations remains omitted per September 13, and unimplemented WhatsApp,
Manage Booking, legal and governance actions remain in their existing product gates.

Verification against the built preview:

- Initial server HTML for all twelve page families in both languages, new and clean
  modes: exactly one correct header and footer, HTTP 200 and new-mode noindex.
  Explicit-current, invalid and repeated flags preserve the current header.
- All 48 page/locale/desktop-mobile smoke checks passed: headings, typography tokens,
  horizontal containment and browser runtime errors.
- Every distinct supported internal header/footer destination was activated with
  the keyboard in both languages; links retain review mode and existing section
  targets resolve. Careers was checked as a redirect without following its external
  application workflow. Phone/email actions were inspected, not submitted.
- Header breakpoints at 1181, 1180, 861, 860, 560 and 320px; mobile accordions,
  Escape/focus return, desktop resize, and 320px/200% shell containment passed.
- Footer clearance and horizontal containment passed at 1440, 1180, 860, 640, 390
  and 320px at normal and 200% text in both languages. The Web Stories archive also
  returned the correct single header in clean/new modes.
- Header and footer language switches passed in both directions; the header retains
  date filters and review mode. A test initially used an overly broad URL suffix
  that also matched the old Japanese URL; it was corrected to wait for the exact
  target URL and rerun successfully.
- The framework build passed with 176 tests, TypeScript, 208 messages, 1,646 paired
  content values, 177 route identities and 327 generated page attempts. Lint passed.
  The first implementation without the request guard failed prerender validation;
  the final request-aware implementation passed rather than suppressing that error.

Correctness/accessibility review covered initial markup, route and query isolation,
keyboard focus, drawer state, language selection and footer controls. Security and
data-loss review found no new request destination, guest submission, database write
or relaxed media protection. The separate complexity review removed two wrapper
components and their fallback markup; no additional abstraction was needed.

The initial supported finish pass covered every goal page and the shared shell;
it did not establish literal copy/image parity or final visual/launch approval.
At that point forty Blog artworks and recorded property/venue photos failed local
loading, and the successful shell/page checks above were separate from the strict
image assertion. The subsequent re-audit below repaired local fixture delivery:
all 53 Blog covers in both languages and the HAYs/AIR full-size galleries now pass.
Shared-storage delivery still needs deployment verification. Content approvals,
unsupported integrations and shared-data changes remain held in ROADMAP.md.
All finish-pass edits after the already committed All Stays slice remain uncommitted.


The later [page-by-page copy/image re-audit](design-copy-and-image-reaudit-2026-09-24.md)
supersedes any implication of complete literal design parity above. It records the
user's Thank-you correction, restored decoration/copy and Dining/Events email links,
and distinguishes CMS editorial differences from unsupported delivery claims.

## Dropdown styling follow-up — September 30, 2026

The user authorized matching dropdowns to the existing new-design direction
without separate supplied artwork. Desktop navigation, mobile submenus and the
shared language switcher now use the existing cream, navy, hairline and type tokens,
with square panels, clearer arrows and visible hover/focus states. Desktop panels
scroll within short viewports; the mobile language popup stays inside the drawer.
The language popup no longer inherits white hover text from the dark utility bar.

Single-value form selects retain their native elements, labels, values and disabled
states. Supporting browsers use CSS `base-select` for the open picker; other browsers
retain their native picker with a styled closed control. This follows the platform's
[progressive-enhancement model](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Customizable_select).
Forced-colors mode restores native appearance. Search and listing filters continue
to use their existing local routes and preserve `design=new`.

Verification: lint, TypeScript and diff checks passed. Chromium interaction checks
covered city search submission, hotel filtering with mouse and keyboard, navigation
panels and keyboard focus, language hover/link targets, English/Japanese drawers at
320/390/960/1180px, Escape/focus return, disabled enquiry controls, forced colors and
current-design isolation. Rendered desktop/mobile open states were inspected.
The release build also passed: 198 tests, 226 translated messages, 1,638 paired
content values, 178 route identities and 329 generated pages. Local verification
used the existing loopback database and two build workers to stay within its
connection limit; no hosted environment values or database settings were changed.
Safari/Firefox and assistive-technology testing remain part of launch verification;
their native picker appearance is an intentional fallback, not custom-style parity.

Cleanup found no new content, assets, routes, dependencies, CMS changes or enabled
enquiry integrations. The changes remain within the opt-in review variant. Final
visual acceptance and removal of that variant remain in the roadmap.
