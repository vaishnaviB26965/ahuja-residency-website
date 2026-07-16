# Public-site research

Reproducible snapshot of the crawlable Ahuja Residences website.

Source: `https://ahujaresidences.com/sitemap_index.xml`

- `summary.json` records capture time, URL counts, and crawl success.
- `pages.csv` contains page-level metadata, headings, size, forms, scripts, styles,
  images, structured-data count, and generator disclosures.
- `external-domains.csv` counts external domains linked from crawled pages.
- `internal-links.csv` records the public internal link graph.
- `media.csv` records image references by page.

Refresh from the repository root:

```bash
python3 scripts/audit_public_site.py
```

This is dated public evidence, not live analytics. Check `summary.json` before using
the data and rerun the crawler when freshness matters.
