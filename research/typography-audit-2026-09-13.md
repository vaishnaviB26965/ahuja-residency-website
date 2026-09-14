# Typography audit — 2026-09-13

The redesign uses the intended **Newsreader display / Archivo body** pairing, but
it does not yet reproduce the supplied typography consistently. The largest
fixes are the desktop navigation and dropdown treatment, inherited property/form
styles, inconsistent shared contact headings, and several page-specific size
changes. Replacing the font families globally would miss these problems.

The findings below preserve the pre-fix audit baseline. The user subsequently
authorized all typography fixes; implementation and verification are recorded at
the end of this document. CMS content, booking behavior and routes are unchanged.

## Evidence and scope

- Worktree baseline: `507d74ce72060b7e5bf44b8683b6a718f039d467`; initially clean.
- Reference root: `/Users/akshay/Downloads/AR preliminary designs/`. Reviewed the
  13 standalone page/shell compositions, their shared `site.css`, and the larger
  redesign board as supporting reference. The board is not a separate route.
- Source inventory: [declared typography](typography-audit-2026-09-13/source-inventory.json)
  covers 14 design HTML files, 18 stylesheets (including reference `site.css`),
  and typography-bearing lines in 80 application components. It records source
  declarations, not the resolved cascade; conditional current/new styles are both
  included so inherited styles can be traced. Source hashes identify this snapshot.
- Browser: Chrome on macOS; deployed review site
  `https://ahuja-residences-website.vercel.app`, explicit `?design=new`.
  Measured 30 English URLs at 1440px and 390px widths, plus three Japanese mobile
  pages: 63 page/viewport observations. Measurements include family, size, weight,
  line height and tracking for headings, paragraphs, actions, form controls,
  summaries, statistics and footer text. Reviewed the mobile homepage and open
  navigation visually. Current-mode homepage separately resolved to Jost/Marcellus.
- All 63 observations had document width equal to viewport width. This establishes
  absence of page-level horizontal overflow in these observations, **not** a full
  text-clipping, browser-zoom, accessibility, or all-CMS-record guarantee.
- Reference comparison is against the supplied HTML/CSS declarations. Opening the
  local reference HTML in the browser was blocked by browser URL policy; no
  workaround was attempted. This audit does not claim pixel-for-pixel comparison
  of both rendered sites or prove which physical font file paints every glyph.
- Repeated content is audited through its shared template; not every property,
  article, locale, filter result, pagination page, or future CMS record was opened.
  There is no standalone design for most secondary routes, so those findings are
  explicitly recommendations, not invented exact-design requirements.
- Project-memory tools were unavailable in this session. Repository research and
  current source provided the prior-decision context. Durable findings are kept
  here; remaining delivery work belongs to `ROADMAP.md`.

Sizes below are CSS pixels at the normal 16px root size. “Desktop/mobile” means
1440px/390px viewport. Where the reference has no explicit line height or weight,
its inherited/default value is not presented as an exact measured target.

## Fix first: shared typography and hierarchy

| ID | Finding | Current → target / action | Evidence / implementation owner |
| --- | --- | --- | --- |
| T01 | Desktop navigation is heavier | Archivo 13.5px **500 → 400**; preserve `.05em` tracking. | Reference `SiteHeader.dc.html:19` inherits body 400; [site-new-shell.css](../src/app/(frontend)/[locale]/_components/site-new-shell.css), desktop nav rule. |
| T02 | Dropdown titles use a different family and scale | Current single-line Archivo **13px**; reference `.mega-title` is **Newsreader 15.5px / 1.2** with Archivo **11.5px / 1.45** descriptions. Restore title typography for supported links; descriptions are a separate content/composition task and must use verified copy. | Reference `SiteHeader.dc.html:22` and `site.css` mega rules; [SiteHeaderNew.tsx](../src/app/(frontend)/[locale]/_components/SiteHeaderNew.tsx), `.site-header-new-panel a`. |
| T03 | Language picker inherits the display font | Current EN/JA uses Newsreader **15px** through `font-display`. Reference desktop EN inherits Archivo **11.5px**; mobile utility text is **13px**. Give the new shell its own sans treatment while retaining usable targets and current-mode styling. | Reference `SiteHeader.dc.html:13,73`; [LanguageSwitcher.tsx](../src/app/(frontend)/[locale]/_components/LanguageSwitcher.tsx). |
| T04 | Reference smoothing is absent | Reference body sets `-webkit-font-smoothing: antialiased`; application does not. Match it inside new mode and visually compare on Mac. This is a platform-specific rendering difference, not proof that it explains every perceived weight difference. | Reference `site.css:6`; [design-fonts.css](../src/app/design-fonts.css), [globals.css](../src/app/globals.css). |
| T05 | All Stays result title is oversized | **46/30 → 36/26** using `clamp(26px,3vw,36px)`. Current uses the generic 30–46 scale. Keep hotel/category landing-page titles distinct until deliberately harmonized. | Reference `all-stays.dc.html:78`; [all-stays-new.css](../src/app/(frontend)/[locale]/blogs/search-listing/_components/all-stays-new.css), `.all-stays-results-heading h1`; live confirmed. |
| T06 | Property room headings exceed their parent heading on mobile | Room names **27.2px → 22px**. On mobile their H2 is 24px, so current H3 is larger. Room descriptions/specifications are **16px / inherited 1.5 → 13.5px / 1.6** for equivalent short specifications. Keep long descriptions readable; do not shrink all prose indiscriminately. | Reference `property.dc.html:61–62`; [PropertyDetailContent.tsx](../src/app/(frontend)/[locale]/_components/property/PropertyDetailContent.tsx) and [property-new.css](../src/app/(frontend)/[locale]/_components/property/property-new.css). Live room-name size confirmed. |
| T07 | Additional property detail headings retain the old 27.2px scale | No exact design block for this retained content. Recommend 21–22px H3, below the 24–30px section H2; preserve semantic levels and CMS content. | Same property owners; live “About AIR…” and “Premium Suites…” are 27.2px at both widths. |
| T08 | Shared contact CTA is not typographically migrated | Current shared heading **36/26px, 400, 1.22, capitalized**. Dedicated new contact sections use approximately **38/26–28px, 300, 1.12**. Use an explicit new-mode heading treatment; remove forced capitalization. Existing 18px helper / 24px bold phone also needs alignment with the relevant page's contact pattern. | [SectionHeading.tsx](../src/app/(frontend)/[locale]/_components/SectionHeading.tsx), [ContactCTA.tsx](../src/app/(frontend)/[locale]/_components/ContactCTA.tsx), [contact-cta-new.css](../src/app/(frontend)/[locale]/_components/contact-cta-new.css). Confirmed on Contact, Gallery, Testimonials, Hospitality and Partner pages. |
| T09 | Contact Submit label uses serif type | Current **Newsreader 14px, 400**. Recommend existing Archivo **13px, 600, .08em** action treatment. Preserve the form's disabled/unimplemented state. | [ContactEnquiryForm.tsx](../src/app/(frontend)/[locale]/contact-us/ContactEnquiryForm.tsx); live confirmed; no dedicated Contact design, so target is a consistency recommendation. |
| T10 | Mobile statistics are too small relative to supplied design | Homepage labels **9px → reference 11px**; retain 600 and `.16em`. Resolve layout through spacing/wrapping rather than shrinking text. | Reference `home.dc.html:75–77`; [home-new.css](../src/app/(frontend)/[locale]/_components/home/home-new.css), mobile `.home-new-story-summary dt`; live confirmed. |
| T11 | Status pages invert or crowd the heading hierarchy | Thank You H2 **60/32px**, H1 **46/30px**. Booking status H2 **40/32px**, H1 **46/30px**. Recommend status heading **26–38px, 300**, with mobile H2 below the title; actions currently 16px should use the shared 13px action treatment. | [thank-you/page.tsx](../src/app/(frontend)/[locale]/thank-you/page.tsx), [booking-confirmation/page.tsx](../src/app/(frontend)/[locale]/booking-confirmation/page.tsx). No supplied status-page reference; consistency recommendation, live confirmed. |

## Page-specific exact differences and adaptations

These are the remaining meaningful differences after the shared fixes. Restore
explicit targets unless the existing composition or mobile usability justifies a
recorded exception. An HTML mobile width that is broken is not a requirement to
reproduce that breakage.

| Area | Current | Supplied direction | Fix / classification |
| --- | --- | --- | --- |
| Home stay-type card titles | 22–28px | 24–28px (`home:101,107`) | Restore 24px minimum. |
| Home managed-housing section title | 30–46px, 1.1, −.015em | 28–42px, 1.12 (`home:116`) | Stop sharing the larger 30–46 rule with this section; restore its size and line height. |
| Home “Choose how…” tracking | −.015em | −.01em (`home:96`) | Restore its reference tracking. Other headings without explicit tracking should not silently inherit the same negative value. |
| Home “More about us” | 13px, .08em | 12.5px, .09em (`home:79`) | Small fidelity correction. |
| Home managed CTA | 13px | 13.5px (`home:121`) | Small fidelity correction. |
| Home property-card action tracking | Shared action .08em | .06em (`home:134` and repeats) | Keep card links distinct from solid buttons. |
| Home “For companies” label | .18em, 600 | .2em; no explicit weight (`home:115`) | Restore tracking; review inherited weight before changing it. Stay-type eyebrows also currently force 600 where reference does not. |
| All Stays mobile selects | 16px | 20px (`all-stays:24`) | Explicit responsive reduction. Review for readability; retain only if needed for verified long values. Homepage selects similarly reduce 20→18px. |
| Listing/property type badges | Listing 11px, 600; property eyebrow uppercase/.06em | Listing 11px with .14em but no explicit weight; property type 13px with no transform (`all-stays:85`, `property:40`) | Review weight/case rather than globally uppercasing all metadata. |
| Property breadcrumb / photo-count label | 12px | 12.5px (`property:27,35`) | Minor correction. Measure inner count label, not the surrounding button's inherited 16px. |
| Property booking dates | 16px Newsreader; inherits **1.47px letter spacing** from the 10.5px/.14em label | 17px Newsreader; reference spacing is on a sibling label span (`property:120–121`) | Restore 17px and explicitly reset input tracking/case; keep spaced uppercase labels separate from values. |
| Property primary booking action | 13px | 13.5px (`property:129`) | Minor correction. Enquiry controls additionally retain generic 14px labels and 16px button type; harmonize without changing behavior. |
| Property FAQ | Archivo 16px/600 question; 16px/28px answer | No FAQ in property reference; site FAQ pattern uses Newsreader 17–20px/400, answer Archivo 14.5px/1.75 | Consistency recommendation; use the shared FAQ type roles where appropriate. |
| Restaurants location-section heading | 26–38px | 21–27px, 1.2 (`restaurants:63`) | Restore the subordinate section scale instead of the same size as Café Breeze. |
| Restaurants contact/hero actions | Generic 13px | Reference hero/contact 13.5px; feature buttons 13px | Preserve role-specific distinction where an equivalent action exists. Omitted table-booking flow is not a typography bug. |
| Events H1 | 46/36px, −.015em | 46/30px, −.01em (`events:28`) | Restore mobile minimum and tracking; remove 36px override unless justified. |
| Events section H2 | 38/28px | 38/26px (`events:42,52,61`) | Restore mobile minimum. |
| Events table text | 14px, headers .12em; group labels .1em | 14.5px, headers/groups .14em (`events:55–56`) | Restore scale/tracking; keep wide tables scrollable rather than shrinking them further. |
| Events main action | 13px | 13.5px (`events:31`) | Minor correction. |
| About Story H1 | 46/32px, −.015em | 46/30px, −.01em (`story:27`) | Restore minimum and tracking. |
| About section H2 | 38/28px, −.015em | Story 38/26px, −.01em; Team 38/26px (`story:57`, `team:33,87`) | Align supported equivalent sections; do not reintroduce a separate Team route. |
| About story overlines | 11px | 12px (`story:31,46`) | Split story overline from 11px team roles. |
| About sister-company links | 12px, uppercase | 13.5px, sentence case (`story:61–63`) | Restore link treatment for equivalent supported links. |
| About “Explore all stays” action | 12px, .08em | 12.5px, .06em (`story:51`) | Small correction where equivalent action is used. |
| Team LinkedIn links | 12px/600, no tracking | 12px/600, .08em (`team:49,95`, repeated) | Restore tracking. Names/roles already match their 20–24px / 19px / 13px scales. |
| Help H1 | 46/32px, −.015em | 46/30px, −.01em (`help:25`) | Restore minimum/tracking. |
| Help FAQ section H2 | 38/28px | 38/26px (`help:50`) | Restore minimum; question/answer sizes themselves already match. |
| Help reservation labels | 11px/600 | 10.5px, no explicit weight (`help:40,43,45`) | Small fidelity decision; avoid sacrificing readability solely for a half-pixel difference. |
| Help phone / email | Phone 28–36px, 300; email 15px | Phone 26–36px, inherited 400; email 14px (`help:41–42`) | Align phone minimum/weight and email size. |
| Gurugram H1 | 60/36px, −.015em | 60/34px, −.02em (`destination-gurugram:26`) | Restore mobile minimum/tracking. |
| Gurugram property section H2 | 38/30px | 38/26px (`destination-gurugram:49`) | Restore mobile minimum. |
| Gurugram final CTA heading | 36/28px | 36/24px (`destination-gurugram:64`) | Restore minimum or explicitly retain a larger accessible adaptation. |
| Gurugram final actions | 12px primary / 13px secondary | Both 13.5px (`destination-gurugram:65`) | Restore reference action sizes. |
| Managed Housing hero | 60/42.9px; desktop clamp 38/4.7vw/60; line 1.04 | Long Stays 34/4.6vw/60, line 1.05 (`long-stays:23`) | Composition adaptation: current page is company housing, not the reference monthly-stay flow. Review 42.9px mobile size; don't silently treat it as an exact 34px requirement. |
| Managed Housing lede / H2 / inputs | Lede 17–20px/1.55; H2 28–40px; inputs 17px | Long Stays lede 15–17px/1.7; H2 26–38px; inputs 19px | Review together as an adaptation. Preserve supported enquiry fields and disabled submission; don't add reference-only booking behavior. |
| Blogs card metadata | 11.5px, line-height 1 | 11.5px, no explicit line height (`news:53`) | Size/weight/tracking match; tight leading is an implementation choice worth relaxing if metadata wraps. Do not claim an exact reference line height. |

Reference shorthand above is the corresponding `.dc.html` file in the reference
root. All source locations and typography declarations are in the inventory.

## Secondary routes without dedicated designs

These should inherit a deliberate family pattern, not be described as exact
matches to nonexistent mockups.

| Family | Audit outcome / recommended follow-up | Owner |
| --- | --- | --- |
| Hotel / serviced-apartment listings and city-filtered variants | Cards match All Stays title/location/summary scales. Their landing H1 is 32–46px versus search results 30–46px. Decide whether this distinction is intended after T05; share card corrections across all variants. | `PropertyListingsNew`, `PropertyListingCardNew` |
| Hotel / apartment details | Same `PropertyPageNew` typography contract. Apply T06–T07 and booking/FAQ adjustments once; validate long apartment names and optional sections after fixes. | `PropertyPageNew`, `PropertyDetailContent`, action-card forms |
| Blog/News archives, pagination, related cards | 19–22px/400 card headings, 14px/1.7 summaries and 13.5px/600 read links match the reference. Preserve these; shared-shell fixes still apply. | `PostListingCardNew`, `PageIntroNew` |
| Blog/News articles | Deliberate 32–56px H1; 26–34px H2; 21–26px H3; 15.5–17px body / 1.8. Good internal scale. Rich text supports bold/italic but font setup requests normal styles only: inventory actual italic use before deciding whether to load real italic faces. Synthetic italics are a review item, not a demonstrated site-wide rendering failure. | `PostDetailNew`, `PostContent`, both frontend layouts |
| Café Breeze, Asagao, Meetings, Banquets | Pattern H1 30–46px, major H2 28–38px, feature H2 26–34px. Preserve readable prose. Asagao's location-band H2 is 32–52px, larger than page H1 at both sampled widths: review as an intentional display section or reduce to section scale. | `pattern-page-new.css`, detail-page components |
| New Delhi and Pune event destinations | Main patterns are consistent; New Delhi retained property-group H2 30–40px is larger than the usual section 28–38px. Harmonize or record the exception. | `EventLocationPage`, `pattern-page-new.css` |
| Hospitality Services / Partner | Primary headings are migrated. Shared ending CTA still needs T08. Hospitality's “Operational across Delhi NCR” remains Newsreader 22px; review as copy/label rather than assume all paragraphs should be serif. Contact names/numbers at 18px are not automatically defects. | `ServiceLead`, `ServiceFeature`, `ContactCTA`, page owners |
| Contact | T08–T09. Section headings remain 400 and line-height 1; supporting instructions are Newsreader 18px, whereas body/instructions elsewhere are Archivo. Corporate office block retains 20–24px body and 28–32px company name. Recommend body 15–17px/1.7–1.8, display only for intended headings/phone emphasis. | `contact-us/page.tsx`, `ContactEnquiryForm` |
| Gallery | Page title matches; 14px tab labels are a reasonable UI variant. Gallery's screen-reader-only H2 is excluded from visual mismatch findings. Shared ending CTA needs T08. Lightbox text should be checked after shared action/caption rules are changed. | `GalleryTabs`, gallery viewer, `ContactCTA` |
| Testimonials | Main title matches. Intro section uses old 26–36px/400 `SectionHeading`; quotes 20px/300 and names 18px/500 differ from the homepage's prose quote / 12.5px attribution. Decide a deliberate testimonial-page pattern; fix shared heading consistency first. | `testimonials/page.tsx`, `SectionHeading` |
| Thank You / Booking Confirmation | T11; booking explanation is 16–18px versus usual 15.5–17px. Keep clear status copy; no need to reduce readable body text simply to enforce one number. | Respective page files |
| Whistleblower policy | 30–46px title, 26–34px/300 H2 and 15.5–17px/1.8 prose are coherent. Shared shell changes only. | `whistleblower-new.css` |
| Web Stories archive | Cards are fixed 24px/300, versus Blog cards 19–22px/400. Recommend matching the editorial card scale if a common archive appearance is intended; this is not a reference-proven defect. | `WebStoryArchive.tsx` |
| Individual Web Stories | Separate AMP/canvas presentation with CMS-owned fonts, size, line height and letter spacing. Do not apply guest-site Archivo/Newsreader changes to these records. | `src/cms/web-story-html.ts`, `web-story-data.ts` |
| Careers | Redirects to Zoho Recruit; no local page typography to repair. External booking providers, CMS admin and third-party widgets are outside the supplied guest-site design. | `careers/page.tsx` |
| Japanese | Existing approved hybrid remains: Newsreader for Latin, Shippori Mincho 400 for Japanese display, system Gothic body. CSS requests 300 in several display blocks even though Japanese face is 400; this does not establish that Japanese glyphs actually render 300. Keep the agreed font-transfer tradeoff. Check mixed-script wrapping after scale fixes; do not bulk-replace Japanese fonts. | `design-fonts.css`, locale layout, previous typography research |

## Measured title sizes by page

| URL path (`?design=new`) | Desktop H1 | Mobile H1 |
| --- | ---: | ---: |
| `/` | 80 | 38 |
| `/blogs/search-listing/` | 46 | 30 |
| `/hotels/air-by-ahuja-residences/` | 56 | 32 |
| `/food-beverages/` | 60 | 34 |
| `/restaurants-banquet/` | 46 | 36 |
| `/managed-housing/` | 60 | 42.9 |
| `/about-us/` | 46 | 32 |
| `/faqs/` | 46 | 32 |
| `/gurugram/` | 60 | 36 |
| `/blogs/` | 46 | 30 |
| `/contact-us/` | 46 | 30 |
| `/our-gallery/` | 46 | 30 |
| `/testimonials/` | 46 | 30 |
| `/thank-you/` | 46 | 30 |
| `/booking-confirmation/` | 46 | 30 |
| `/whistleblower-policy/` | 46 | 30 |
| `/cafe-breeze/` | 46 | 30 |
| `/asagao/` | 46 | 30 |
| `/meetings/` | 46 | 30 |
| `/banquets/` | 46 | 30 |
| `/new-delhi/` | 46 | 30 |
| `/pune/` | 46 | 30 |
| `/hospitality-services/` | 46 | 30 |
| `/partner-with-us/` | 46 | 30 |
| `/hotels/` | 46 | 32 |
| `/service-apartments/` | 46 | 32 |
| `/blogs/news/` | 46 | 30 |
| `/blogs/page/2/` | 46 | 30 |
| `/blogs/luxury-living-defined-explore-premier-apartment-rentals-ahmedabad/` | 56 | 32 |
| `/web-stories/` | 46 | 30 |

All English titles above request Newsreader 300. Japanese mobile observations:
home 38px/400, About 32px/300, AIR property 32px/300 CSS requests, with Shippori
Mincho in the family stack. These are computed declarations, not per-glyph font
inspection.

## What already matches

- Home hero: 38–80px/300, 1.03 line height, −.015em; body 15–17px/1.6.
- Home story body 15–17.5px/1.8, statistics numerals 24–34px/300, press excerpts
  15px/1.65, expectation cards 21px/400 and 14.5px/1.65, review copy 15.5px/1.7,
  FAQ questions 17–20px and answers 14.5px/1.75.
- Property H1 32–56px/300 and major section scale 24–30px/400; overview
  16px/1.75 and amenity labels 15px.
- Restaurants hero 34–60px/300 and main feature headings 26–38px/300; location
  names 16.5px/500 are intentionally **Archivo**, as in the design.
- About editorial lede 20–27px/300 and primary prose 15.5–17px/1.85; Team name
  and role sizes; Help routing cards 22px/400 and 14.5px/1.65.
- Blog title 30–46px/300, card titles 19–22px/400, excerpts 14px/1.7 and read links
  13.5px/600; footer phone 22px Newsreader, address/email 13px Archivo, links 13.5px.
- Newsreader optical-sizing axis is configured. Current mode deliberately keeps
  Jost/Marcellus; that is a review-mode contract, not a missing migration.

## Recommended implementation order and verification

1. Fix shared shell T01–T04, shared heading/contact T08–T09 and card/action roles.
   Scope to `design=new`; keep current mode and AMP stories unchanged.
2. Fix property hierarchy, All Stays scale and 9px mobile labels (T05–T07, T10).
3. Apply page-specific reference values above. Review Managed Housing and secondary
   route adaptations as explicit choices rather than normalizing every heading.
4. Resolve status-page and archive consistency (T11 and secondary-route table).
5. Recheck the changed typography at 390, 768 and 1440px, plus 320px/reflow and
   200% text enlargement. Inspect long property names, action wrapping, table text,
   expanded FAQs, desktop dropdowns, mobile drawer, enquiry state, gallery captions,
   article lists/tables/emphasis and mixed Japanese/Latin text. Check actual font
   loading/fallback behavior and a side-by-side reference render when available.

The audit does not assert WCAG conformance from font sizes or lack of overflow.
No application build/tests were needed for this documentation-only change. Audit
artifact structure, source links, counts and `git diff --check` are the applicable
verification. This paragraph describes audit-stage verification; see the implementation results
below for subsequent application checks.


## Implementation resolution — 2026-09-13

All T01–T11 styling corrections and the page-specific changes above are implemented
in the opt-in new design. Shared navigation, language controls, action labels,
contact headings and Mac font smoothing now follow the supplied type roles.
Property subheadings are 22px, search titles 26–36px, mobile statistics 11px,
booking dates 17px without inherited label tracking, and enquiry values 16px.
The page owners carry the reference-specific sizes, weight, tracking and line
height; primary body copy remains readable instead of being indiscriminately reduced.

Resolved consistency choices for pages without standalone references:

- Hotel/category landing titles use 30–46px; search results use 26–36px.
- Managed Housing follows its supplied 34–60px hero and 26–38px sections.
- Property FAQs use the site's Newsreader question / Archivo answer treatment.
- Contact instructions use Archivo body type; status H2s use 26–38px.
- Testimonials use the homepage's 15.5px prose and 12.5px attribution pattern.
- Web Stories archive cards use the editorial 19–22px/400 scale.
- Asagao location and New Delhi property-group headings use 26–38px.
- Hospitality's operational-location copy uses body type.
- Real normal and italic Archivo/Newsreader faces are requested in both guest
  layouts, supporting existing rich-text emphasis without relying on synthetic italics.
- Japanese font selection, current-mode Jost/Marcellus, AMP story typography and
  readable booking-status body sizes remain as previously agreed.

Verification on the local development preview:

- Lint, TypeScript, all 173 tests, locale audit and route audit passed.
- All 30 English routes in the baseline table were revisited at 390 and 1440px;
  all had document width equal to viewport width and rendered their page headings.
- Home, search, AIR property, events, managed housing and contact also fit at
  320 and 768px. Japanese home, About and AIR property fit at 390px.
- Computed property subheadings, FAQ type, booking/enquiry values and dropdown
  title declarations match the corrected values. Mobile navigation and homepage
  were visually reviewed; the property FAQ was expanded. Search's 20px mobile
  selects fit their two-column layout in the sampled default state.
- The clean-URL homepage still computes Jost body and Marcellus display fonts.
- Sampled console messages were browser-extension warnings/errors; no application
  rendering failure was observed in these page checks.

Verification limits: no deployment was performed. The browser
could not expose iterable physical font-face data, so computed families and rendered
appearance are evidence, not per-glyph font-file confirmation. A 200% text-enlargement
review, exhaustive interactive/content-state clipping review and rendered side-by-side
reference comparison remain part of final design approval. This is not a WCAG
conformance claim. The source inventory intentionally remains the pre-fix snapshot.


## Pre-merge code review — 2026-09-14

Reviewed the complete changeset for CSS scope/cascade, current-mode preservation,
semantic markup, accessibility regressions, font-loading cost, security and data
writes. Corrected a Help-page cascade bug: the phone's 400 weight had leaked into
its shared heading rule, while a later phone rule retained the old 28px minimum.
Headings retain 300; only the phone uses 400, a 26–36px scale and normal tracking.
Browser computation confirmed heading weight 300 and phone weight 400 with normal
tracking after the fix. No remaining blocking code-review findings. No CMS, route,
booking, authentication or persistence behavior is changed.

Production build passed, including all 173 tests, locale/route audits, TypeScript
and page generation. The initial build lacked DATABASE_URL in the local production
configuration; the successful retry explicitly used the existing loopback-only
local database and local Payload secret without changing environment files.
Earlier lint/type checks and the final whitespace check also passed.
