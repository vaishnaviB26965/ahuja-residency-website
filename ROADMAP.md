# Roadmap

Target: a production-quality launch in roughly 10–14 weeks after access, scope,
content ownership, and booking-provider cooperation are confirmed.

## 1. Discovery and access

**Do**

- Get access to the current WordPress admin, source repository and deployment history,
  hosting files/database and backups, domain, analytics, Search Console, booking engine,
  PMS, CRM, and relevant vendor contacts.
- Inventory public URLs, property pages, content, media, forms, scripts, plugins,
  integrations, and current operating costs.
- Establish current traffic, rankings, speed, enquiries, and direct-booking conversion.
- Confirm stakeholders, approval owner, target editorial roles, launch scope, languages,
  and budget.
- Document the current and target draft, preview, approval, publishing, and agency
  handover workflows.

**Exit when**

- We know what exists, what performs, what must migrate, and which external systems
  constrain the build.

## 2. Product and content model

**Do**

- Map the guest journey from landing page to completed booking.
- Map how authorized assistants could discover, compare, and initiate the same journey
  without creating a separate source of truth.
- Define property, room, amenity, offer, dining, event, location, and policy content.
- Define editor-readable blog and property workflows using representative updates from
  the current agency-operated process.
- Separate required launch features from later ideas.
- Identify missing, outdated, or low-quality copy and photography.

**Exit when**

- One structured content model covers the portfolio and the launch scope is agreed.

## 3. Prototype and validate

**Do**

- Create the visual direction and design the homepage, search/listing, property page,
  and booking handoff.
- Build a mobile-first prototype using representative real content.
- Test it with Ahuja stakeholders and a small set of realistic guest tasks.

**Exit when**

- The core journey and visual direction are approved before full development.

## 4. Choose architecture and scaffold

**Do**

- Select the smallest suitable frontend, CMS, database, hosting, and media setup.
- Prove the booking integration with a thin technical spike.
- Define environments, ownership, backups, monitoring, and deployment.
- Add only the required build, test, lint, and CI tooling.

**Exit when**

- The risky integrations work and Ahuja owns every account and repository.

## 5. Build the core platform

**Do**

- Build the public pages, navigation, property discovery, property templates, forms,
  CMS workflow, SEO fields, media handling, and analytics events.
- Integrate the certified booking engine without handling card data ourselves.
- Add accessibility, responsive behavior, error states, and automated checks as each
  flow is built.

**Exit when**

- A complete representative journey works in staging with editable CMS content.

## 6. Migrate content and SEO

**Do**

- Import and review approved property content and media.
- Map every indexable legacy URL to keep, redirect, replace, or retire.
- Add metadata, canonical URLs, schema, sitemap, robots rules, and analytics.
- Complete any professional copy, photography, legal, or translation work.

**Exit when**

- Launch content is approved and every existing indexed URL has an explicit outcome.

## 7. Verify and launch

**Do**

- Test critical journeys across devices, browsers, keyboards, slow networks, and
  booking-provider failure states.
- Run accessibility, security, privacy, performance, SEO, analytics, backup, and
  rollback checks.
- Rehearse launch, deploy, verify production, and monitor errors and conversions.

**Exit when**

- Production is stable, bookings are traceable, redirects work, and rollback is ready.

## 8. Improve from evidence

**Do**

- Monitor rankings, Core Web Vitals, booking conversion, errors, and support issues.
- Fix launch regressions first.
- Prioritize later features only from measured guest or operational needs.

**Exit when**

- The site has a stable operating baseline and a data-backed improvement backlog.
