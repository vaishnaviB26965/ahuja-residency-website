# Ahuja Residency SAGE feedback — October 13, 2026

Source: [review spreadsheet](https://docs.google.com/spreadsheets/d/1xkNLxPJpgDc476qDUIRtj90cWPHbTr-F3qXCybirASI/edit). Row numbers are the original spreadsheet rows.

This PR depends on the AIR feedback foundation (PR #11). The reviewed editorial plan is `scripts/data/property-feedback/sage.json`, targeting only `ahuja-residency-sage`. It reuses existing CMS records, local routes and media; it does not create replacement reviews or publish shared content.

| Row | Outcome |
| --- | --- |
| 2 | Prepared in CMS plan: remove park-facing claim from summary, overview and detail copy. |
| 3 | Prepared in CMS plan: remove Travel desk amenity and copy. |
| 4 | Prepared in CMS plan: remove Fitness centre, AQI, Green building, Meeting room and Conference room; retain separate Oasis banquet facility. |
| 5 | Partial: incorrect distance groups removed in CMS plan. Replacement surroundings need approved distances. |
| 6 | Prepared in CMS plan: SEO title uses Hotel instead of Guest House. |
| 7 | Prepared in CMS plan: Dining Room 36 covers, 7:00 AM–10:30 PM. |
| 8 | Prepared in CMS plan: in-room dining 7:00 AM–10:30 PM. |
| 9 | Prepared in CMS plan and F&B table: Oasis 600 sq ft / 70 floating; banquet enquiry number. |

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

Final verification also corrected the new-design hotel listing teaser, so the removed park-facing claim is not retained outside the detail page.
