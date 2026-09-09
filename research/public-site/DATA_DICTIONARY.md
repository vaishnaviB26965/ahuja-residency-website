# Public-site dataset dictionary

The crawler reads the public XML sitemaps and each listed HTML page. Counts describe
markup returned to the crawler unless a dated analysis explicitly says it came from
a browser run.

## `summary.json`

| Field | Meaning |
| --- | --- |
| `captured_at` | UTC time when the crawl began |
| `source` | Sitemap index used for discovery |
| `urls` | Discovered sitemap URLs |
| `successful` | URLs returning HTTP 200 |
| `errors` | Requests or parses that raised an error |
| `sitemaps` | URL count grouped by child sitemap |

## `pages.csv`

| Field | Meaning |
| --- | --- |
| `sitemap` | Child sitemap containing the URL |
| `url` | Discovered URL |
| `status` | HTTP response status |
| `final_url` | URL after redirects |
| `elapsed_ms` | request duration in the crawl environment |
| `html_bytes` | downloaded HTML response size |
| `content_type` | response content type |
| `title` | HTML title text |
| `description` | meta description |
| `canonical` | canonical link target |
| `robots` | meta robots value |
| `lang` | HTML document language |
| `h1_count` | number of non-empty H1 elements |
| `h1` | H1 text, joined with ` \| ` when multiple exist |
| `images` | image elements in returned markup |
| `images_missing_alt` | image elements with missing or blank alt text |
| `forms` | form elements |
| `scripts` | script elements |
| `stylesheets` | stylesheet link elements |
| `jsonld` | JSON-LD script elements |
| `generators` | public generator metadata |
| `error` | request or parse error, if any |

## Relationship files

- `internal-links.csv`: `source` page and normalized internal `target`; fragments are
  removed, but query strings are retained.
- `media.csv`: page URL and absolute media URL found in `src`, `data-src`, or `srcset`.
- `external-domains.csv`: external domain and total link occurrences across the crawl.
- `booking-handoffs-2026-07-16.csv`: source property page, observed provider and
  host, provider property ID, and provider chain ID where present. This browser-derived
  file is dated because destinations are generated only after submitting the rendered
  booking form and are not visible in static page links.
- `wordpress-components-2026-07-16.csv`: components detectable from public asset
  paths, generator metadata, sitemaps, or unresolved markup. `pages_observed` is the
  number of crawled pages exposing an asset path, not proof of activation or use.

## `live-parity-YYYY-MM-DD.csv`

The live-parity dataset uses the route rows in `URL_MIGRATION.md` as its input and
checks the production and deployed-replica destinations. Each dated CSV preserves the
inventory values used for that run; later changes to the living inventory do not
retroactively change the evidence.

- Inventory fields preserve the canonical section, production URL, expected local
  path, status, and intended outcome.
- `route_result` distinguishes live routes, verified redirects, external handoffs,
  hard missing routes, unexpected redirects, request errors, and homepage soft
  fallbacks.
- `semantic_result`, `title_match`, and `h1_match` are normalized heading checks for
  catching generic shells. They are not a full content or visual comparison.
- Production and replica field groups record HTTP/final URL, request time, title, H1,
  language, canonical, image/form/JSON-LD counts, and request error.
- The paired `.json` file contains capture roots, row totals, result totals, and route
  results grouped by canonical inventory section.

## Limitations

- Sitemap discovery does not find orphaned or authenticated pages.
- Static HTML counts can differ from the rendered browser DOM.
- Lazy-loaded, background, video, CSS, and API-delivered assets may be incomplete.
- Request timing is not field performance or Core Web Vitals.
- Generator metadata can be absent, cached, misleading, or outdated.
- Backend-only plugins and code that emits no public evidence cannot be inventoried
  without authenticated hosting or WordPress access.
- A successful response does not prove content quality, accessibility, security, or
  operational correctness.
- Heading matches do not prove copy, media, responsive, visual, interaction, form, or
  booking parity. Query-bearing URLs can return a homepage with HTTP 200; the parity
  audit classifies known cases separately instead of counting them as live pages.
