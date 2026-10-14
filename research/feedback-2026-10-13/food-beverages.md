# F&B feedback — October 13, 2026

Source: [F&B tab](https://docs.google.com/spreadsheets/d/1xkNLxPJpgDc476qDUIRtj90cWPHbTr-F3qXCybirASI/edit?gid=250789428). Original row numbers are unchanged. Depends on AIR foundation PR #11.

Seven Café Breeze locations use real CMS Venue records and retained property
routes. The three new restaurant records can be text-only until approved photos
are available. Venue images are optional for this directory; photo-based page
references still reject missing required image roles. No generic replacement
images or fallback property records are introduced. The nonexistent Warm Welcome
Café is removed from presentation references and deselected through a local-only
publication plan, retaining its history.

The CMS plan is `scripts/data/venue-feedback.json`. Rehearse with
`CMS_ALLOW_LOCAL_RELEASES=1 pnpm payload run scripts/apply-venue-feedback.ts`;
`APPLY_VENUE_FEEDBACK=1` applies only to the opted-in Docker fixture. Never run it
against shared data. After merge, publish reviewed changes through authenticated
Production CMS as described in DEPLOYMENT.md. Schema validation changes require
no database migration: the existing images child table can already be empty.

## Row outcomes

| Row | Outcome |
| --- | --- |
| 2 | Prepared in the air property CMS plan (PR #11); source-owned there to avoid duplicate edits. Shared publication pending. |
| 3 | Prepared in the air property CMS plan (PR #11); source-owned there to avoid duplicate edits. Shared publication pending. |
| 4 | Prepared in the air property CMS plan (PR #11); source-owned there to avoid duplicate edits. Shared publication pending. |
| 5 | Prepared in the air property CMS plan (PR #11); source-owned there to avoid duplicate edits. Shared publication pending. |
| 6 | Prepared in the hays-air property CMS plan (PR #12); source-owned there to avoid duplicate edits. Shared publication pending. |
| 7 | Prepared in the hays-air property CMS plan (PR #12); source-owned there to avoid duplicate edits. Shared publication pending. |
| 8 | Prepared in the hays-air property CMS plan (PR #12); source-owned there to avoid duplicate edits. Shared publication pending. |
| 9 | Prepared in the klj-square property CMS plan (PR #13); source-owned there to avoid duplicate edits. Shared publication pending. |
| 10 | Prepared in the klj-square property CMS plan (PR #13); source-owned there to avoid duplicate edits. Shared publication pending. |
| 11 | Prepared in the klj-square property CMS plan (PR #13); source-owned there to avoid duplicate edits. Shared publication pending. |
| 12 | Prepared in the klj-square property CMS plan (PR #13); source-owned there to avoid duplicate edits. Shared publication pending. |
| 13 | Prepared in the klj-square property CMS plan (PR #13); source-owned there to avoid duplicate edits. Shared publication pending. |
| 14 | Prepared in the sohna-road property CMS plan (PR #14); source-owned there to avoid duplicate edits. Shared publication pending. |
| 15 | Prepared in the sohna-road property CMS plan (PR #14); source-owned there to avoid duplicate edits. Shared publication pending. |
| 16 | Prepared in the jewels-royale property CMS plan (PR #15); source-owned there to avoid duplicate edits. Shared publication pending. |
| 17 | Prepared in the jewels-royale property CMS plan (PR #15); source-owned there to avoid duplicate edits. Shared publication pending. |
| 18 | Prepared in the jewels-royale property CMS plan (PR #15); source-owned there to avoid duplicate edits. Shared publication pending. |
| 19 | Prepared in the fontana-bay property CMS plan (PR #16); source-owned there to avoid duplicate edits. Shared publication pending. |
| 20 | Prepared in the fontana-bay property CMS plan (PR #16); source-owned there to avoid duplicate edits. Shared publication pending. |
| 21 | Prepared in the city-centre property CMS plan (PR #17); source-owned there to avoid duplicate edits. Shared publication pending. |
| 22 | Prepared in the city-centre property CMS plan (PR #17); source-owned there to avoid duplicate edits. Shared publication pending. |
| 23 | Prepared in the city-centre property CMS plan (PR #17); source-owned there to avoid duplicate edits. Shared publication pending. |
| 24 | Prepared in the sunder-nagar property CMS plan (PR #19); source-owned there to avoid duplicate edits. Shared publication pending. |
| 25 | Prepared in the sunder-nagar property CMS plan (PR #19); source-owned there to avoid duplicate edits. Shared publication pending. |
| 26 | Prepared in the sunder-nagar property CMS plan (PR #19); source-owned there to avoid duplicate edits. Shared publication pending. |
| 27 | Prepared in the noida property CMS plan (PR #18); source-owned there to avoid duplicate edits. Shared publication pending. |
| 28 | Prepared in the noida property CMS plan (PR #18); source-owned there to avoid duplicate edits. Shared publication pending. |
| 29 | Prepared in the mayfield-garden property CMS plan (PR #20); source-owned there to avoid duplicate edits. Shared publication pending. |
| 30 | Prepared in the mayfield-garden property CMS plan (PR #20); source-owned there to avoid duplicate edits. Shared publication pending. |
| 31 | Prepared in the mayfield-garden property CMS plan (PR #20); source-owned there to avoid duplicate edits. Shared publication pending. |
| 32 | Prepared in the sage property CMS plan (PR #21); source-owned there to avoid duplicate edits. Shared publication pending. |
| 33 | Prepared in the sage property CMS plan (PR #21); source-owned there to avoid duplicate edits. Shared publication pending. |
| 34 | Prepared in the sage property CMS plan (PR #21); source-owned there to avoid duplicate edits. Shared publication pending. |
| 35 | Implemented: seven CMS-backed Café Breeze locations, supplied covers and cuisine line, 7:00 AM–10:30 PM. Dining rooms remain property-specific. New venue records await shared publication. |
| 36 | Implemented: Asagao noon–10:30 PM, KLJ address, private dining for 10, wine/beer only. Linked under Japanese Guest Services in both languages. Venue copy awaits shared publication. |
| 37 | Partial: Explore links now open each hotel. Generic calls are labelled dining enquiries. Need approved restaurant phone numbers for each property before adding direct table-booking calls. |
| 38 | Implemented: Oasis branding, supplied floating capacities, HAYs/SAGE rows, no empty spacer rows and banquet contact. New Venue records await shared publication. |
| 39 | Implemented in Overall PR: Coming Soon section under Hotels/Stays with the three supplied names and dining details. Unconfirmed 15 November date omitted. |
| 40 | Partial: conflicting Sky Pavilion area/capacity claims removed pending approved figures. Waiting for image access for rooftop photo. |
| 41 | Implemented: exact approved seven-hotels banner sentence, with matching Japanese meaning. |
| 42 | Waiting for image access; approved Café Breeze replacement image required. |
| 43 | Implemented: seven-location CMS directory in both languages; new venue records await shared publication. |
| 44 | Waiting for image access; approved Warm Hug section replacement photo required. |
| 45 | Implemented: Café Breeze hours 7:00 AM–10:30 PM throughout shared content. |
| 46 | Waiting for image access; approved Mayfield Café Breeze photo required. |
| 47 | Waiting for image access; approved Café Breeze image required for Flavours section. |
| 48 | Implemented: remove unsupported vegan/gluten-free claims from restaurant and menu copy. |
| 49 | Implemented: Mayfield-specific map search destination; screenshot comparison pending image access. |
| 50 | Implemented: KLJ-specific second-floor Sector 83 address/map destination; screenshot comparison pending access. |
| 51 | Implemented: Café contact pair corrected to +91 9311751847 / 9217799245. |
| 52 | Implemented: Events Get in touch uses the supplied F&B contact pair, not central reservations. |
| 53 | Partial: HAYs 2,000 sq ft / 120 and SAGE 600 sq ft / 70 added; Aura, Sky Pavilion and KLJ lawn areas still need approved figures. |

## Cleanup and remaining inputs

The original matrix's remaining seating configurations and areas are retained
unless contradicted by the feedback; they are not newly verified facts. Sky
Pavilion's contradictory capacity is withheld. Approved missing areas, outlet
phone numbers and photos remain in the tracker. Requested access is pending for
the reference folder and restricted screenshot links. Coming Soon is owned by the
Overall PR; property-specific changes are owned by their respective tab PRs.

The matrix still uses the existing paired presentation content. Moving all
configuration facts into CMS is future consolidation, not an alternate source
introduced by this PR. Existing brand artwork remains pending approved
replacements where the review identified mismatches.

## Verification

208 Node tests, lint, TypeScript, locale/route audits and production build passed.
The venue plan applied locally and its replay reported zero changes. Desktop
(1440 px) and mobile (390 px) checks confirmed all seven locations, correct covers,
property links, dining hours and no horizontal overflow; the Japanese page also
rendered all seven locations with localized hours. Restricted replacement artwork
remains unchanged and is explicitly marked waiting for image access.
