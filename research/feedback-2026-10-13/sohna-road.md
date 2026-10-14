# AR Suites, Sohna Road feedback — October 13, 2026

Source: [review spreadsheet](https://docs.google.com/spreadsheets/d/1xkNLxPJpgDc476qDUIRtj90cWPHbTr-F3qXCybirASI/edit). Row numbers are the original spreadsheet rows.

This PR depends on the AIR feedback foundation (PR #11). The reviewed editorial plan is `scripts/data/property-feedback/sohna-road.json`, targeting only `ar-suites-sohna-road`. It reuses existing CMS records, local routes and media; it does not create replacement reviews or publish shared content.

| Row | Outcome |
| --- | --- |
| 2 | Partial: 33-suite and dining FAQs prepared. Detailed room categories/cards need approved inventory, descriptions and photos. |
| 3 | Prepared in CMS plan: Café Breeze 32 covers, 7:00 AM–10:30 PM. |
| 4 | Prepared in CMS plan: in-room dining 7:00 AM–10:30 PM. |
| 5 | Implemented in Overall PR: reservations@ahujaresidency.com replaces the general enquiry email. |
| 6 | Prepared in CMS plan: remove the 13-image borrowed gallery and retain identified Sohna Road photos. |
| 7 | Partial: JMD Imperial view removed from the property gallery. Correct facade/signage replacement awaiting image access. |
| 8 | Implemented in F&B PR: Sohna Road included in seven Café Breeze locations. |
| 9 | Partial: requested amenities prepared. Existing review-link UI is present; verified property Google review destination still required. |
| 10 | Partial: existing connectivity copy retained (Sohna Road, NH-8, KMP, Mumbai Expressway). Approved attraction/airport/transit distances still required. |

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
