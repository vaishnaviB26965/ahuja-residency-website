# 0001 — Platform stack

Accepted July 25, 2026. Shared-data topology is governed by
[0004](0004-shared-cms-publication-boundary.md).

## Decision and rationale

Use one TypeScript/Next.js App Router application with Payload CMS, PostgreSQL,
Tailwind CSS, public Vercel Blob, Vercel hosting and GitHub/pnpm. Keep reusable
content structured and Ahuja-owned so routine editorial work does not depend on
an agency or proprietary page-builder markup. English and Japanese share stable
route/record identities; content ownership follows
[0002](0002-cms-content-and-api-boundary.md).

Payload keeps authentication, roles, drafts, versions, localization and typed
content in the application. A bespoke admin would rebuild these capabilities;
a separate Strapi service would add operating overhead. WordPress/headless
WordPress would retain the plugin and template burden being replaced. Sanity was
the managed-CMS fallback if the editorial workflow proved unsuitable.

## Boundaries

- Certified BookMyStay/Sabre SynXis providers own rates, availability, inventory,
  payments, confirmations and cancellations. Payload stores approved provider
  identifiers, never live commercial values. Validate any future API contract and
  stale values before a consented/authenticated booking action; card data does
  not pass through this application.
- Public content uses server rendering/caching and publication invalidation;
  client JavaScript serves actual interactions. The portfolio does not justify
  external search infrastructure without a measured need.
- Enquiries are separate from CMS content. Their implemented private delivery
  journal, Sheets, Salesforce and mail contract is owned by
  [DEPLOYMENT.md](../DEPLOYMENT.md#enquiry-delivery-boundary).
- Accounts, schema, content and media remain under approved owner control.
  Controlled migrations and tested database/object recovery are operational
  responsibilities of this choice.

Booking-provider validation, editorial ownership, security/accessibility/CI,
performance and custom-domain launch requirements remain explicit in
[ROADMAP.md](../ROADMAP.md); choosing this stack does not certify those gates.
