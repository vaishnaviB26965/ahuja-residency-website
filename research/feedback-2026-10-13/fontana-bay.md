# AR Suites, Fontana Bay feedback — October 13, 2026

Source: [review spreadsheet](https://docs.google.com/spreadsheets/d/1xkNLxPJpgDc476qDUIRtj90cWPHbTr-F3qXCybirASI/edit). Row numbers are the original spreadsheet rows.

This PR depends on the AIR feedback foundation (PR #11). The reviewed editorial plan is `scripts/data/property-feedback/fontana-bay.json`, targeting only `ar-suites-fontana-bay`. It reuses existing CMS records, local routes and media; it does not create replacement reviews or publish shared content.

| Row | Outcome |
| --- | --- |
| 2 | Prepared in CMS plan: 24 One BHK Suites + 5 Single Deluxe Rooms, including inventory FAQs. |
| 3 | Prepared in CMS plan: suites have kitchenettes; existing room descriptions retained. New detailed descriptions need approved copy. |
| 4 | Prepared in CMS plan: LED TVs replaces LCD TVs. |
| 5 | Prepared in CMS plan: remove round-the-clock dining claim; hours 7:00 AM–10:30 PM. |
| 6 | Prepared in CMS plan: remove Fitness centre amenity. |
| 7 | Prepared in merged PR #10 amenity copy edits: Kitchen capitalization. Verified locally; shared CMS publication pending. |
| 8 | Prepared in CMS plan: Café Breeze 36 covers and restaurant/IRD hours 7:00 AM–10:30 PM. |

## Publication and verification

The plan is restricted to the opted-in disposable Docker fixture. Shared content
requires authenticated Production CMS publication after review and merge, as
described in DEPLOYMENT.md; these statuses mean prepared for review, not live.

The property feedback regression suite validates route identities, localized
additions, copy anchors, relationship scope, media retention and replay safety.
The plan was dry-run, applied locally and replayed without further changes.
New Japanese additions have matching translations; the meeting deferred a broad
review of existing Japanese editorial copy.

Reference access was requested for the linked folder and restricted screenshots.
Items that require those assets remain open in the Sheet; do not substitute
unrelated photos or invent unsupported facts.

The capitalization change is already recorded in `scripts/data/amenity-copy-edits.json` from merged PR #10. Include that reviewed CMS edit at publication; its local rehearsal is not evidence of shared publication.
