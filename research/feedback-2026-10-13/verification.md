# October feedback verification — October 14, 2026

All 15 original tabs were reviewed. The [source spreadsheet](https://docs.google.com/spreadsheets/d/1xkNLxPJpgDc476qDUIRtj90cWPHbTr-F3qXCybirASI/edit)
has an independent **Implementation status** column A on every tab:
164 numbered feedback rows plus the Ref Pics folder row. At Akshay’s request,
October 17 cleanup replaced the original detailed PR notes with short status
labels; completed rows say **Done**. The existing AIR Status column remains intact.

The October 14 native cell readback confirmed all 703 original populated cells
were unchanged. The October 17 cleanup preserved all 705 currently populated
source cells and the existing image layout.
A fresh Google Sheets workbook export retained all eight embedded image files
with identical bytes. The Google-rendered status column was visually checked on
all 15 tabs; source links, tab names/order and feedback remain in place.

## Review map

Akshay authorized merging all 15 tab PRs on October 14. AIR foundation #11 was
merged first and the dependent PRs were retargeted to main. The Overall migration
was backed up, rehearsed against a fresh isolated shared restore, and applied before
its application changes were merged. The previous cleanup was merged separately
in #10. CMS editorial publication completed on October 17, as recorded below;
missing inputs remain open.

| Source tab | PR |
| --- | --- |
| AIR | [#11](https://github.com/akshay-patel-y/ahuja-residency-website/pull/11) |
| Hays AIR | [#12](https://github.com/akshay-patel-y/ahuja-residency-website/pull/12) |
| AR Suites, KLJ Sqaure | [#13](https://github.com/akshay-patel-y/ahuja-residency-website/pull/13) |
| AR Suites, Sohna Road | [#14](https://github.com/akshay-patel-y/ahuja-residency-website/pull/14) |
| AR Suites, Jewels Royale | [#15](https://github.com/akshay-patel-y/ahuja-residency-website/pull/15) |
| AR Suites, Fontana Bay | [#16](https://github.com/akshay-patel-y/ahuja-residency-website/pull/16) |
| Ahuja Residency CITY CENTRE | [#17](https://github.com/akshay-patel-y/ahuja-residency-website/pull/17) |
| Ahuja Residency NOIDA | [#18](https://github.com/akshay-patel-y/ahuja-residency-website/pull/18) |
| Ahuja Residency SUNDERNAGAR | [#19](https://github.com/akshay-patel-y/ahuja-residency-website/pull/19) |
| Ahuja Residency MAYFIELD GARDEN | [#20](https://github.com/akshay-patel-y/ahuja-residency-website/pull/20) |
| Ahuja Residency SAGE | [#21](https://github.com/akshay-patel-y/ahuja-residency-website/pull/21) |
| Ahja Residency GCR | [#22](https://github.com/akshay-patel-y/ahuja-residency-website/pull/22) |
| F&B - cafe & banquet | [#23](https://github.com/akshay-patel-y/ahuja-residency-website/pull/23) |
| Overall Website Feedback | [#24](https://github.com/akshay-patel-y/ahuja-residency-website/pull/24) |
| Ref Pics | [#25 — access pending](https://github.com/akshay-patel-y/ahuja-residency-website/pull/25) |

## Checks and findings closed

Before release, the branches were combined on a local verification branch.
The combined source passed 211 Node
tests, lint, TypeScript, locale audit and the 178-identity route audit, plus a
production build. The local build used two workers to stay within the disposable
database connection limit. Each property plan was applied locally and replayed
without further changes; Venue and Overall plans also passed replay checks.

Browser checks covered all 12 property pages at 390 px, confirming the corrected
facts and no horizontal overflow. Shared dining and Overall slices were checked
at 390 px and 1440 px; the seven-location directory, hours, genuine property
links, brand fonts/color, contact grid, hotel order, Coming Soon announcements,
FAQ keyboard expansion and PeopleStrong destination were verified. EN/JA dining
pages and translated additions were checked; the meeting's deferred broader
Japanese editorial review remains outside these claims.

The final pass corrected SAGE's listing teaser, HAYs' one-outlet wording and pool
label, KLJ's obsolete bar heading, and visibility of new facts on redesigned
property pages. Reviewed additions use the existing fact-list block so the
redesign's legacy-prose filter does not hide them. Sohna Road's review destination
and approximate airport/transit travel information were independently verified.

## Remaining release and input boundaries

At the October 14 release, no shared CMS editorial content was published.
The Overall migration's additive
up/down/up passed on an isolated full local restore, then on a fresh isolated
restore of the shared database before its one-time shared application. Existing
core content counts were preserved and all 19 migrations report applied.
[DEPLOYMENT.md](../../DEPLOYMENT.md) records the backup and publication sequence.
PR preview readiness alone does not establish shared content publication.

The final SAGE content-plan amendment was also applied and replayed locally. Its
earlier application preview passed; the newer preview remained queued at merge.
The Overall application preview passed before its documentation-only follow-up.
The final Production deployment was checked against main commit `7a661c9`:
`dpl_DJh1pjwYLtJZAN5b9ieS4zzBcsB3` is Ready, serves the public Vercel alias,
and runs in Mumbai (`bom1`). All 15 PR preview checks subsequently reported success.

Viewer access requests were confirmed for the reference folder and 13 restricted
screenshots; the folder remained inaccessible on recheck. Replacement photos and
logos are therefore still waiting for image access. Exact venue figures, outlet
telephone numbers, genuine replacement reviews, new team biographies/portraits,
offers, additional hero material and provider rate integration remain open in the
row tracker. No substitute imagery, reviews, prices or opening dates were invented.

## Post-merge audit — October 14

All 15 PR heads and merge commits are ancestors of local and remote main. Every
one of the 100 changed files is covered by those PRs; application source matches
the fully verified combined branch, with only release documentation differences.
The final hosted build passed 211 tests and locale/route audits. No credentials,
environment exports or production content exports were included in the changes.

Fresh public checks passed on 104 routes: 12 affected Property pages and 14 shared
pages, each in EN/JA and current/new designs. Every page returned 200 with one main
heading; review variants retained noindex. Browser checks on all 12 Property pages
plus JA dining/café, Contact and Help at 390 px found no overflow or broken visible
images. Desktop keyboard navigation, mobile menu Escape/focus return and native
FAQ keyboard expansion passed. Jost/Marcellus rendered correctly. Deployment-scoped
error/fatal log counts were empty during verification.

Read-only shared database checks confirmed all 19 checked-in migrations, all four
Coming Soon tables and foreign keys, and unchanged core content counts. The private
backup checksum and archive structure were verified; the temporary connection export
was removed. The 165 Sheet statuses matched their merged-PR records on readback;
six were clarified with the live audit findings. Final readback preserved all 703
original populated cells, including the existing human Status column.

The merge is complete, but the following release work remains:

- **CMS publication:** the checked-in Property, Venue and Overall plans have not
  been applied through authenticated Production CMS. Live examples still include
  HAYs' nine Superior rooms, Fontana's Studio/LCD wording, SAGE's park-facing/travel
  claims and GCR's 50-person meeting claim. Requested new FAQ relationships and
  AIR → AR Suites → Ahuja Residency ordering also remain unpublished.
- **Café directory:** the live directory renders four of seven planned venues
  (AIR, KLJ, Mayfield and Jewels). HAYs, Sohna and Fontana require Venue publication;
  the already merged seven-location banner is ahead of that publication.
- **Coming Soon navigation:** there are zero shared announcement rows. The header
  always links to `#coming-soon`, while Hotels only renders the target for a nonempty
  array. The current link has no target. Publish the reviewed announcements and
  verify it; guard the navigation entry when that array is empty.
- **Approved inputs:** the existing image-access, genuine-review, venue-figure,
  outlet-phone, profile, offer and provider-rate blockers remain open in the Sheet.

This audit did not publish editorial content or alter application code. The
publication boundary remains [DEPLOYMENT.md](../../DEPLOYMENT.md).


## Publication audit — October 17

Akshay explicitly requested direct backend publication instead of an interactive
administrator login. The one-time maintenance procedure and fresh backup checksum
are recorded in [DEPLOYMENT.md](../../DEPLOYMENT.md#october-feedback-release).
The native Payload runners were kept on a fresh isolated restore; their validated
content and versions became a strictly scoped, transactional shared-database delta.
Every public table matched after forward/rollback/forward rehearsal on a second
restore, replay made no further changes, and simulated concurrent edits caused an
abort. All earlier versions were retained. No user, Media, Post, Page, Testimonial
or migration record changed, and application authentication/release guards remain
intact. This does not introduce a standing shared publication helper.

Sixteen existing Properties were updated, including the approved hotel order.
The release added eight FAQs, six amenities, five Venues and three EN/JA Coming Soon
announcements, and corrected existing records and relationships. The obsolete
Warm Welcome Café was unpublished. The fresh shared copy had seven absent
redesign-only text anchors; these were inspected and omitted without inventing
replacement copy. SAGE's legacy amenity labels were accounted for. Jewels Royale's
24-hour dining label and Premium Suite balcony detail were completed, as were
Fontana's “Each room” wording and approved Single Deluxe/One BHK room labels.
No source document, photograph, review, room dimension, venue dimension or opening
date was fabricated. Missing reference-image permissions remain open.

After a Vercel Data-cache purge, all **104** public page checks passed across the
12 affected Properties and 14 shared pages, both languages and both compositions.
All **184** content assertions passed, including the reviewed fact paragraphs,
requested FAQ questions/answers, the seven Café Breeze locations, three localized
announcements, exact 16-hotel order and corrected HAYs/Fontana/GCR facts. The new
announcement region is a sibling of the listing's main landmark; its navigation
target exists and all three entries render.

All **18** mobile browser checks at 390 px passed with one main heading, no overflow,
no broken visible images and no browser errors. Native FAQ keyboard toggling,
mobile-menu Escape and focus return passed. KLJ has one visible primary navigation
on desktop; its second navigation node is the hidden mobile drawer, and its second
header is the property title rather than an old site banner. That formerly uncertain
row can now be marked Done.

The 312-URL sitemap includes every affected Property and excludes design-review
URLs. Admin returns 200, anonymous Users and Site Settings remain 403, GraphQL
remains 404, and Careers redirects to the approved PeopleStrong destination.
No error/fatal runtime log counts were reported during the initial live audit.

The manual F&B pass caught the remaining “Bar Offerings” / Japanese bar heading on
Asagao. [PR #26](https://github.com/akshay-patel-y/ahuja-residency-website/pull/26)
changes those two labels to wine and beer, passed locale/route and preview checks,
and merged as `cba11e7`. Production deployment `dpl_33NmTWjNNvmdtFoqur9SACGcxgGh` is Ready from main
`cba11e7ef4bbdb7ae91af7c4b64ec142943d947b`, serves the public alias and runs in
`bom1`. Four fresh Asagao checks verified the corrected headings and retained
private-dining facts in EN/JA and both compositions. Fifteen additional assertions
passed for HAYs/SAGE/Mayfield/KLJ banquet capacities, Contact phone links and the
removed former team profile. Final deployment error/fatal log counts were empty.

All 15 Sheet tabs retain the **Implementation status** header and short labels.
Final native readback verified **128 Done**, **36 waiting for access or missing
inputs**, and **1 Superseded**, with no Pending publication rows. Fontana's wording
row and the KLJ navigation row are now Done. HAYs' unconfirmed Sky Pavilion capacity
and the unconfirmed Greater Noida opening date remain input requests, rather than
being marked complete with their published portions. All **705** populated source
cells and the original human Status column were unchanged; no source columns,
embedded images, row heights or links were edited in this publication pass.

The remaining rows need approved images/access, venue dimensions/capacities,
restaurant telephone numbers, room details, genuine reviews, nearby distances,
opening dates, offer details, booking-provider integration, hero design input or
team profiles. The broader Japanese editorial review remains deferred by the
meeting; translated reviewed additions and rendering were checked here. Audit
notes remain uncommitted for review; only PR #26's two labels were newly committed.
