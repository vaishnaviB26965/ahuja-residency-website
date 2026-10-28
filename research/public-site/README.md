# Public-site source evidence

Dated reconstruction evidence from `ahujaresidences.com`, not current analytics,
operating instructions or proof of the rebuilt deployment. The July 16 crawl
covered 165 sitemap URLs and 41 Properties; exact capture details are in
[summary.json](summary.json). Current URL outcomes belong in
[URL_MIGRATION.md](../../URL_MIGRATION.md).

## Retained references

- [Booking handoff contract](booking-redirects-2026-08-21.md) — observed providers,
  identifiers, date/occupancy and tracking behavior
- [Property defect ledger](property-detail-content-2026-08-03.md) — historical
  source conflicts requiring reconciliation with current CMS/owner approval
- [DATA_DICTIONARY.md](DATA_DICTIONARY.md) — dataset fields and limitations
- [WordPress source map](../wordpress-current-state-map-2026-07-31.md) and
  [functional audit](../wordpress-functionality-audit-2026-09-26.md) — authenticated baseline

## Datasets

| File | Evidence |
| --- | --- |
| [pages.csv](pages.csv) | Status, metadata, headings, forms, scripts/media and structured data |
| [internal-links.csv](internal-links.csv) / [external-domains.csv](external-domains.csv) | Link relationships and external dependencies |
| [media.csv](media.csv) | Page-to-media relationships |
| [booking-handoffs-2026-07-16.csv](booking-handoffs-2026-07-16.csv) | Rendered provider destinations |
| [wordpress-components-2026-07-16.csv](wordpress-components-2026-07-16.csv) | Publicly detectable components |
| [property-template-matrix-2026-08-03.csv](property-template-matrix-2026-08-03.csv) | All 41 property template/action variants |
| [property-google-reviews-2026-08-03.csv](property-google-reviews-2026-08-03.csv) | Twelve observed property-specific review destinations |
| [live-parity-2026-08-09.csv](live-parity-2026-08-09.csv) / [summary](live-parity-2026-08-09.json) | Historical production/replica comparison; old failures are not current status |

Refresh public evidence when freshness matters:

```bash
python3 scripts/audit_public_site.py
python3 scripts/audit_live_parity.py --output research/public-site/live-parity-YYYY-MM-DD.csv
```

The first refreshes undated crawl files. The second requires a new dated output
and refuses overwriting existing CSV/JSON. Review dataset diffs; a public crawl does
not establish delivery, private workflows, ownership, revenue or media rights.
