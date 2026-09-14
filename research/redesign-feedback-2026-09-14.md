# September 13 redesign feedback — implementation review

Source: [Website redesign — homepage, dining, events, and blog pages](https://app.granola.ai/meetings/7081ef8f-862b-47ed-a368-44f53fc3dbe7).
The meeting notes were available; the transcript API required a paid Granola tier.
The user authorized incremental implementation/commits using available information.
No changes in this slice were pushed or deployed.

## Completed slices

- New V1 navigation omits Destinations. Existing routes remain reachable and retain
  their URL-migration obligations. Home selects the six properties named in
  `home.dc.html`, in design order, from published CMS results. The all-stays count is
  computed, not the meeting's illustrative 80. Property photos remain CMS-owned.
- About uses the supplied `story.dc.html` narrative and `team.dc.html` director
  biographies. Sister Companies follows the team with a dashed divider. Native
  profile dialogs reuse the current implementation and remove disclosure arrows.
  Obsolete new-mode story sections and their CSS are deleted. Clean-URL content is
  preserved. Supplied historical claims remain subject to content-owner approval.
- Dining follows the supplied Café Breeze/Asagao focus and names its location
  section. Events follows the short supplied composition, selected gallery and
  shared capacity table; redundant city/testimonial sections and CSS are removed.
  Six fixed editorial images are optimized locally from the exact supplied HTML
  sources; CMS venue/property data and detail-page media are unchanged.
- New-mode search accepts check-in/check-out, validates calendar dates and infers
  nights. It uses the existing hotel/monthly-apartment browsing distinction, not
  availability. Dates persist through type navigation. Current-mode search retains
  its public parameters and controls. Native input events update checkout constraints
  immediately; malformed query dates are rejected server-side with visible feedback.
- Blog/News cards show day, month and year from the real CMS publication timestamp,
  formatted in UTC. Metadata can wrap; speculative tag filters remain deferred.

## Review and verification

Each slice was reviewed for scope, CSS cascade, existing callers, correctness,
security, accessibility and data-loss risk. The separate Ponytail complexity pass
removed superseded sections/styles and reused the native dialog, existing CMS
queries, date inputs and shared table. Those initial slices introduced no dependency,
backend booking engine, guest-data handler or additional CMS schema. The image
follow-up below adds one optional review image relationship to existing Properties.

- Lint and TypeScript pass on the final code.
- Production build completed using the verified local loopback database, including
  all 175 tests, locale/route audits and 325 generated pages. The subsequent small
  date input-event correction passed lint/type checks and live interaction review.
- Home, About, Dining, Events, Blog and All Stays render without page-level
  horizontal overflow at 320, 390 and 1440px. Four changed Japanese routes also fit
  at 390px. This is not a comprehensive accessibility-conformance assessment.
- Native profile dialog opening/closing was exercised on mobile. Reversed dates
  were blocked; a three-night search returned 16 hotel records, a month-long search
  returned 25 apartment records, and type navigation retained the dates. These counts
  describe the current local dataset, not availability or permanent portfolio totals.
- Original mode retains the stay-length dropdown and has no new date inputs.
- Blog cards visibly show complete dates. Header/footer/press logos already use
  contain sizing; inspected local press artwork needs no additional clipping rule.

## Extended browser journey check

The follow-up desktop/mobile pass visited 96 distinct URLs (including query
variants and the Careers redirect), covering all 41 published property detail
destinations. No not-found page or missing inspected section target was found.
This is route coverage plus the interaction checks below, not a claim that every
possible state or external service has been tested.

- At 390px, clicked Hotels, Serviced Apartments, Managed Housing, Dining & Events,
  Food & Beverages, Meetings & Conferences, Banquets, Blogs and Help in the mobile
  drawer and confirmed each destination retained `design=new`. Escape closes the
  drawer and returns focus to its opener. An isolated cross-page Our Team check
  lands at the team section. A rapid navigation sequence briefly produced a
  duplicated fragment; it did not reproduce in the isolated check.
- Home carousel advances, returns and wraps through the six selected properties;
  all six home FAQ disclosures were clicked open/closed.
- All six director profiles open and close with Escape on mobile. Every gallery
  thumbnail (48 hotel/suite and 11 apartment images) opens and closes. Gallery
  previous/next wraps from the first image to the last and back.
- AIR property gallery opens, advances, returns and closes. Room Type navigation
  scrolls to its section; all six displayed property section targets exist.
  Enquiry toggling exposes the existing disabled preview form and telephone option.
- Mobile Find a stay and location selection return the two local Pune records;
  apartment filtering preserves Pune and displays the supported empty state.
  Blog pagination and article clicks work. Japanese switching retains the article
  route and new-design flag with no horizontal overflow at 390px.
- Current-mode search still submits the original length-of-stay parameter and
  renders the original results/header. Temporary viewport overrides were reset.

Initial navigation snapshots can expose the current-header Suspense fallback;
settled new-mode header/footer links preserve the flag. Browser logs included
third-party extension warnings, so this run does not establish a clean console
in an extension-free browser. No booking, enquiry, phone or email transmission was
performed. No application change was needed from this extended pass.

## Image fidelity follow-up

The interaction pass above did not establish image fidelity. A second comparison
found and corrected the following differences against the supplied source HTML:

- Restore the homepage header over the hero photo, with its white logo/navigation;
  use the 50%/55% hero focal position, intended copy width and inset search overlap.
- Use each publication logo's own 190×30, 150×54, 190×30 and 175×44 fitting box,
  centered in the shared 56px row, with multiply blending. Remove the old content
  width cap from the stay-type, journey and property images.
- Use the supplied 200–280px property-card image heights and 3/2/1 responsive card
  counts, rather than the current variant's aspect ratio and 3/1 breakpoint.
- Restore the exact fixed homepage dining/event artwork and its lighter gradient;
  remove the obsolete venue query used for these two unique editorial tiles.
- Correct About history height/margins, portrait saturation and grid breakpoints,
  Events gallery heights/breakpoints and All Stays fixed 210px image height.
  Dining's 280–400px feature photos and Blog's 3:2 images already matched their
  supplied sizing rules.

A single optional versioned Property upload, `redesignHomepageImage`, keeps the
review selection CMS-owned while preserving `listingImage` and `homepageImage` for
current URLs. Six local Media records use the supplied files below; existing image
relationships were checked before/after and remain unchanged. No shared data was
written. Final shared rollout is tracked in ROADMAP.md and follows DEPLOYMENT.md.

| Property | Supplied homepage image |
| --- | --- |
| HAYs AIR | `https://ahujaresidences.com/wp-content/uploads/2025/11/hays-new-image-15-scaled.jpg` |
| SAGE | `uploads/pasted-1786654997970-0.png` |
| AIR | `uploads/pasted-1786655094748-0.png` |
| Jewels Royale | `uploads/pasted-1786655118137-0.png` |
| KLJ Square | `uploads/pasted-1786655152265-0.png` |
| Sohna Road | `uploads/pasted-1786655292071-0.png` |

The live browser showed all six replacements loading, including AIR's guest room
and KLJ's twin room. The HAYs source URL depicts a rooftop pool, despite its supplied
HTML alt text calling it a suite. The existing hero photo matches the supplied
facade artwork; its framing, rather than its subject, needed correction.

Verification: homepage at 320, 390, 900 and 1440px; About, Events, Dining, Stays and
Blog at 390, 900 and 1440px; no horizontal page overflow in those checks. Measured
image heights and logo fitting boxes match the source rules. The mobile overlay
menu still opens/closes, the carousel changes pages, and current-mode markup uses
its original header/search and previous property images. The schema migration was
first applied to an isolated database restore, then local review. Transactional
rollback rehearsal succeeds with no selections and refuses to discard populated
selections/versions. The mapper has regression coverage for separate current/new
images and mixed local/shared media URLs. Lint, TypeScript, all 176 tests and the
locale/route audits pass. A real local CMS upload automatically received a local
storage prefix and its temporary test record/file was deleted afterward. Hosted
upload/replacement guards were reviewed separately and remain intact. The final
production build passed, generating 325 pages. A final 390px About check confirms
the history image is 350px wide with 20px margins; the browser viewport was reset.

## Remaining boundaries

The subsequent [complete supplied-image audit](supplied-image-audit-2026-09-14.md)
found clipping inside the ET derivative and the Blog card crop, upgraded the
conference source, and accounts for every supplied raster and remote reference.
Its Blog containment correction supersedes the earlier 3:2 visual treatment.

Tracked in ROADMAP.md: unidentified replacement Discover Dining image, final
Contact Us/Stays modal design, shared publication of the six CMS property
image selections, final fact/translation and asset-rights approval, plus unsupported booking
and enquiry contracts. Contact Us retains its existing directory and supported
handoffs. No new Contact design, missing copy, rates, availability, response-time
promise or backend submission flow has been invented.

Design reference root: `/Users/akshay/Downloads/AR preliminary designs/`.
Compare `home.dc.html`, `all-stays.dc.html`, `restaurants.dc.html`, `events.dc.html`,
`story.dc.html`, `team.dc.html`, and `news.dc.html` with the corresponding local
`?design=new` pages. The local HTML browser policy restriction still prevents a
rendered side-by-side reference check; comparisons used source declarations and
rendered application pages.
