# Production-to-Vercel public-route parity

Captured at `2026-08-09T23:30:38.081886+00:00` against:

- Production: `https://ahujaresidences.com/`
- Replica: `https://ahuja-residences-website.vercel.app/`
- Canonical mapping input: [`URL_MIGRATION.md`](../../URL_MIGRATION.md)
- Row-level results: [`live-parity-2026-08-09.csv`](live-parity-2026-08-09.csv)
- Machine-readable summary: [`live-parity-2026-08-09.json`](live-parity-2026-08-09.json)

This is an immutable dated snapshot. The CSV embeds the route status, expected path,
and outcome used during capture; the living `URL_MIGRATION.md` inventory may contain
newer decisions and must not be rewritten to match this historical evidence.

## Verdict

The deployed replica is **not one-to-one with the current public production site**.

The current English production sitemap has 170 URLs. The replica provides a local
page or verified local redirect for 125 of them, and one additional URL (`/careers/`)
hands off to Zoho Recruit. The remaining 44 English sitemap URLs do not have a
one-to-one outcome: 32 Web Stories return 404 and 12 legacy testimonial taxonomy
queries silently render the homepage.

Production also exposes 123 observed Japanese routes. All 123 return 404 on the
replica even though the replica header still displays a `JA` link to `/ja/`.

Across the combined 293 production English and Japanese routes, 125 stay on a valid
replica route, one reaches an external careers handoff, 155 return 404, and 12 are
homepage soft fallbacks. The strict local route coverage is therefore 125/293
(42.7%). This number measures route outcomes, not full visual or transactional
parity.

## One-to-one coverage map

| Production group | Routes | Replica result | One-to-one assessment |
| --- | ---: | --- | --- |
| Standard pages | 24 | 22 live, 1 local redirect, 1 external handoff | Route coverage exists, but careers leaves the app and several page headings/metadata differ. |
| Properties and property search | 42 | 42 live | All paths respond. The 41 property titles match; production does not expose comparable server-rendered H1s. Search-listing headings differ. |
| Blog and News details | 58 | 58 live | 57 match both title and H1; 1 has a partial heading match. |
| Content archives | 2 | 1 live, 1 local redirect | `/blogs/news/` is live and legacy `/blogs/blog/` redirects to `/blogs/`. |
| Web Stories | 32 | 32 hard 404s | Missing. Each needs an approved build, redirect, or retirement outcome. |
| Legacy testimonial taxonomy queries | 12 | 12 homepage soft fallbacks | Missing as distinct destinations. HTTP 200 is not parity because the query is ignored. |
| Observed Japanese routes | 123 | 123 hard 404s | Missing. Build the locale or remove the selector and approve route outcomes. |
| Local canonical and compatibility routes | 22 | 16 live, 6 redirects | All intended local destinations respond; all six tested legacy source variants redirect correctly. |

The complete one-row-per-mapping evidence is in the CSV. It records source and
expected paths, inventory status, response/final URL, title, H1, language, canonical,
image/form/JSON-LD counts, and the route and semantic comparison results.

## Confirmed route failures

### Hard 404s

- All 32 indexed `/web-stories/.../` routes.
- All 123 observed `/ja/.../` routes, including `/ja/` itself.

### Soft homepage fallbacks

All 12 indexed `/?ktspcategory=...` testimonial taxonomy URLs return the English
homepage on the replica with HTTP 200. A successful status code therefore overstates
coverage. These routes need specific redirects, replacements, or retirement responses.

### External handoff

`/careers/` redirects to `https://ahujaresidences.zohorecruit.in/jobs/Careers`.
This is reachable, but it is not a one-to-one local copy of the production careers
page and its ownership/launch outcome remains unapproved.

## SEO and machine-readable gaps

- Replica `/sitemap.xml` returns 404.
- Replica `/robots.txt` returns 404.
- Only 41 of the 154 production-live/replica-live comparable responses expose a
  canonical URL on the replica.
- Production exposes JSON-LD on 299 of the 309 live mapped responses; the replica
  exposes none on the 154 comparable live responses.
- The English header exposes `JA` even though `/ja/` is a hard 404.

The JSON-LD counts measure markup presence only. They do not validate schema quality.

## Content comparison boundary

Of the 154 rows where both production and the replica returned a comparable live
destination, 73 matched both normalized title and H1, 64 matched one of those fields,
and 17 matched neither. Twelve of the 17 are the known taxonomy soft fallbacks. Other
heading differences include the homepage, booking confirmation, Banquets, property
search, and the Blog archive.

These heading checks catch generic shells and obvious mismatches; they do not prove
pixel, copy, media, responsive, interactive, timed-state, accessibility, form, or
booking parity. Browser checks confirmed the homepage navigation shape, a property
detail, a Blog detail, the Japanese 404, a Web Story 404, and a taxonomy homepage
fallback. Full visual and behavior approval remains a separate template-by-template
review.

## Required outcomes before one-to-one parity can be claimed

1. Assign each Web Story an explicit build, redirect, or retirement outcome and
   implement it without a homepage fallback.
2. Build and editorially own all required Japanese routes, or hide the language
   selector and approve explicit redirect/retirement outcomes for every Japanese URL.
3. Replace the 12 testimonial taxonomy homepage fallbacks with intentional outcomes.
4. Add and verify sitemap, robots, canonical, and structured-data output from the same
   route/content sources used by guests.
5. Approve or replace the external careers handoff.
6. Complete visual, responsive, interaction, content, and booking-handoff reviews for
   each shared page template before treating route presence as page parity.

The public-route parity item in [`ROADMAP.md`](../../ROADMAP.md) owns these exit
criteria. [`URL_MIGRATION.md`](../../URL_MIGRATION.md) remains the canonical place
for each route's final keep, redirect, replace, or retirement decision.

## Ponytail cleanup audit

This slice follows the pinned [Ponytail reference](../../third_party/ponytail/README.md):

- The audit is required because source-route presence did not detect hard 404s or
  homepage soft fallbacks on the deployed replica.
- It reuses `URL_MIGRATION.md` as the route source and the existing public-site HTML
  parser; it does not introduce a second inventory or parser. Its small standard-
  library CSV writer emits repository-safe LF line endings.
- It uses only the Python standard library and adds no dependency, runtime route,
  configuration layer, service, or speculative extension point.
- One script produces the row-level CSV and its small summary using the repository's
  existing dated-evidence pattern. One standard-library test covers the non-trivial
  inventory, redirect, and soft-fallback logic.
- The title/H1 homepage signature is a deliberate bounded heuristic documented with
  a `ponytail:` comment and an explicit upgrade condition.

## Reproduction

Do not overwrite this dated capture. Run a fresh audit from the repository root with
a new date; the script refuses existing output paths unless `--force` is explicit:

```bash
python3 -m unittest scripts/test_audit_live_parity.py
python3 scripts/audit_live_parity.py \
  --output research/public-site/live-parity-YYYY-MM-DD.csv
```

This is dated public evidence. Re-run it immediately before cutover because either
host can change independently.
