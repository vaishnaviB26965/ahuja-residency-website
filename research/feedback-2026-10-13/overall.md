# Overall website feedback — October 13, 2026

Source: [Overall tab](https://docs.google.com/spreadsheets/d/1xkNLxPJpgDc476qDUIRtj90cWPHbTr-F3qXCybirASI/edit?gid=819346102). Depends on AIR foundation PR #11. Original row numbers are unchanged.

## Row outcomes

| Row | Outcome |
| --- | --- |
| 2 | Waiting for image access: approved AIR / AR Suites / Ahuja Residency sub-brand logo artwork is needed. |
| 3 | Retained the long homepage, following the explicit decision in the review meeting. |
| 4 | Needs product/design input: approved offers, package terms, validity and booking destination are required before publishing an Offers page. |
| 5 | Implemented: CMS-managed Coming Soon section and Stay navigation link for the three supplied upcoming hotels. Shared schema applied October 14; announcement publication remains pending. Unconfirmed date omitted. |
| 6 | Implemented: Weddings is now explicit in Dining & Events navigation, linking to the existing local banquets page. |
| 7 | Needs booking-engine integration: same-page rates require the certified provider availability/rates API. Existing booking handoff preserved. |
| 8 | Implemented: Careers redirects to the supplied PeopleStrong portal; browser verified the Candidate Portal destination. |
| 9 | Implemented: Meetings and events help copy now includes Gurugram, New Delhi and Pune. |
| 10 | Implemented: dedicated Serviced apartments help route. Existing serviced-apartment FAQ group retained. |
| 11 | Implemented in public copy: reservations@ahujaresidency.com. Matching Site Settings email prepared in the local CMS plan; shared publication pending. |
| 12 | Implemented: corporate office phone corrected to +91 124 7177445. |
| 13 | Implemented: Dharmesh Mehta phone corrected to +91 9910809659. |
| 14 | Implemented shared brand typography and color tokens from the supplied guide: Marcellus, Jost and Regal Blue #063A72. Approved logo/artwork replacements still await image access. |
| 15 | Implemented: homepage introduction reuses the existing corporate description. Founder history remains on About; later story placement needs the collective editorial decision. |
| 16 | Needs design/content input: approved vertical-specific slide copy and imagery. Existing hero retained. |
| 17 | Prepared in CMS plan: AIR, then AR Suites, then Ahuja Residency, preserving the editorial order within each group. Verified locally; shared publication pending. |
| 18 | Implemented: Manish Kumar removed from the team in both language datasets. |
| 19 | Needs approved biographies, roles and portraits for Medha, Namrata, Jai and Sohan before adding their profiles. |
| 20 | Waiting for image access: approved sister-company logo artwork required; no logos recreated. |
| 21 | Implemented: removed the grid background that produced grey empty cells; borders now surround actual contacts only. Desktop/mobile checked. |
| 22 | Implemented: group copy uses Ahuja Residences. Individual property names, legal company names and historical names remain accurate. |

## Evidence and release boundaries

The meeting retained the long homepage and deferred broader Japanese editorial
review. The supplied Ahuja Brand Guidelines OP4.pdf identifies Regal Blue
#063A72 (page 12), Marcellus Regular headlines (page 14), and Jost body/subheads
(pages 15–16). Existing corporate introduction copy is retained in the original
home content and now reused by the review variant, instead of maintaining a
second founder-history introduction. Current public homepage copy was checked
against https://ahujaresidences.com/. Approved logo artwork is still required.

Coming Soon is a Site Settings array with only localized name and description.
It is an announcement list, without fabricated Property records, prices, booking
links or a promised opening date. Editors can update it without code changes.
The additive migration is `20261014_050934_upcoming_hotels`; its up/down/up
statements were rehearsed on an isolated full local restore, preserving core
content counts (41 Properties, 1,085 Media, 21 Venues, 89 FAQs, 4 Pages). It was
also rehearsed against a fresh isolated restore of the shared CMS, then applied
once to the shared schema before the Overall merge. Existing shared core counts
were preserved; [DEPLOYMENT.md](../../DEPLOYMENT.md) records the backup evidence.
No shared editorial content was published.

`scripts/data/overall-feedback.json` owns the reviewed local content plan. The
runner refuses hosted/shared targets. Its dry-run, local application and replay
passed; replay reported zero changes. Follow DEPLOYMENT.md for the pending
authenticated Production CMS publication. The new array was migrated before the
application queries it. A down
migration drops announcement data; retain a backup if rollback is required.

## Verification

208 Node tests, lint, TypeScript, locale/route audits and production build passed.
Browser checks confirmed Marcellus/Jost and #063A72, hotel category order, the
three CMS announcements, corrected contact email/phones, and removal of the
empty grey grid backgrounds at desktop/mobile sizes. The Careers redirect reached
the supplied PeopleStrong Candidate Portal. Shared publication remains pending.

[Final cross-tab verification and PR map](verification.md) records the combined
checks and spreadsheet preservation evidence.
