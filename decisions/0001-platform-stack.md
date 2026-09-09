# 0001 — Platform stack

Status: Accepted with booking and operations validation gates; the environment
topology was superseded on 2026-09-02 by [0004](0004-shared-cms-publication-boundary.md)

Date: 2026-07-25

## Context

Ahuja needs a fast, accessible, multilingual, brand-owned site for at least 41
properties and 165 legacy URLs. Editors need structured content and safe
publishing without developer help. The site must integrate certified booking
providers without becoming the source of truth for rates, availability,
inventory, payments, or channel parity.

The stack must remain understandable to a small team. Traffic growth should be
handled mainly by cached public pages and managed infrastructure, not by adding
services before they are needed.

## Decision

| Layer | Choice |
| --- | --- |
| Language and runtime | Strict TypeScript on the active Node.js LTS, pinned in the repository |
| Web application | Next.js App Router on the latest patched release supported by Payload |
| CMS and admin | Payload CMS in the same Next.js application |
| Content database | Managed PostgreSQL in an Ahuja-owned account |
| Media | Public Vercel Blob integrated through Payload's official adapter; environment topology is governed by decision 0004 |
| Styling | Tailwind CSS with brand tokens and project-owned components; no general UI kit by default |
| Hosting | Vercel for CDN delivery, application runtime, preview deployments, and production |
| Languages | Locale-prefixed Next.js routes and Payload field localization; English first, Japanese when ownership is confirmed |
| Booking | Certified booking engines behind a small provider boundary; currently BookMyStay and Sabre SynXis |
| Source control and CI | GitHub with pnpm, a committed lockfile, protected production deploys, and automated checks |

Payload, the web frontend, and the CMS schema will live in one application and
one repository. We will not add a monorepo, separate API service, GraphQL layer,
Redis, queue, vector database, or external search service until a measured need
requires one.

## System boundaries

### CMS-owned data

Payload and PostgreSQL own approved reusable public content: properties, room
types, locations, amenities, dining and event records, media
metadata, SEO fields for CMS-owned families, posts and provider property IDs.
The implemented collection boundary is recorded in decision 0002; offers and other
new models require a current need. Public route identities and legacy redirects
remain code-owned. Unique pages and policies may remain in paired,
structured frontend content when they have no reuse or independent editorial
workflow; being public copy alone does not justify a CMS model.

Content uses a small approved set of structured blocks. Raw WordPress
page-builder HTML will not be migrated into the CMS.

### Booking-provider-owned data

The certified booking engine remains authoritative for rates, taxes, fees,
availability, inventory, booking rules, payments, confirmations, cancellations,
and channel parity. Those values must not be authored in Payload.

The first integration may be a validated outbound handoff. If provider APIs are
available, server-only code may read availability and price, but it must recheck
stale values before an authenticated or consented booking action. Card data never
passes through this application.

The two observed providers justify one narrow provider contract. Each provider
implementation owns only URL construction, request/response validation, and
provider-specific error mapping.

### Enquiry and analytics data

Enquiries should be validated server-side and delivered to the agreed CRM or
reservations system. They will not be retained in the CMS database by default.
Analytics and advertising scripts load only through an approved, reversible
consent flow, and every third party must be inventoried.

## Rendering and scale

- Public content is rendered as static or cached server output and invalidated
  when editors publish.
- Interactive client JavaScript is limited to controls that require it, such as
  filters, galleries, date selection, and consent.
- Property discovery initially uses the structured property dataset directly.
  Forty-one properties do not justify a hosted search product.
- PostgreSQL migrations are committed and applied through a controlled deployment
  step. Production schema changes never rely on development-time schema push.
- Database point-in-time recovery, scheduled database exports, object-storage
  versioning, and a tested restore procedure are launch requirements.
- The CMS data, media and publication boundary is governed by decision 0004. Booking
  credentials remain environment-scoped.

## Quality and security baseline

The following are accepted launch requirements, not a statement that every control
is implemented. As of the 2026-09-08 repository review, Node tests and locale/route
audits run before the Next.js build; lint and standalone type checking are available
commands. There is no checked-in CI workflow, Playwright/accessibility automation or
application-wide security-header configuration. Provider-level headers were not
verified by that review. Remaining implementation and evidence belong in
[ROADMAP.md](../ROADMAP.md).

- Type checking, linting, focused unit tests, Playwright critical-flow tests,
  automated accessibility checks, and production builds must run in CI.
- The critical flows cover property discovery, property rendering, booking
  handoff, enquiry submission, locale routing, redirects, metadata, and booking
  failure states.
- Establish performance budgets covering document weight, client JavaScript, images,
  fonts and third-party scripts, with ongoing representative mobile checks.
- Verify least-privilege roles, approved admin accounts, secure HTTP-only sessions,
  login throttling, and restricted admin/API access against the deployed workflow.
- Set and verify an enforced Content Security Policy and appropriate HSTS,
  content-type, referrer, framing, and permissions headers.
- Secrets stay in environment-scoped secret stores. Logs, analytics, and error
  reports must not contain guest messages, booking details, credentials, or
  payment data.

## Validation gates

Before the production scaffold is considered proven:

1. Obtain BookMyStay and SynXis contracts, technical documentation, test
   credentials, required parameters, and vendor contacts.
2. Confirm the PMS, channel manager, CRM, payment, and enquiry destinations and
   which system is authoritative for each field.
3. Spike one hotel booking handoff and one serviced-apartment enquiry end to end,
   including failure, stale-value, analytics, and mobile behavior.
4. Confirm that Payload's editor workflow, roles, preview, localization, backup,
   and restore behavior work for Ahuja's actual content owners.
5. Confirm Ahuja owns the GitHub, Vercel, PostgreSQL, object-storage, domain, CMS
   admin, analytics, and vendor accounts.

If the CMS workflow or operating burden fails the fourth gate, use Sanity as the
managed-CMS fallback while keeping the Next.js application and booking boundary.

## Alternatives considered

- **Custom Node.js/MongoDB admin:** rejected because it rebuilds authentication,
  roles, drafts, versions, media workflows, validation, and migrations without a
  product requirement.
- **Strapi with PostgreSQL:** viable, but adds a separately operated application
  and duplicates types and deployment concerns that Payload can keep inside the
  Next.js codebase.
- **Sanity:** the preferred fallback for a managed editorial service. It reduces
  operations and has strong visual editing and media delivery, but makes a
  proprietary content service part of the core architecture.
- **WordPress or headless WordPress:** rejected for the new platform because it
  preserves the plugin, patching, template-drift, and page-builder burden found
  in the existing site.

## Consequences

Ahuja owns the schema, application, PostgreSQL data, media, and deployment
accounts and can move providers without rewriting the product model. The tradeoff
is responsibility for database migrations, backups, CMS upgrades, storage, and
admin security. Managed infrastructure keeps that responsibility bounded without
creating agency dependence or a bespoke CMS.

Implementation must follow the current compatibility and deployment guidance in
the official [Next.js documentation](https://nextjs.org/docs/app) and
[Payload documentation](https://payloadcms.com/docs/getting-started/installation).
