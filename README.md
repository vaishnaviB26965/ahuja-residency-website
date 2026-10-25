# Ahuja Residences Website

Brand-owned hospitality website built with Next.js App Router, strict TypeScript,
Tailwind CSS and Payload CMS. The goal is a fast, trustworthy mobile experience
that helps guests find the right property and book directly.

## Content and publication

Payload owns repeatable editorial families and reusable records. Unique page
compositions stay in paired frontend content unless reuse or an independent editor
workflow justifies a CMS model.

| Content | Current owner |
| --- | --- |
| Property details, facts, media, relationships and booking configuration | Payload Properties; 41 retained route identities |
| Blog and News | Payload Posts; 53 Blog and nine News identities |
| Gallery, FAQ and Testimonials pages | Three fixed Payload Pages selecting reusable Media, FAQ and Testimonial records |
| Dining and event identities, summaries, parent Properties and images | Payload Venues; route storytelling and capacity figures remain in paired frontend content |
| English Web Stories and their archive | Payload Web Stories using a shared AMP template; 31 retained Story identities |
| Shared identity and contact information | Payload Site Settings |
| Unique informational pages and homepage composition | Paired `src/content/<family>/en.json` and `ja.json`, with reusable content read from Payload |

These counts describe the retained migration inventory, not the wider business
portfolio or a live count of published records. Published queries have no frontend
fallback records. Unpublishing removes a record from its guest consumers and sitemap;
missing localized CMS values do not silently fall back to English.

The homepage's new design has an approved, homepage-only selection of reviews,
FAQ copy and statistics in paired frontend content. Standalone Testimonials and FAQ
pages remain CMS-owned. Business statistics require an approved definition and
source; the migration inventory is not a substitute for a portfolio total.

Protected Preview and Vercel Production share one database and public Blob store,
activated on 2026-09-02. Draft review uses authenticated Payload Preview actions.
Release and shared-media administration are restricted to the Production boundary;
public Blob URLs are readable even when referenced by drafts. Local fixtures use
Docker PostgreSQL. [DEPLOYMENT.md](DEPLOYMENT.md) owns the current environment,
release and recovery procedures. Technical activation does not close the outstanding
content, rights or operational approvals in [ROADMAP.md](ROADMAP.md).

## Guest routes and languages

English uses unprefixed public URLs; Japanese uses the same path beneath `/ja/`.
`/en/...` permanently normalizes to English, and reviewed legacy Japanese slugs
redirect to their same-page canonical. English-only Web Stories redirect Japanese
requests to the matching English page.

`src/i18n/locales.ts` owns locale release policy, `src/i18n/public-urls.mjs` constructs
public URLs, and `src/i18n/public-routes.txt` owns retained route identities and
indexing policies. [URL_MIGRATION.md](URL_MIGRATION.md) maps production URLs to
local outcomes. Persisted CMS route identities are protected; changes require a
reviewed URL migration and matching code/manifest updates.

Fixed interface messages and longer frontend content are paired in English and
Japanese. The locale audit checks structure, required values, invariant identifiers,
ICU placeholders and guest-facing literals in localized families. It also runs the
route and metadata audit. Metadata, language alternates and the sitemap follow the
same URL policy and published content. JSON-LD describes visible content without
invented prices, availability, ratings or offers.

## Booking and enquiries

Hotel `Book Now` actions use the reconstructed provider handoff: 12 retained hotels
use BookMyStay and four use Sabre SynXis. Serviced apartments remain enquiry-only.
The providers own inventory, rates, payments and booking policies. The observed
handoff parameters and remaining integration work are recorded in the
[booking evidence](research/public-site/booking-redirects-2026-08-21.md).

The [enquiry delivery contract](DEPLOYMENT.md#enquiry-delivery-boundary) connects
existing forms to Google Sheets through a private Supabase journal. Submission
starts delivery immediately; Supabase runs recovery every minute. Hosted TEST and
protected staged Production delivery are verified using synthetic details. The
existing Supabase installation's Free allowance is used, with separate logical
databases and limited identities; no billing change was made. Public acceptance
remains off pending the reviewed release and data-handling decisions in the
[roadmap](ROADMAP.md#enquiry-activation-checklist). Existing telephone actions stay
usable. Salesforce is authorized for Preview only, with hosted read-only identity
and field-metadata access verified. Its mappings and duplicate safeguards are
prepared; lead delivery and real guest/staff mail remain inactive.
Supabase checks both protected stages every five minutes and sends failure/recovery
alerts through Microsoft 365 to Reservations, without a computer running.
Cloud renewal and inbox delivery are verified; the old local monitor is paused.
Protected Preview also sends synthetic lead emails only to Akshay's Gmail for
review. Lead recipients are approved with SEM excluded and SEO retained. Current
mail setup and live-release requirements are tracked in the
[email handover](ROADMAP.md#email-sender-and-lead-notification-handover).
Independent production alerting remains a launch item.
Careers currently redirects to Zoho Recruit; ownership and the final launch outcome
remain an explicit [roadmap item](ROADMAP.md). No stable versioned public property
API has been implemented; Payload's access-controlled generated API serves the CMS.

## Design review

Clean URLs retain the established experience. Explicit `?design=current` and
`?design=new` URLs expose comparable review variants, preserve other query values
and are noindex. The new shared shell follows the selected mode; pages without a
new body composition retain their current body. Primary navigation carries the
active review mode without a cookie.

Current typography uses Jost and Marcellus; the new direction uses Archivo and
Newsreader, with Shippori Mincho for Japanese display and native Japanese body fonts.
Supported preliminary compositions use verified CMS or paired content and working
local actions. The implemented slices and visual evidence live in the
[design-system record](research/preliminary-design-system-2026-09-01.md).
[ROADMAP.md](ROADMAP.md) owns remaining design decisions and the final removal of
review flags and superseded variants.

## Local development

Use Node.js 24 (pinned in `.nvmrc`), pnpm (pinned in `package.json`) and Docker Compose.
Create an ignored `.env` from `.env.example` before starting the database. Replace
the example database password and `PAYLOAD_SECRET`; use that same local password
in `DATABASE_URL`. Keep the supplied loopback host, port and database identity for
disposable fixtures. Do not overwrite an existing local environment file.

```bash
nvm use
corepack enable
pnpm install
docker compose up -d --wait postgres
pnpm payload migrate
pnpm dev
```

Migrations create the schema; they do not populate the migrated website content.
A fresh database has no reconstructed public dataset. Use an owner-approved private
restore when reviewing migrated content, following [DEPLOYMENT.md](DEPLOYMENT.md),
or create disposable local fixtures. Do not add frontend fallback records to hide
missing CMS data or commit database exports.

For a local copy of reviewed content that references shared public media, set
`BLOB_PUBLIC_HOSTNAME` in an ignored `.env.development.local`. Read-only rendering
does not need a `BLOB_READ_WRITE_TOKEN`. A localhost connection to the actual shared
database must also omit `CMS_ALLOW_LOCAL_RELEASES`; see the deployment boundary.

English is at `http://localhost:3000/`, Japanese at `http://localhost:3000/ja/`,
and Payload at `http://localhost:3000/admin/`.

[AGENTS.md](AGENTS.md) owns verified commands and task-appropriate checks. The
current build runs Node tests and locale/route audits before Next.js compilation.
Repository CI, browser/accessibility automation and the full security-header baseline
remain launch work; manual review evidence is not automated coverage.

## Repository navigation

- [ROADMAP.md](ROADMAP.md) — remaining work, approvals and exit criteria
- [URL_MIGRATION.md](URL_MIGRATION.md) — public URL outcomes
- [AGENTS.md](AGENTS.md) — working rules and verified commands
- [DEPLOYMENT.md](DEPLOYMENT.md) — environment, release and recovery procedures
- [Platform decision](decisions/0001-platform-stack.md) — architecture and launch requirements
- [CMS/API decision](decisions/0002-cms-content-and-api-boundary.md) — content ownership and endpoint boundary
- [Property cutover decision](decisions/0003-incremental-property-cutover.md) — completed migration and rollback boundary
- [Publication decision](decisions/0004-shared-cms-publication-boundary.md) — shared data and release controls
- [WordPress evidence](research/wordpress-current-state-map-2026-07-31.md) and [public-site evidence](research/public-site/) — dated source observations
- [CMS migration evidence](research/staging-cms-verification-2026-08-22.md) and [activation evidence](research/shared-cms-production-activation-2026-09-02.md) — dated implementation and verification history
- [Documentation audit](research/documentation-audit-2026-09-08.md) — findings and cleanup disposition
- [Pinned Ponytail references](third_party/ponytail/) — upstream complexity-review guidance
