# AIR feedback review — October 13, 2026

Source: [AIR feedback](https://docs.google.com/spreadsheets/d/1xkNLxPJpgDc476qDUIRtj90cWPHbTr-F3qXCybirASI/edit?gid=0#gid=0).
Row numbers refer to the spreadsheet rows, which remain unchanged when the status
column is inserted.

## Implemented for review

- Rows 7–9: correct Café Breeze's name, cuisine, 7:00 AM–10:30 PM hours,
  36 covers and indoor/terrace seating; add round-the-clock in-room dining;
  describe Oasis Banquet Hall (2,000 sq ft, 120 floating), Aura 1 & 2 and
  Sky Pavilion with the supplied banquet enquiry number.
- Row 10: use a property-specific Sky Pavilion amenity without renaming the shared
  Rooftop Lounge record for other hotels. Replace AIR's four generic FAQ selections
  with two property-specific dining/event questions, with complete EN/JA additions.
- Restore the existing CMS FAQ components, anchors, styling, mapping, editor label
  and regression checks after Akshay explicitly approved restoring requested FAQs.
  This reuses CMS-selected content and requires no schema migration.

The editorial plan preserves existing block IDs, unrelated copy, booking settings,
media records and public route identity. New amenity and FAQ records use stable
keys so a local rehearsal can be repeated. The runner refuses shared/hosted targets,
requires the opted-in loopback Docker identity and never deletes reusable records.
Production publication remains the separate release step owned by ROADMAP.md.

## Dependencies and unresolved items

- Rows 2, 3 and 5: approved Sky Pavilion/Café Breeze replacement photos remain
  inaccessible. Viewer access was requested for the Ref Pics folder and the
  individual screenshot links. Do not claim a photo replacement is complete.
- Rows 4 and 6: the shared Café Breeze hours and banquet table corrections belong
  to the F&B tab PR. Aura 1 & 2/Sky Pavilion areas and the conflicting 40/50 capacity
  need approved figures; the feedback supplies no resolved value.
- The meeting retained the long homepage and deferred a broader Japanese editorial
  review. Existing Japanese paragraphs are not presented as newly reviewed copy.

## Verification

The existing public AIR page was inspected at desktop and mobile sizes before
the change. The private local fixture contains the retained property and its real
relationships. Regression coverage checks exact text anchors, replay safety,
unchanged IDs/URLs, localized additions, amenity scope and required media retention.

Validated: 206 Node tests, locale/route audit, lint, TypeScript and production build.
The local build used two workers to respect the disposable database connection
limit. Replaying AIR's plan reported no further changes. Desktop (1440 px) and
mobile (390 px) preview checks confirmed the supplied facts and native FAQ keyboard
expansion. Shared publication has not been performed.

Final cross-tab browser verification found that redesigned pages intentionally hide legacy prose when a new overview exists. Reviewed additions now use the existing localized fact-list block, so they remain visible in both variants without exposing superseded introductory copy. Regression coverage includes this rendering contract and replay stability.
