# Ahuja Residences Website

Brand-owned hospitality website using Next.js App Router, TypeScript, Tailwind CSS,
Payload CMS and PostgreSQL. The goal is qualified direct bookings through a fast,
accessible mobile experience.

## Current state

The rebuilt site runs at [ahuja-residences-website.vercel.app](https://ahuja-residences-website.vercel.app/).
The legacy `ahujaresidences.com` domain has not been cut over.

- English uses unprefixed URLs; Japanese uses the same paths beneath `/ja/`.
  `/en/` URLs normalize to English. English-only Web Stories redirect Japanese
  requests to their English canonical.
- Published Payload records drive both homepage designs, informational pages,
  policy, listing introductions, Team, Properties, Blog/News, Venues, Gallery,
  FAQ, Testimonials and Web Stories. Shared identity/contact data belongs in Site
  Settings. Fixed page editors own unique copy and photographs; templates stay in
  code. Missing published records do not restore frontend snapshots, and
  missing Japanese CMS values do not silently fall back to English.
- Protected Preview and Production share CMS records, users, versions and public
  Blob media. Local development uses Docker PostgreSQL. Draft review is
  authenticated; shared publication uses the Production boundary.
- Hotel booking hands off to BookMyStay or Sabre SynXis. Providers own rates,
  availability, payments and confirmations. Apartments use enquiries.
- Hotel, Apartment, Managed Housing, Partnership, restaurant and banquet enquiry forms are active on
  the main Vercel site. Contact Us provides direct phone and email contacts.
  Enquiries use a private Supabase
  journal → Production Sheets, create-only Salesforce Lead and Microsoft staff
  notification. Guest email and the separate campaign form remain off.
  [DEPLOYMENT.md](DEPLOYMENT.md#enquiry-delivery-boundary) owns the exact contract
  and verification limits.
- Clean URLs retain the current design. `?design=current` and `?design=new` expose
  noindex review variants. Both use the approved Marcellus/Jost brand typography,
  with Japanese fallbacks. Review flags remain until design approval.
- Careers redirects to the approved [PeopleStrong portal](https://ahujaresidencycareers.peoplestrong.com/home).
  The six legacy job URLs still need explicit migration outcomes.

## Local development

Use Node.js 24 (`.nvmrc`), the pnpm version in `package.json`, and Docker Compose.
Create an ignored `.env` from `.env.example` without overwriting existing local
configuration. Replace the sample database password and `PAYLOAD_SECRET`; use
that password in `DATABASE_URL`. Keep the loopback host, port and database name
for disposable fixtures.

```bash
nvm use
corepack enable
pnpm install
docker compose up -d --wait postgres
pnpm payload migrate
pnpm dev
```

English: `http://localhost:3000/`; Japanese: `http://localhost:3000/ja/`;
Payload: `http://localhost:3000/admin/`.

Migrations create schema, not migrated content. Use an owner-approved private
restore or disposable fixtures for content review; never add frontend fallback
records or commit exports. To render shared public media locally, set
`BLOB_PUBLIC_HOSTNAME` in ignored local configuration without a Blob write token.
A localhost connection to shared CMS data must omit `CMS_ALLOW_LOCAL_RELEASES`.
See [DEPLOYMENT.md](DEPLOYMENT.md) before shared-data work.

`pnpm build` runs Node tests and locale/route audits before compilation.
[AGENTS.md](AGENTS.md#commands) owns verified commands and check selection.
Repository CI, browser/accessibility automation and the full security-header
baseline remain launch work.

## Editing website content

Published Blog and News records supply their public detail URLs, archives and
sitemap entries directly. The retained URL manifest records migration outcomes;
new editorial records do not require an allowlist or application release.

For visible property photo titles, open **Properties → the property → Media →
Photo titles**. Select an existing banner, gallery or room photo and add its title.
English and Japanese titles are separate; a blank translation shows no title.
Titles follow the photo when reordered and appear in both gallery designs and
the enlarged viewer. They use the property's Save Draft → Preview → Publish flow
and do not change the shared Media accessibility description.

The [production dashboard](https://ahuja-residences-website.vercel.app/admin/)
contains a guide to each content section and the Save Draft → Preview → Publish
flow. **Pages → Homepage (new design)** owns the content shown at `/?design=new`.
**Page text and images** contains the named editors for the remaining pages,
including the current-design Home comparison, shared contact photographs, Team
introductions, city pages and venue capacities. Records and their photographs
remain in their existing collections. Publication and recovery rules are in
[DEPLOYMENT.md](DEPLOYMENT.md#page-text-and-image-editors).

## Team profiles

The Team CMS feature uses **Content → Team Members** in Payload. Each
person has a name, job title, optional Media portrait and biography/LinkedIn, Board or
Leadership section, display order and a **Show on Partner With Us** selection.
Editors save drafts; administrators publish or unpublish. English and Japanese
copy are edited separately; incomplete translated identities are omitted rather
than replaced with English. Extended biographies preserve the About comparison's
full paragraphs and lists. Public Team headings and sister-company copy are in
**Page text and images → About us and Team introductions** and **Homepage (current
design)**; the fixed component composition remains in code.
Profiles without an approved portrait render their real text without a substitute
image. Portraits can be added later through the same Media field.
The Team page's leadership cards show portrait, name, title and LinkedIn only;
biographies remain editable in the CMS. Board cards retain their expandable copy.

The standalone `/our-team/` page and its Japanese equivalent use the same CMS
records as About and Partner With Us.
With the local application running against a populated Docker fixture (including
at least one profile with a portrait) and `CMS_ALLOW_LOCAL_RELEASES=1` also set
on that server, the integration
check creates and removes temporary profiles/accounts and verifies editing,
publication, ordering, translation, draft preview and every public consumer:

```bash
CMS_ALLOW_LOCAL_RELEASES=1 pnpm payload run scripts/check-team-cms.ts http://localhost:3000
```

Use the same check with a final `production` argument only when the loopback
server intentionally simulates `VERCEL=1 VERCEL_ENV=production`; this verifies
Production caching and its deliberate published-only preview behavior.

## Project documentation

- [ROADMAP.md](ROADMAP.md) — outstanding work and approval gates
- [URL_MIGRATION.md](URL_MIGRATION.md) — public URL outcomes
- [DEPLOYMENT.md](DEPLOYMENT.md) — environments, release and recovery
- [AGENTS.md](AGENTS.md) — working rules
- [Platform decision](decisions/0001-platform-stack.md),
  [content/API boundary](decisions/0002-cms-content-and-api-boundary.md) and
  [publication boundary](decisions/0004-shared-cms-publication-boundary.md) — durable rationale
- [WordPress source map](research/wordpress-current-state-map-2026-07-31.md),
  [public-site evidence](research/public-site/README.md) and
  [design references](research/design-reference.md) — reconstruction sources
- [October feedback](research/feedback-2026-10-13/verification.md) and
  [enquiry verification](research/enquiry-verification-2026-10-28.md) — retained release evidence

Keep current instructions in their owner above. Completed implementation diaries
and superseded plans can be recovered from Git history.
