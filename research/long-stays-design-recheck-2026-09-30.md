# Long Stays / Managed Housing design recheck — September 30, 2026

Later the same session, the user supplied a separate standalone Managed Housing
HTML file. Its [implementation record](managed-housing-handoff-2026-09-30.md)
supersedes this audit's description of the Managed Housing composition. The Long
Stays findings below still apply to that separate page.

Compared the running local application with
`/Users/akshay/Downloads/design_handoff_ahuja_residences/pages/long-stays.dc.html`.
Read the original preliminary template and the later CMS reconciliation. This is
an audit, with no application, CMS, deployment or enquiry changes.

## Correct page comparison

The supplied Long Stays composition maps to `/long-stays/?design=new`.
`/managed-housing/?design=new` remains the separate company-housing page, headed
“Managed Housing, Perfected”. This is the approved separation recorded in the
[September 24 reconciliation](design-cms-reconciliation-2026-09-24.md), which
supersedes older audit mappings of the Long Stays design to Managed Housing.

Browser navigation confirmed that clean `/long-stays/` redirects to
`/managed-housing/`; the review query is necessary. New header/footer links point
Long Stays and Managed Housing to their respective routes.

The Long Stays implementation has the intended split hero, six audiences, ten
services, three steps, navy enquiry section and three featured property cards.
Email/phone contact instead of the prototype form, qualified claims, omitted
unverified corporate proof, and individual property records instead of aggregate
brand cards are documented scope decisions. They remain visible differences, but
are not newly discovered omissions.

## Remaining visual differences

| Area | Local implementation | Supplied design |
| --- | --- | --- |
| Mobile action bar | Sticky, 100px above the bottom, enabled only up to 500px | Fixed to the bottom, enabled up to 860px |
| Audience and service lists at 768px | Two columns | One column |
| Property cards at 1024px | Three columns | Two columns |
| Property image height at 768px | About 550px from a 9:7 aspect ratio | 220px from a 220–280px height clamp |
| Section spacing | Uses the shared 44–72px vertical scale; audience section is 44px at 768px | Most body sections use 56–88px; audience section is 56px at 768px |
| Hero paragraph | 16px with no explicit maximum width | Responsive 15–17px with a 480px maximum width |

The bar displacement accommodates the existing WhatsApp control, as noted in
the local CSS, but still departs from the reference. Any correction must preserve
clearance for that control and the design-review toolbar. The typography and
spacing differences should be reconciled with the written shared handoff rules;
do not blindly override shared tokens to copy contradictory template values.

Implementation evidence: `src/app/(frontend)/[locale]/long-stays/long-stays.css`
(hero at lines 8–16, grids at 19/24/37, image ratio at 38, breakpoints at 43–54)
and `src/app/design-system.css`. Reference evidence: `pages/site.css` at lines
23–42 and the hero, featured-card and mobile-bar styles in `pages/long-stays.dc.html`.

## Verification and limits

Inspected rendered English screenshots at desktop 1440px, mobile 390px and tablet
768px; measured both property grids at 1024px. Captured Managed Housing at desktop
and mobile. Long Stays main images loaded, and no horizontal overflow was observed
at 1440, 768 or 390px. The hero enquiry action reached `#quote`; email, phone and
local contact targets were inspected without sending an enquiry or initiating a
call. No uncaught browser errors were reported for the local review session.

This does not reverify Japanese, every intermediate width, full shared-shell
interaction coverage, deployed content, or enquiry delivery. Screenshots are
session evidence in `/private/tmp/housing-design-audit/`, not durable repository
assets. Project-memory MCP was unavailable because its OAuth connection required
authorization; the durable findings are recorded here and in ROADMAP.md.
