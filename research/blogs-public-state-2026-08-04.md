# Blog public-state evidence — 2026-08-04

Historical reconstruction evidence. Payload Posts replaced these temporary
snapshots on 2026-08-30, including four later Blog articles; see the
[migration record](staging-cms-verification-2026-08-22.md#blog-and-news-cms-migration--2026-08-30).
The original counts and file paths below describe the capture, not current storage.

Read-only inspection and export of the public WordPress REST API established the
current Blog reconstruction dataset. No WordPress content, settings, files, or
accounts were changed.

## Inventory and source

- The public `blog` category is WordPress category `18` and contains 49 published
  posts.
- The read-only source endpoint was
  `https://ahujaresidences.com/wp-json/wp/v2/posts?categories=18&per_page=100&_embed=1`.
- The API supplied each post's canonical slug, publication date, title, excerpt,
  complete article body, featured-media attachment and dimensions, media alt text,
  tags, and Yoast title and description.
- The public archive orders posts by publication date descending, shows nine posts
  per page, and spans `/blogs/` plus `/blogs/page/2/` through `/blogs/page/6/`.
- Production detail routes use `/blogs/{slug}/`. All 49 observed Blog slugs now have
  matching local routes.

## Safe snapshot normalization

The temporary frontend snapshot is stored in
`src/app/(frontend)/blogs/blog-content.generated.json`. Runtime rendering does not
fetch WordPress or insert WordPress HTML.

The source article bodies were reduced to typed semantic blocks: paragraphs,
level-two and level-three headings, ordered and unordered lists, links, and tables.
Links back to `ahujaresidences.com` were converted to their equivalent local
paths. Scripts, inline styles, WordPress widgets, archive selectors, and Elementor
layout markup were discarded.

Eighteen occurrences of nine retired or malformed internal destinations were
normalized to verified local canonical routes. These covered legacy
`/hotel-suites/` property paths, `residences` versus `residency` property slugs,
the former KLJ Square aliases, and two article links that omitted the `/blogs/`
prefix. A local link audit then resolved every retained internal article link.

Four older posts embedded the article in an Elementor text widget alongside recent
post and archive widgets. Ten additional older posts wrapped the article in nested
`vce-post-description--excerpt` containers. For all 14, only the deepest article
body was retained. The resulting 49-post snapshot contains 1,303 semantic blocks;
no post has an empty body.

Archive summaries use the same 25-word truncation observed on production rather
than exposing the longer REST excerpt or its WordPress “Continue reading” link.

## Temporary boundaries

- Copy and metadata remain a frontend snapshot until approved Posts are imported
  into Payload and connected to the same route components.
- Featured images still use the verified production `wp-content/uploads` sources.
  Import them into Ahuja-owned storage through the media migration ledger before
  WordPress retirement.
- The snapshot covers Blog posts only. The separate nine-post News snapshot and
  detail-route evidence are recorded in `news-public-state-2026-08-04.md`.
