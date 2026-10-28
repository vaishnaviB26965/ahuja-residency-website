# Legacy WordPress source map — July 31, 2026

Dated read-only admin, public REST/sitemap and targeted FTP evidence. No content,
settings, files, users, bookings or enquiries were changed. FTP permissions may
permit writes; read-only describes the operations performed. This map locates
legacy source material; [README.md](../README.md) describes the rebuilt application.

## Source ownership

| Content/system | Legacy source |
| --- | --- |
| Standard pages | WordPress `page` records, Elementor/theme data and post meta |
| Blog/News | `post`, categories/tags, SEO metadata and Media relationships |
| Properties | `ap_product`, dynamic field-definition records, taxonomies and post meta |
| Property schema | `ap_custom_field`, `ap_custom_category`, `ap_group_field`, branch assignments and Advanced Product plugin behavior |
| Property presentation | Kamper parent theme, Kamper child overrides and configured display options |
| Media | Upload files, WordPress attachments and external asset hosts |
| SEO/routing | Yoast, Redirection and permalink configuration |
| Languages | TranslatePress and language data |
| Enquiries | Contact Form 7, AFI rules and WP Mail SMTP; see [routing evidence](wordpress-enquiry-routing-2026-09-26.md) |
| Booking | BookMyStay / Sabre SynXis; see [handoff contract](public-site/booking-redirects-2026-08-21.md) |
| Tracking | GTM/Analytics/Ads, Meta Pixel, Clarity/Bing and reCAPTCHA |
| Operations | Hostinger/LiteSpeed, caches, Wordfence, UpdraftPlus and logs |

Capture inventory: 24 standard pages, 49 Blog posts, nine News posts, 41 published
Properties (16 hotels/25 apartments), 12 draft Properties, 22 Accordions, six native
jobs and four legacy Services. Later inventories expanded Blog/Web Story counts;
use [URL_MIGRATION.md](../URL_MIGRATION.md) for retained route identities.

## Property implementation

All published Properties use the Accommodation branch. `ap_category` mixes type
and city; a second Location taxonomy duplicates cities. Four unused Services terms
(BBQ, Camp Fire, Free Coffee, Safe Tent) are not active property requirements.
Hotels use day-based stay terms, apartments month-based terms; Parklane lacks the
hotel `10+ Days` assignment. These explain the legacy browse classification, not
approved minimum-stay/availability data.

The plugin generates fields through an older ACF-style API: definitions and grouping
live in database records, not only PHP. Exporting `ap_product` posts alone loses
field meaning/display rules. Price/inventory capabilities in plugin code do not
prove business use.

Template lookup: child theme → parent theme → TemPlaza → plugin defaults.
The two child overrides are:

- `wp-content/themes/kamper-child/advanced-product/templates/archive.php`
- `wp-content/themes/kamper-child/advanced-product/templates/single/single-style3.php`

Parent `kamper` and `plugins/advanced-product` supply remaining templates/schema.
Page builders, caches, generated thumbnails, operational logs and vendor demos
are reference material, not content or dependencies to reproduce in the rebuild.

## Editorial and media evidence

The observed workflow was agency drafting → Ahuja preview approval → agency
publication. Future owner/editor/publisher responsibility still requires explicit
handover; existing CMS roles do not assign business accountability.

- [Property index](wordpress-property-index-2026-07-31.csv) — names/types/cities,
  URLs and observed actions
- [Property-media index](wordpress-property-media-index-2026-07-31.csv) — 1,724
  relationships / 585 media families, source retrieval and role/alt/sharing hints
- [Public datasets](public-site/README.md) — page/link/media/component evidence

The public crawl found external `digitactix.co.in`, Storyasset and theme-demo media.
The property index includes 117 externally hosted relationships. These are migration
candidates, not rights approvals; match approved originals and verify attribution,
property identity and alt text before use.

## External and dormant surfaces

The July capture exposed both native jobs and Zoho; later current recruitment
outcomes belong in the URL map. September's [functionality audit](wordpress-functionality-audit-2026-09-26.md)
adds form fields, contacts, redirects and dormant tours/social-feed evidence.
Public markup cannot establish conversion definitions, consent, account ownership,
provider/PMS contracts or successful downstream delivery.

WordPress advertises `/mcp/mcp-adapter-default-server` and
`/mcp/mcp-oauth-server`; neither was invoked. Route presence does not establish a
safe usable integration. Confirm owner, authentication and scope before connecting.
