# Public-site audit

Reproducible public evidence from the current Ahuja Residences website.

Source: `https://ahujaresidences.com/sitemap_index.xml`
Captured: `2026-07-16` (exact UTC timestamp in `summary.json`)

## Snapshot

- 165 sitemap URLs crawled successfully
- 41 public property pages analyzed
- 16 rendered hotel booking handoffs traced
- 4,480 internal-link relationships recorded
- 6,234 page-to-media references recorded
- 21 externally linked domains recorded

## Analysis

- [`findings-2026-07-16.md`](findings-2026-07-16.md) — decisions supported by
  the evidence and questions that still require private access
- [`technical-2026-07-16.md`](technical-2026-07-16.md) — stack, delivery weight,
  third parties, response headers, and technical risks
- [`content-model-2026-07-16.md`](content-model-2026-07-16.md) — property content
  inventory, repeated defects, and proposed structured-data boundary
- [`ux-booking-2026-07-16.md`](ux-booking-2026-07-16.md) — navigation, discovery,
  enquiry behavior, booking unknowns, and mobile observations
- [`property-detail-content-2026-08-03.md`](property-detail-content-2026-08-03.md) —
  complete published-property template coverage, review-state defects, and the
  temporary local detail-page data boundary
- [`property-template-matrix-2026-08-03.csv`](property-template-matrix-2026-08-03.csv) —
  all 41 properties mapped to the verified shared visual template, action variant,
  booking provider, and optional content modules
- [`property-google-reviews-2026-08-03.csv`](property-google-reviews-2026-08-03.csv) —
  the 12 real property-specific Google Reviews destinations exposed by production;
  no link was observed on the other 29 property pages
- [`live-parity-2026-08-09.md`](live-parity-2026-08-09.md) — dated production-to-
  Vercel route coverage verdict, confirmed hard 404s, soft homepage fallbacks, and
  SEO/machine-readable gaps

## Dataset

- [`summary.json`](summary.json) — capture time, source, URL totals, and crawl outcome
- [`pages.csv`](pages.csv) — page-level status, metadata, headings, weight, forms,
  scripts, styles, images, structured data, and generator disclosures
- [`internal-links.csv`](internal-links.csv) — source-to-target internal link graph
- [`media.csv`](media.csv) — page-to-media references
- [`external-domains.csv`](external-domains.csv) — linked external-domain counts
- [`booking-handoffs-2026-07-16.csv`](booking-handoffs-2026-07-16.csv) — rendered
  hotel booking destinations and external property identifiers
- [`wordpress-components-2026-07-16.csv`](wordpress-components-2026-07-16.csv) —
  publicly detectable themes, plugins, page coverage, and apparent purpose
- [`live-parity-2026-08-09.csv`](live-parity-2026-08-09.csv) — all 315 dated mapping
  rows with production and replica response, redirect, heading, canonical, form,
  media, and JSON-LD evidence
- [`live-parity-2026-08-09.json`](live-parity-2026-08-09.json) — parity totals and
  route outcomes grouped by inventory section
- [`DATA_DICTIONARY.md`](DATA_DICTIONARY.md) — field definitions and limitations

These files can support URL migration, redirect planning, content modeling, media
inventory, SEO remediation, performance work, and future before/after comparisons.

## Refresh

```bash
python3 scripts/audit_public_site.py
```

Run from the repository root. It refreshes `summary.json`, `pages.csv`,
`internal-links.csv`, `media.csv`, and `external-domains.csv`. The dated booking and
WordPress-component inventories require separate browser/public-code verification.
Review diffs and add new dated analysis only when conclusions materially change.

Refresh the deployed-replica comparison separately with:

```bash
python3 scripts/audit_live_parity.py \
  --output research/public-site/live-parity-YYYY-MM-DD.csv
```

The command refuses to overwrite an existing dated CSV or its paired JSON summary;
use a new date unless replacement is intentional and reviewed.

## Evidence boundary

This is dated public evidence, not live analytics or an authenticated system audit.
It does not establish traffic, rankings, conversion, revenue, CMS workflows, lead
routing, hosting operations, or booking/PMS/payment/CRM capabilities. Check
`summary.json` before use and rerun the crawler whenever freshness matters.
