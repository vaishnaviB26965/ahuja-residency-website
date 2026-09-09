# News public-state evidence — 2026-08-04

Historical reconstruction evidence. Payload Posts replaced these temporary
snapshots on 2026-08-30, including four later Blog articles; see the
[migration record](staging-cms-verification-2026-08-22.md#blog-and-news-cms-migration--2026-08-30).
The original counts and file paths below describe the capture, not current storage.

Read-only inspection of the public News archive, representative detail pages, and
the WordPress REST API established the News reconstruction dataset. No WordPress
content, settings, files, or accounts were changed.

## Inventory and source

- The public `news` category is WordPress category `130` and contains 9 published
  posts.
- The read-only source endpoint was
  `https://ahujaresidences.com/wp-json/wp/v2/posts?categories=130&per_page=100&_embed=1`.
- The API supplied each canonical slug, publication date, complete body, featured
  media attachment and dimensions, and Yoast metadata. Production archive markup
  supplied the displayed author and card order.
- Production detail routes use `/blogs/{slug}/`, not a nested `/blogs/news/{slug}/`
  path. All 9 observed News slugs now render through the shared local dynamic route.
- Seven older entries are short press-note or external-publication summaries. The
  two November 2025 entries contain three paragraphs each. The reconstruction keeps
  the complete published bodies and does not invent missing editorial copy.

## Safe snapshot normalization

The temporary frontend snapshot is stored in
`src/app/(frontend)/blogs/news/news-content.generated.json`. Runtime rendering does
not fetch WordPress or insert WordPress HTML.

The source bodies were reduced to typed semantic paragraphs with inline emphasis
and links. Elementor containers and styling were discarded. Four links back to
Ahuja Residences were converted to equivalent local paths: three hotel detail pages
and Cafe Breeze. Both retained external publication/profile links remain external.
Every News route and retained internal link returned a local HTTP 200 during the
2026-08-04 audit.

The detail presentation follows the observed production pattern: an inset 16:9
featured image, centered Marcellus title, inset Jost article copy, sharing links,
and three recent related News posts. The related posts use a native scroll-snap
carousel with accessible controls rather than the production WordPress plugin.

## Temporary boundaries

- Copy and metadata remain a frontend snapshot until approved News records are
  imported into Payload and connected to the existing route component.
- Featured images still use verified production `wp-content/uploads` sources.
  Import approved masters into Ahuja-owned storage before WordPress retirement.
- WordPress media records contain no useful alt text for these nine featured images.
  The archive and detail layouts therefore treat the adjacent-title images as
  decorative until editors approve genuinely descriptive alt text, avoiding a
  duplicate announcement of the visible article title.
- Sharing URLs intentionally reference the public canonical production domain. The
  broader launch-domain metadata and canonical audit remains tracked in `ROADMAP.md`.
