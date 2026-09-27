# WordPress functionality audit — 2026-09-26

Read-only inspection of authenticated WordPress configuration and public journeys,
compared with the current local source. No WordPress settings were saved, forms
submitted, applications uploaded, messages sent or individual guest/applicant
records opened. Local documentation is the only output changed by this audit.

**Result: functional parity is not established.** Several missing capabilities are
already deliberately gated; others need to be added to the launch inventory.
Configuration proves intended behavior, not successful delivery. The inspected
local source is not proof of what a deployed replica currently runs.

## Coverage and limits

Inspected the dashboard and plugin inventory, all ten Contact Form 7 definitions
and their Actions/Additional Settings, the 17-rule integration inventory and eight
Salesforce mapping editors, both Contact Us spreadsheet mappings, WPCode's active
booking and UTM snippets, global header/footer code, all 15 popup records, all nine
Redirection list pages (204 rows), recruitment settings, language configuration,
and the social-feed list. Public spot checks included Contact Us, Careers, a job
application and a property page. Existing dated content research supplied the
page/property/media baseline.

This is a broad configuration audit, not an exhaustive mobile/desktop interaction
test of every page. No external Salesforce/Sheets data, delivered email, booking
checkout/payment, live conversion events, or recruitment submission was tested.
Slider timing, every search/filter combination, all translations, feed freshness,
security findings and backup restoration were not independently verified.

## Findings that affect launch

| Priority | Behavior | WordPress evidence | Rebuild consequence / required outcome |
| --- | --- | --- | --- |
| High | Complete enquiry processing | Eight main forms feed staff email, guest acknowledgement, Google Sheets and Salesforce; WordPress also stores entries. | Form layouts alone do not replace this workflow. Retain or explicitly replace each destination and verify failure handling before enabling delivery. |
| High | Service forms disclose disconnection late | Local `ServiceEnquiryForm` accepts input and its submit handler only shows a routing notice. | Affects Partner With Us in both designs and clean/current Managed Housing. Users can fill a form that cannot send. Make the unavailable state clear before input until delivery is implemented. |
| High | Native recruitment | Six live job links, filtered listings, application form, CV upload, consent and applicant/staff notifications. | Local Careers redirects to Zoho. That is a replacement decision, not equivalent functionality by itself. Confirm board ownership, job availability, applicant retention and outcomes for six old job URLs. |
| High | Legacy inbound links | Redirection has 204 configured rows, including former contact/gallery/property/blog URLs absent from local redirect rules. | Reconcile useful aliases, duplicates and bad legacy rules. Sitemap parity alone misses these inbound URLs. |
| High | Contact directory accuracy | Three apartment contact labels and their dial links disagree. | Confirm authoritative numbers; local Ahmedabad currently uses the conflicting production dial value. See the comparison below. |
| Medium | Attribution across page navigation | Active UTM snippet persists five campaign parameters in session storage and populates form hidden fields. | Local booking code reads current URL tracking, but no equivalent enquiry session persistence was found. Preserve an approved attribution/consent contract. |
| Medium | Restaurant and banquet enquiries | Enabled restaurant and banquet popups contain separate forms; a banquet campaign page has its own field set and integration rules. | Phone/contact handoffs are temporary substitutes. Redirecting `/banquets-and-lawns/` to `/banquets/` does not by itself preserve its distinct lead workflow. |
| Medium | WhatsApp contact | Global footer code provides a WhatsApp link to the central reservations number with a preset enquiry message. | No equivalent action found in local source; keep/replace/retire explicitly, alongside existing roadmap work. |
| Medium | Analytics and conversion behavior | Global code contains Google Tag Manager and Clarity; Meta Pixel plugin is active. | No equivalent consent-controlled instrumentation found in local source. Inventory actual tags/events and approve replacements; do not copy tracking blindly. |

Priority describes migration impact, not a claim that the existing WordPress
workflow successfully delivers every submission today. The implementation and
approval gates remain in [ROADMAP](../ROADMAP.md); URL outcomes live in
[URL_MIGRATION](../URL_MIGRATION.md#newly-discovered-legacy-urls--2026-09-26).

## Enquiry contracts and source defects

The detailed [enquiry routing inspection](wordpress-enquiry-routing-2026-09-26.md)
owns recipient, transport, spreadsheet and Salesforce configuration. This audit
adds the user-facing field and action inventory:

| Form (WordPress ID) | Fields beyond required name/email/phone |
| --- | --- |
| Hotel (25070) | Required check-in/out, adults, children and message; five hidden UTM fields. |
| Apartments (25185) | Required duration (1–12 months or 12+), check-in and message; five UTM fields. |
| Contact Us (26668) | Required category: Hotels, Service Apartments, Banquets, Meeting Rooms, Others; optional query; five UTM fields plus source/campaign tracker fields. |
| Managed Housing (26687) and Partner (26660) | Required Hotel/Suites/Apartment service; optional message; five UTM fields. |
| Restaurant (26585) | Required booking date; optional query; five UTM fields. No party-size or time field in this definition. |
| Banquet Booking (23418) | Required location, attendees (1–1000), date and free-text event type; optional details; five UTM fields. |
| Banquets Landing Page (27342) | Required date, event type (Wedding, Corporate, Christmas Party, New Year Party, Others) and one of four venue choices; optional details; five UTM fields. No attendee field. |
| Book a table (24390) | Name/phone/guest count/date required; email and message optional. A date-only field is labelled Date & Time. Two configuration errors; public usage unresolved. |
| Contact Us copy (27639) | Contact categories/query fields; a campaign tracker field, without the same five hidden UTM fields. Public usage unresolved. |

All ten inspected Actions tabs contain one enabled redirect selecting Thank You
(page 19485); Additional Settings were empty. No multi-step wizard definition was
found in these forms. Much of the complexity is the processing after submission.
Redirect configuration alone does not establish the exact runtime success/error
trigger or completion of all downstream writes.

Existing defects/ambiguities must not become migration requirements:

- The eight Salesforce editors show blank standard Email and Phone mappings;
  apartment Duration is also blank despite being required on its form. The
  Salesforce administrator must check actual saved behavior/downstream automation.
  Do not assert that contact details reach Salesforce solely because a rule is enabled.
- Contact Us has two enabled writes to **different tabs of the same tracker**,
  not demonstrated duplicate rows in one tab. The second also maps source/campaign.
  Whether both writes remain useful needs an owner decision.
- The banquet campaign email refers to tags absent from that form; its Sheets and
  Salesforce rules instead use its actual venue/event-type tags.
- The separate legacy Book a table form has configuration errors and no matching
  rule among the 17 listed integrations. Do not confuse it with Restaurant Form.
- The main form definitions lack acceptance checkboxes. Privacy/consent wording
  elsewhere on each page and retention/failure handling still need review.

## Contact Us: displayed number versus actual dial destination

Observed on the public Contact Us page. Public business contacts only; no calls
were made. Neither production label nor link is assumed authoritative.

| Location | WordPress displayed number | WordPress `tel:` number | Local English contact content |
| --- | --- | --- | --- |
| Mumbai | 9220904630 | 9819302345 | 9220904630 |
| Ahmedabad | 9910809659 | 7838947410 | 7838947410 |
| Bangalore | 9220904013 | 7428918185 | 9220904013 |

Bangalore's dial destination matches the Chennai contact. Other inspected city
cards' labels and links agreed. The local source is `src/content/contact/en.json`,
used by Contact Us and the new Help directory; reconcile both locales and consumers
after the contact owner confirms the numbers.

Follow-up source check on September 26: the saved WordPress Contact Us page
(23447), viewed through its standard editor without changes, contains these same
three conflicting label/link pairs in its content. The mismatch therefore exists
in WordPress page content as well as the rendered public page; it is not solely a
rebuild or browser issue. Bangalore's reuse of Chennai's link suggests a copy/paste
mistake, but this does not independently verify current ownership of either number.
The displayed Mumbai 9220904630, Ahmedabad 9910809659 and Bangalore 9220904013 are
the strongest page-based candidates, pending confirmation by the contact owner.
An official-domain search surfaced the same Contact Us source, without independent
corroboration. Both local English and Japanese contact files use 7838947410 for
Ahmedabad and the displayed numbers for Mumbai/Bangalore. The
[August 3 baseline](public-site/contact-us-2026-08-03.md) already recorded the
Mumbai/Bangalore conflicts and the deliberate choice to use their displayed numbers.

## Recruitment is more than an external link

The live Careers page lists six jobs with category, type and location filters,
as well as a Zoho View More link. The inspected Sales Manager — Hotels application
requires name, email, phone, cover letter, CV and consent. Settings allow PDF/DOC/
DOCX uploads, enable applicant acknowledgement and staff notification, and enable
expiry notification to the author. Recruitment reCAPTCHA was disabled. Aggregate
dashboard application counts establish stored applications; no applicant was read.

Header/footer PeopleStrong links, the embedded WordPress listings and Zoho are
three different entry points. Earlier [careers evidence](public-site/careers-handoff-2026-08-03.md)
records the broken PeopleStrong destination. Six observed native job URLs are now
listed as pending in URL_MIGRATION. Decide whether Zoho replaces the complete
application process and what happens to existing applicant records.

## Preserved behavior and dormant configuration

- **Booking handoff:** compared active shortcode 22979 with local
  `_data/booking.ts` and `PropertyBookingForm`. Both use BookMyStay or SynXis by
  property, forward dates/adults/children and tracking, and pass room count to
  SynXis (clamped to adults). BookMyStay's path omits room count in both versions.
  The date windows and Japanese English-provider notice have local equivalents.
  This is a code comparison, not a completed provider booking test.
- **Languages:** TranslatePress config enables English at the root and Japanese
  at `/ja/`, with language retention in custom links. Local locale infrastructure
  exists; every translated interaction was not re-tested. An expired translation
  license notice is maintenance evidence, not proof public Japanese pages fail.
- **Popups:** of 15 records, six team biographies and the Restaurant/Banquet forms
  are enabled. Six Virtualle tours (Defence Colony, Hines Elevate, Emaar Digi Homes,
  DLF Belaire, Belgravia, DLF Park Place) and a demo popup are disabled. No tour
  trigger was found on the inspected Park Place page. Local source has no tour
  integration, but these are dormant keep/retire decisions, not six lost live tours.
- **Social:** a saved Social Feed Gallery row exists; active placement and feed
  freshness remain unverified. Local social profile links are not evidence of a
  migrated live feed. Confirm whether a feed is still a public requirement.
- **Plugins:** inventory also includes security, backup, SEO, image/cache, logging,
  cron and content/editor plugins. Migrate their required outcomes to the new
  platform; plugin-for-plugin installation is not a functional requirement.
  Theme recommendations for WooCommerce/wishlist do not establish an active shop.

## Redirect reconciliation

The 204 rows are not 204 unique useful redirects. The inventory contains duplicate
and conflicting rules, tracking-query variants, former property names, old blog
paths and broad catch-alls. Examples missing from local rules include `/contact/`,
`/picture-gallery/`, `/public/hotels` and `/hotels/hays-air-gurugram/`.

Some current targets should not be copied: a privacy-policy alias points to the
whistleblower page, and some wildcard/Japanese/media/theme paths fall back to a
home page. Resolve privacy content and URL identity explicitly. This audit read
the rule list; rule-level query matching, regex semantics and runtime precedence
still require reconciliation before implementation. Pending source URLs are
recorded in the canonical URL map rather than marked implemented here.

## Verification needed to close parity

1. Approve the business destinations, ownership and retirement decisions above.
2. Test each retained enquiry with authorized test recipients: validation, guest
   receipt, staff routing, tracking/page context, CRM/Sheet writes, retries,
   partial failure and truthful success UI.
3. Verify the approved Careers application route and old job URL outcomes without
   exposing historical applicants; test the replacement with authorized test data.
4. Verify retained aliases with slash/query/locale variants; reject loops, wrong
   property destinations and blanket home-page fallbacks.
5. Complete mobile/desktop guest-journey checks for navigation, search, filters,
   property actions, popups, galleries, languages and booking-provider handoffs.
   Verify consent-controlled measurement against approved conversion events.

Primary evidence surfaces: WordPress Contact Form 7, Advanced Form Integration,
WPCode, Popup Maker, Redirection, WP Job Openings and TranslatePress admin screens;
public `/contact-us/`, `/careers/`,
`/jobs/sales-manager-hotels-vertical/` and a DLF Park Place property page. Local
comparison includes `next.config.ts`, `src/proxy.ts`, locale route components,
booking data/helpers, contact content and the existing research/roadmap.
