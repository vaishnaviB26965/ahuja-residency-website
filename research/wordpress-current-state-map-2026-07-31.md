# Production WordPress current-state map

Captured: 2026-07-31

This is the high-level map of the Ahuja Residences production WordPress system
as observed on the capture date. Use [README.md](../README.md) for the rebuilt
application and [URL_MIGRATION.md](../URL_MIGRATION.md) for current route outcomes. It combines read-only WordPress admin observations, public REST and sitemap
evidence, FTP directory metadata, targeted reads of the property plugin and theme code,
and the dated public-site crawl.

## Read-only boundary

- No WordPress content, settings, users, plugins, forms, backups, or credentials were
  changed.
- No files were uploaded, edited, renamed, deleted, or given new permissions.
- FTP activity was limited to directory metadata and targeted file reads from the
  `advanced-product`, `kamper`, and `kamper-child` code directories.
- Public HTTP activity was limited to GET requests. No public or authenticated form was
  submitted.
- The discovered WordPress MCP routes were recorded but not invoked because their
  authentication and authorization are not yet understood.
- The FTP account may technically permit writes. "Read-only" describes the operations
  performed, not a server-enforced permission guarantee.

## What lives where

```mermaid
flowchart LR
    editors["Ahuja and agency editors"] --> admin["WordPress admin"]
    admin --> db["WordPress database<br/>pages, posts, properties, field definitions,<br/>taxonomies, SEO, translations, settings"]
    admin --> uploads["wp-content/uploads<br/>images and generated media"]
    schema["advanced-product plugin<br/>property engine and schema runtime"] --> render["WordPress rendering"]
    themes["Kamper parent + child theme<br/>templates and Ahuja overrides"] --> render
    db --> render
    uploads --> render
    render --> public["Public website"]
    public --> booking["BookMyStay / Sabre SynXis"]
    public --> leads["Forms / email / possible CRM or Sheets routing"]
    public --> marketing["Analytics, ads, social and reCAPTCHA vendors"]
```

| Area | Current source of truth | Implementation or storage | Public outcome | Migration direction |
| --- | --- | --- | --- | --- |
| Standard pages | WordPress database | `page` records, Elementor/theme data and post meta | Marketing and utility pages | Rebuild from approved structured blocks; preserve URL outcomes |
| Blog and news | WordPress database | `post`, categories, tags, SEO meta and media relations | `/blogs/...` articles | Import approved posts into a simple localized Posts collection |
| Properties | WordPress database | `ap_product`, dynamic field-definition records, taxonomies and post meta | `/hotels/...` and `/service-apartments/...` | Normalize into structured Payload property, location, room, amenity and media fields |
| Property schema | WordPress database plus plugin behavior | `ap_custom_field`, `ap_custom_category`, `ap_group_field`, branch assignments | Controls which fields exist and where they render | Export definitions and values, then translate business meaning instead of copying plugin internals |
| Property presentation | Filesystem plus database options | Kamper templates, two child-theme overrides and configured display options | Property archive/search/cards and detail pages | Recreate required guest-facing behavior as project-owned components |
| Media | Filesystem plus database metadata | `wp-content/uploads`, attachment records and external asset hosts | Images, galleries, SVGs and web-story media | Obtain approved masters and rights; import to Ahuja-owned object storage |
| SEO and routing | WordPress database and plugin configuration | Yoast, Redirection, custom permalink behavior, canonicals and sitemaps | Indexed URLs and redirects | Give every legacy URL an explicit keep/redirect/replace/retire outcome |
| Translations | WordPress database plus language files | TranslatePress and `wp-content/languages` | English/Japanese routes and hreflang | Confirm launch languages and translation ownership before import |
| Enquiries | WordPress database/configuration plus external destinations | Contact Form 7, redirect/integration plugins and SMTP | Contact, event and property enquiry flows | Identify destination and retention rules; keep guest data out of the CMS by default |
| Booking | External providers | BookMyStay and Sabre SynXis handoffs | Hotel booking journey | Keep provider-owned rates, availability, inventory and payments outside Payload |
| Tracking | WordPress/plugin settings and external containers | GTM, Google Analytics/Ads, Meta Pixel, Clarity/Bing and reCAPTCHA | Measurement and advertising | Inventory purposes and gate non-essential tags behind valid consent |
| Operations | Filesystem, host and plugin settings | Hostinger/LiteSpeed, caches, Wordfence, UpdraftPlus and logs | Delivery, security and recovery | Replace with documented Ahuja-owned hosting, monitoring and tested backups |

## Editorial content index

Counts below describe published production content unless stated otherwise.

| Collection | Count | Where it lives | Notes |
| --- | ---: | --- | --- |
| Standard pages | 24 | `page` records | Exact public paths below |
| Blog posts | 49 | `post` records in Blog category | Main recurring editorial workflow |
| News posts | 9 | `post` records in News category | No overlap with Blog |
| Properties | 41 | `ap_product` records | 16 hotels and 25 serviced apartments |
| Draft properties | 12 | `ap_product` records | Recorded for awareness; excluded from current migration scope |
| Accordions | 22 | `accordions` records | Includes property-specific FAQ content and broad hotel/apartment/Delhi entries |
| Job openings | 6 | `awsm_job_openings` records | Public URLs are inconsistent; careers also hands off to Zoho Recruit |
| Services | 4 | `service` records | Legacy property-like records under `/blogs/service/...` |
| Web stories | 30 URLs | MakeStories records | Count comes from the 2026-07-16 sitemap crawl |

The 24 published standard-page paths are:

```text
/
/about-us/
/asagao/
/banquets/
/banquets-and-lawns/
/blogs/
/booking-confirmation/
/cafe-breeze/
/careers/
/contact-us/
/faqs/
/food-beverages/
/gurugram/
/hospitality-services/
/managed-housing/
/meetings/
/new-delhi/
/our-gallery/
/partner-with-us/
/pune/
/restaurants-banquet/
/testimonials/
/thank-you/
/whistleblower-policy/
```

The item-level public URL, metadata, heading and media-reference inventory remains in
[`public-site/pages.csv`](public-site/pages.csv). Do not duplicate that dataset here.

## Property model

### Portfolio and URLs

- 41 published properties: 16 hotels and 25 serviced apartments.
- Public routes split exactly between `/hotels/...` and `/service-apartments/...`.
- The Yoast property sitemap contains 42 entries because it also includes the
  non-property `/blogs/search-listing/`; the other 41 entries are property records.
- The public homepage search also submits to `/blogs/search-listing/` using
  `ap_product`.

Published properties by location:

| Location | Properties |
| --- | ---: |
| Gurugram | 26 |
| Delhi | 6 |
| Ahmedabad | 3 |
| Chennai | 2 |
| Pune | 2 |
| Mumbai | 1 |
| Noida | 1 |

The complete row-level portfolio, including property name, type, city, public URL and
the observed booking or enquiry handoff, is in
[`wordpress-property-index-2026-07-31.csv`](wordpress-property-index-2026-07-31.csv).

### Current taxonomy shape

- Every published property uses the `Accommodation` branch.
- `ap_category` mixes two concepts: empty parent terms represent Hotels and Service
  Apartments, while child terms represent cities within each property type.
- A separate Location taxonomy duplicates the city assignment.
- Services contains four unused legacy terms: BBQ, Camp Fire, Free Coffee and Safe
  Tent. None is assigned to a published property.
- Hotel records use stay-length terms `1 Day`, `2-3 Days`, `4-5 Days` and generally
  `10+ Days`; Parklane is the exception without `10+ Days`.
- Serviced apartments use `1 Month` and `1 Month+`.

The target model should separate `propertyType`, `location` and stay suitability into
independent, clearly named fields. It should not reproduce the duplicated taxonomy.

### Confirmed plugin schema

The `advanced-product` plugin registers:

- Public property type `ap_product` (Advanced Products).
- Each property supports a title, body editor, excerpt, featured image, author,
  comments and custom fields; public querying and archives are enabled.
- Schema-definition types `ap_custom_field` and `ap_custom_category`.
- Hierarchical taxonomies `ap_branch`, `ap_category` and `ap_group_field`.
- Branch-to-field-group and field-group-to-branch assignments.

The plugin creates property edit fields dynamically through an older ACF-style API.
The authoritative live field list therefore resides in database records, not entirely
in PHP. Copying only `ap_product` posts would lose the meaning, grouping and display
rules of their metadata.

Confirmed capabilities include price/rental fields and generic inventory fields, but
their presence in the plugin does not prove that Ahuja properties use them. Theme code
directly reads `ap_gallery`, `ap_video`, `ap_product_type`, `ap_price`, configured
adult/child booking-price keys and custom fields marked `show_in_listing`.

### Confirmed template flow

```text
Advanced Product request
→ kamper-child/advanced-product/templates/
→ kamper/advanced-product/templates/
→ TemPlaza framework templates
→ advanced-product/templates/ plugin defaults
```

The child theme overrides:

- `advanced-product/templates/archive.php`
- `advanced-product/templates/single/single-style3.php`

The parent theme supplies the other listing, price, media and detail templates.
Archive behavior supports grid/list/masonry layouts, sorting, result counts and
pagination. The detail template combines gallery/video, the post body, grouped custom
fields, forms/contact options and optional booking-related values.

The two child-theme overrides are the highest-value code to compare against the future
property listing and detail experience. The exact live custom fields, field values,
group assignments and selected display options still require database/admin evidence.

## Filesystem and component index

The server root contains standard WordPress core folders and files. The project-specific
filesystem surface is primarily under `wp-content`:

| Path | Role | Migration relevance |
| --- | --- | --- |
| `wp-content/themes/kamper` | Commercial parent theme | Reference behavior only; do not migrate the theme |
| `wp-content/themes/kamper-child` | Ahuja-specific overrides | Inspect the two property overrides and any integration hooks |
| `wp-content/plugins/advanced-product` | Property data, search and template engine | Decode the live property model before importing |
| `wp-content/plugins/elementor` and add-ons | Page-builder presentation | Extract approved content, not builder markup |
| `wp-content/plugins/contact-form-7` and integrations | Enquiry forms and routing | Identify recipients, CRM/Sheets/Salesforce flows and retention |
| `wp-content/plugins/translatepress-*` | Translation routing and editing | Export approved translations and ownership rules |
| `wp-content/uploads/{2022,2024,2025,2026}` | Uploaded media | Match approved masters to pages and properties |
| `wp-content/updraft` and upload backup folders | Backup artifacts | Do not treat presence as proof of valid off-site backups or restores |
| Cache/EWWW/LiteSpeed/WP Rocket folders | Generated performance artifacts | Do not migrate |
| `wp-content/wflogs` | Wordfence operational data | Do not migrate as public content |
| `wp-content/debug.log` | Production debug output, about 7.2 MB | Security/operations issue to remediate separately; file contents were not read |

FTP showed 45 plugin directories. Presence means the files are installed, not that a
plugin is active. Public assets or registered REST routes provide stronger evidence that
code is loaded.

Component groups that matter to migration:

- **Property and presentation:** Advanced Product, Kamper/TemPlaza, Elementor,
  Essential Addons, UIPro, Redux, Slider Revolution, Popup Maker and Accordions.
- **Forms and delivery:** Contact Form 7, Contact Form 7 Redirect, Advanced Form
  Integration and WP Mail SMTP. Public REST metadata advertises Google Sheets and
  Salesforce integration routes, but configuration is unconfirmed.
- **SEO and routing:** Yoast, Redirection and Permalink Manager files.
- **Languages:** TranslatePress.
- **Performance and media:** WP Rocket, LiteSpeed-related files, EWWW and Imagify.
- **Security and operations:** Wordfence, Really Simple SSL, UpdraftPlus, WP IDE and
  file-manager-related files.
- **Tracking and social:** UTM tracking, Meta Pixel and Instagram gallery code.

## Media map

The 2026-07-16 public crawl recorded:

- 6,234 page-to-media references.
- 1,808 unique asset URLs.
- 1,793 unique WordPress-upload URLs.
- 1,137 JPG, 253 JPEG, 213 WebP, 176 PNG, 22 SVG and 4 GIF assets.
- Publicly referenced local uploads concentrated in 2025 (1,630), with 133 in 2026
  and 13 in 2024.

Material external media dependencies are:

- 112 unique `digitactix.co.in` assets referenced across 14 pages.
- 9 `cdn2.storyasset.link` assets on one page.
- One `wp2021.templaza.net` demo asset reused across 12 pages.

Before copying media, confirm ownership and usage rights, locate approved originals,
remove duplicates and vendor-demo assets, and preserve source-to-property/page
relationships. The detailed relationship evidence remains in
[`public-site/media.csv`](public-site/media.csv).

The property-specific read-only pass produced
[`wordpress-property-media-index-2026-07-31.csv`](wordpress-property-media-index-2026-07-31.csv):

- All 41 published properties are represented.
- 1,724 property-to-media relationships remain after collapsing WordPress size variants
  within each property page.
- Those relationships represent 585 media families: 1,607 local WordPress-upload
  relationships and 117 externally hosted relationships.
- Every property has at least one hero or gallery relationship detected.
- Each row includes the property, role hint, public retrieval URL, local FTP path when
  applicable, upload year/month, alt text, variant count and cross-property sharing
  signal.

This is a migration-candidate index, not an approval list. Template-related cards and
shared field media still require human review, and blank or weak alt text must not be
carried forward automatically.

Refresh the index using public GET requests only:

```bash
python3 scripts/build_property_media_index.py
```

## External systems and handoffs

| System | Confirmed public role | Still unknown |
| --- | --- | --- |
| BookMyStay | Booking handoff for 12 hotel properties | PMS/channel manager relationship, required parameters, payment and cancellation flow |
| Sabre SynXis | Booking handoff for 4 hotel properties, chain ID `34682` | Same operational and API boundaries |
| Zoho Recruit | External careers handoff | Whether six WordPress job records remain operationally relevant |
| Contact Form 7 stack | Contact, event and property enquiries | Exact recipients, CRM/Sheets/Salesforce routing, storage and retention |
| GTM/Google Analytics/Ads | Measurement and advertising code | Container configuration, consent mode, ownership and conversion definitions |
| Meta Pixel and Clarity/Bing | Advertising and behavior measurement | Purpose, retention, consent and account ownership |
| Google reCAPTCHA | Form abuse protection | Keys, privacy behavior and target replacement |

No recognizable consent-management platform appeared in the sampled public output.
That remains a dated observation, not proof of behavior in every region.

## Existing WordPress MCP surface

The public WordPress REST index registers these routes:

- `/mcp/mcp-adapter-default-server`
- `/mcp/mcp-oauth-server`

The route catalogue advertises GET, POST and DELETE protocol methods. The routes were
not invoked. Their presence proves that MCP code is loaded, but does not prove that a
usable server is configured, that authentication works, or that permissions are safe.
Do not connect Codex or another client until the owner, purpose, authentication,
authorization and read/write scope are explicitly confirmed.

## Migration order

1. Export the live property field definitions, field groups, values, taxonomy
   assignments, media relations, booking identifiers, SEO data and current URLs.
2. Convert that evidence into the minimal Payload property model, separating property
   type and location and removing unused or duplicated taxonomy concepts.
3. Map every public URL in `public-site/pages.csv` to keep, redirect, replace or retire.
4. Import approved property media and content, then validate one hotel and one serviced
   apartment end to end before bulk migration.
5. Migrate standard pages and the 58 approved Blog/News posts without Elementor markup.
6. Rebuild forms only after lead destinations, retention and consent are confirmed.
7. Recreate booking handoffs only after provider contracts and parameters are verified.
8. Retire WordPress-only caches, builders, security tools and operational artifacts
   rather than reproducing them in the new architecture.

## Blocking unknowns

- Exact live `ap_custom_field` definitions, labels, types, requirements and values.
- Branch-to-field-group assignments and any dynamically registered custom taxonomies.
- Media attachment-to-property/page relationships and approved original files.
- Selected theme template/style options and all child-theme integration hooks.
- Definitive custom permalink and redirect rules.
- Yoast SEO fields, canonicals and social-sharing metadata per record.
- TranslatePress language coverage, translation ownership and Japanese URL/content map.
- Form recipients, integrations, retained submissions and deletion policy.
- Booking provider contracts, IDs, required URL parameters and source systems.
- Analytics/tag ownership, conversion definitions and consent configuration.
- Active plugin list, licences, patch ownership, scheduled jobs and restore evidence.
- WordPress MCP ownership, configuration, authentication and least-privilege scope.

## Evidence references

- [`cms-workflow-2026-07-31.md`](cms-workflow-2026-07-31.md) — authenticated admin
  observations and stakeholder workflow.
- [`public-site/README.md`](public-site/README.md) — public crawl scope and datasets.
- [`public-site/pages.csv`](public-site/pages.csv) — item-level URL and page evidence.
- [`public-site/media.csv`](public-site/media.csv) — page-to-media relationships.
- [`public-site/booking-handoffs-2026-07-16.csv`](public-site/booking-handoffs-2026-07-16.csv)
  — hotel booking destinations and provider identifiers.
- [`wordpress-property-index-2026-07-31.csv`](wordpress-property-index-2026-07-31.csv)
  — all 41 published properties by type, city, URL and conversion path.
- [`wordpress-property-media-index-2026-07-31.csv`](wordpress-property-media-index-2026-07-31.csv)
  — retrieval-ready property-to-media candidates with role and sharing hints.
- [`public-site/wordpress-components-2026-07-16.csv`](public-site/wordpress-components-2026-07-16.csv)
  — publicly observable component inventory.
- [Published WordPress pages](https://ahujaresidences.com/wp-json/wp/v2/pages?status=publish&per_page=100)
- [Published WordPress posts](https://ahujaresidences.com/wp-json/wp/v2/posts?status=publish&per_page=100)
- [WordPress sitemap index](https://ahujaresidences.com/sitemap_index.xml)
