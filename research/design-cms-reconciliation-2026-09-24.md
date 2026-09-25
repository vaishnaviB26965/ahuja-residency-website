# CMS editorial reconciliation — September 24, 2026

After the [copy/image audit](design-copy-and-image-reaudit-2026-09-24.md), Akshay
approved new CMS pages where needed and supported, accurately labeled alternatives
for prototype actions that cannot yet work. This resolves the earlier decision hold
on a separate Long Stays page. It does not authorize shared publication or a booking/
message-delivery integration.

## Implemented slices

| Slice | Designer | Local review | Content outcome |
| --- | --- | --- | --- |
| Long Stays | [Design](http://localhost:3100/long-stays.dc.html) | [New page](http://localhost:3000/long-stays/?design=new) | Separate editable CMS Page, six audience sections, ten qualified services, three steps, existing email/phone handoff, three real property cards. |
| Help | [Design](http://localhost:3100/help.dc.html) | [New page](http://localhost:3000/faqs/?design=new) | Twelve supplied questions and answers in separate reusable FAQ records; ordered new-design selections on the existing Page. Six quick routes, including Long Stays. |
| All Stays | [Design](http://localhost:3100/all-stays.dc.html) | [New page](http://localhost:3000/blogs/search-listing/?design=new) | Eleven reviewed property summaries and eight supplied listing-image selections; full 41-property inventory remains. |
| Property | [HAYs design](http://localhost:3100/property.dc.html?slug=hays-air) | [HAYs page](http://localhost:3000/hotels/hays-air-by-ahuja-residences/?design=new) | Eleven CMS editorial overviews. When present, the old introductory prose is omitted from new-mode detail blocks; structured factual lists remain. |
| Gurugram | [Design](http://localhost:3100/destination-gurugram.dc.html) | [New page](http://localhost:3000/gurugram/?design=new) | Uses the same edited CMS card descriptions and pictures, retaining all 26 verified published properties. |
| Blog | [Design](http://localhost:3100/news.dc.html) | [New page](http://localhost:3000/blogs/?design=new) | All nine supplied first-page excerpts stored separately from current excerpts; article bodies/dates and older archive records retained. |
| Home | [Design](http://localhost:3100/home.dc.html) | [New page](http://localhost:3000/?design=new) | Property teasers use new CMS copy; six FAQ answers now reuse the CMS instead of duplicate static strings. Monthly-rate link and apartment tile reach Long Stays. |

New header/footer Stay navigation links to Long Stays; company navigation keeps
Managed Housing. Clean/current pages retain existing content. Review-only route
behavior and indexing live in [URL_MIGRATION.md](../URL_MIGRATION.md#long-stays-design-review-2026-09-24).

## Database and editorial evidence

Read the local published CMS records before editing: 41 Properties, 69 reusable FAQs,
three Pages and 62 Posts (53 Blog articles plus nine News records). The original
Help page selected thirteen hotel questions and six apartment questions. The twelve
designer answers restate supported existing records: early/late arrival, cancellation,
pets, GST invoices, prepayment, lost items and all six apartment topics. They are now
separate records, leaving the existing selections/policies untouched.

The HAYs published key facts explicitly support 38 rooms (23 Deluxe, nine Superior,
six Premium), dining, gym/sauna and indoor/outdoor pools. Its supplied overview can
therefore be used. The Cybercity-1 500 sq ft claim was not supported by its room
record and was removed from both translated editorial variants. Mayfield's universal
24-hour room-service wording was qualified. No prototype `TO VERIFY` text, made-up
rates or image placeholders were imported. City Centre retains its current copy
because the supplied data is itself a placeholder.

Long Stays service inclusions and timing are qualified by property. Flexible lease
termination, combined project billing, a guaranteed count of returned options,
response deadline and Japanese-speaking staff are not claimed. Its contact actions
open email/calling; no fake form, success receipt or submission is created. Its hero
is the supplied Sohna Road photograph (a bathroom, accurately described in alt text).
Featured cards name three real records rather than treating a multi-city brand as one
property. Card images reuse each property's reviewed design selection; this differs
from the prototype's mixed aggregate-card imagery. HAYs' full gallery, verified
amenities and provider booking remain; unverified room-category photos, reviews,
pricing and a room-selection contract remain outside this slice.

## Storage, migration and release

New optional localized fields on Properties and Posts preserve their current fields;
the existing Pages collection owns Long Stays and new Help selections. No generic
page builder or frontend substitute records were added. `design-editorial.json` is
reviewed handoff copy and source URLs, not a database export. The local importer
resolves existing identities, checks approved source-image origins, preserves
unrelated fields and is idempotent. It refuses hosted/shared connections and Blob
write credentials. Database exports used for rehearsal remain outside the repository.

Migration `20260924_205237_design_editorial_content` passed up/down/up on a separate
Docker restore before application to the local fixture. Its down migration refuses
populated editorial records/versions. The guard was tested with populated editorial
copy in a transaction on that separate database. A retained local backup predates
this change. Shared database, media store and deployment were not changed.

The local import wrote 68 records/versions across both languages; repeating it made
zero writes. All eight selected card media and the Long Stays hero already existed
and were available in the local cache; no substitute image or shared write was needed.
The local production-mode preview retained cache entries from before the import;
the old fetch cache was preserved outside the repository and a fresh build used
the imported content. Production deployment IDs already scope hosted caches.
The before/after comparison preserved every previous public field on existing
Properties, Posts, FAQs and Pages except modification timestamps; new fields/records
were excluded from that comparison by design.

A future release must rehearse/apply the migration through [DEPLOYMENT.md](../DEPLOYMENT.md)
and create/review/publish the editorial content in the shared CMS before exposing
these links. Local IDs must not be copied to shared storage. The source URL and slug
identities in the reviewed content support that separate operation. New fields fall
back to existing record values where not populated; a missing Long Stays Page returns
404 rather than serving hardcoded content.

## Verification and review

Build includes 181 Node tests, locale/route checks and TypeScript. Regression tests
cover separation of old/new content, missing-value fallback, new FAQ selections,
preview URL restrictions and invalidation of Home/Long Stays when dependencies change.
The browser passes found and corrected a 320px image minimum-size overflow and
an inline property-card link with a zero-size leading fragment; the card link now
has one block-sized click target.
`scripts/check-design-editorial.mjs` passed in English and Japanese: Long Stays
copy, images, seven viewport widths (320–1440px), 200% text, contact targets, local
links and current-mode redirect; twelve new versus nineteen current Help answers;
six shared Home FAQs and monthly-stay navigation; eleven property card descriptions
and detail overviews; nine Blog excerpts and visible listing images. Pointer navigation
to a featured property passed after scrolling its full card into view; the browser
runner otherwise aimed at a center below the viewport when only the card top was visible.

The Help block of `scripts/check-design-system.mjs` separately passed all twelve
keyboard disclosures and structured answers, eight widths, 200% text, directory
values, seven local links, and current/unknown-mode isolation in both languages.
Final Long Stays desktop/mobile screenshots were inspected with fonts and images
loaded; its browser reported no uncaught errors. Build, lint, typecheck and
`git diff --check` passed. These checks cover the changed journeys, not every
unmodified booking-provider screen or every image in the entire site.

Correctness/accessibility review retained real CMS records, locale-aware links,
native disclosures, image descriptions and existing booking behavior. Security and
data-loss review covered preview query restrictions, normal Payload access, local
import guards and the populated rollback refusal. The complexity review removed an
unused media-upload path and duplicate homepage FAQ strings; no dependency or
speculative page-builder layer was added. CMS content remains local; visual approval, shared CMS publication and the recorded unsupported
integrations remain follow-up work in ROADMAP.md.


## Mobile action-bar correction

The follow-up screenshot exposed an omission in the previous visual audit: the
three-action mobile bars were missing on Home, Help, Gurugram and All Stays. One
shared server-rendered component now implements them at the supplied 860px
breakpoint. Home/Help use local stay search; Gurugram preserves its city filter;
All Stays' Filters action focuses the existing search section rather than adding a
second filter drawer. All four provide local Long Stays and the existing central
reservations telephone. No booking, phone call or enquiry was submitted by the test.

The bar reserves space beneath the footer, respects the device safe area and keeps
the review toggle above its buttons. Native links and a focusable search landmark
provide keyboard access without new client state or dependencies. Current/unknown
design modes omit the component. The separate property rate/room action remains
subject to the existing booking-contract limitations in ROADMAP.md.

Browser verification passed on all four pages in English/Japanese at 320, 390, 860,
861 and 1440px, plus 200% text: visibility, overflow, pointer hit targets, primary
action keyboard navigation, Filters focus, Gurugram query preservation, Long Stays
clicks and current/unknown isolation. The mobile menu still traps/restores focus;
Home/footer screenshots were inspected and no uncaught browser errors appeared.
Build (181 tests, locale/routes, TypeScript), lint and diff whitespace checks passed.
The previous audit did not cover these missing bars; this is the correction, not
a claim that the earlier visual review was complete.
