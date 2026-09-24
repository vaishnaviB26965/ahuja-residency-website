# Design page structure audit — 2026-09-15

User correction: supplied Story and Team are separate pages. Preserving a legacy
route does not require combining new compositions. A read-only independent
subagent compared all 11 standalone supplied page designs plus Header/Footer
against route owners and documented decisions. Source root:
`/Users/akshay/Downloads/AR preliminary designs/`. This is a source/structure audit,
not exhaustive visual or interaction coverage across every page.

## Corrections in this slice

- `story.dc.html:27` and `team.dc.html:28` each own a page heading. New Story now
  stays at `/about-us/`; new Team uses `/our-team/`, with its own heading, metadata,
  localized navigation and the same existing directors/dialogs/leadership data.
- Old review `#our_team` links forward to Team. Current-mode About anchors remain.
  Team's current/absent/unknown/repeated review modes return to the current About
  Team section. Team remains noindex and out of the sitemap pending consolidation.
- `SiteHeader.dc.html:27–31`: Stays parent and All Stays submenu use the existing
  unified listing rather than Hotels. `SiteFooter.dc.html:21`: restore All Stays.
- `SiteHeader.dc.html:49,71`: Dining & Events parent goes to the existing Restaurants
  landing page. Both submenu destinations remain explicit.
- `SiteFooter.dc.html:33`: Leadership links to Team, correcting the prototype's
  placeholder Story destination. Partner leadership links also use Team in new mode.
- `SiteHeader.dc.html:25`: Sister Companies shortcut targets the actual Team section.
  Its placement below Team follows the later September 13 feedback, even though
  `story.dc.html:55` originally placed it under Story.

## Boundaries retained

- Destinations navigation was explicitly removed for V1; Blog filters are P2.
- Long Stays' individual-guest scope and enquiry contract remain pending in ROADMAP.
- Gurugram's extra events sections preserve existing content; permanent ownership
  remains an explicit ROADMAP decision.
- Prices, reservation/booking/WhatsApp actions and unsupported filters still require
  their documented data and product contracts. Prototype placeholder links are not
  authoritative destinations (for example New Delhi linking to Gurugram).

## Verification

Lint, TypeScript, optimized production build, Node tests and locale/route audits pass.
`node scripts/check-about-routes.mjs http://localhost:3000` passes Story/Team
separation, EN/JA routing, current/absent/unknown/repeated-mode redirects, legacy
current Team anchors and sitemap exclusion. Browser checks cover 390px and 1440px,
mobile Story navigation, EN/JA legacy review-anchor forwarding, a director dialog
open/Escape-close, corrected header/footer destinations, and absence of horizontal
overflow or browser errors. This does not replace the outstanding comprehensive
visual, text-enlargement and accessibility review in ROADMAP.md.

Hosted release: `dpl_Epuc5jV3tqekPpJ3GXUSZxpgmZYE` passed its build and
pre-promotion route/access checks. An independent second code review found no
actionable regressions in the implemented route split. DEPLOYMENT.md records the
uncommitted source snapshot and release boundary.

After promotion, the same runnable route check passed against the public Vercel
alias. A browser visit to the user's exact old About/Team fragment reached the
new Team page with the correct heading, no Story body and no horizontal overflow.
No deployment-scoped error/fatal entries appeared during the final check.


## Rendered fidelity follow-up

A second pass rendered all eleven supplied standalone designs through their original
`support.js` runtime and compared the implementation at 1440px and 390px. Three
independent worktrees covered editorial, discovery and hospitality pages; central
integration covered Home and the shared shell. This is sampled browser coverage,
not a claim of pixel identity at every viewport or assistive-technology certification.

| Reference | Outcome |
| --- | --- |
| Home | Restored Story/press spacing, source summary width and review background; real CMS property summaries now appear. Press logos fit at 200% text. |
| All Stays | Filter/empty-state and review-link behavior checked; unsupported inventory/price/map controls remain excluded. |
| Property | Mobile retains secondary photos and the all-photos count/control. Gallery navigation, Escape/focus return and section anchors checked. |
| Restaurants | Corrected copy alignment, 34px gutter, Café spacing, Asagao background and inset divider. |
| Events | Restored source icons, natural heading width, section spacing and responsive cards/CTA. Capacity anchor and scrollable table checked. |
| Long Stays | Rendered and compared; existing corporate-only scope retained pending the documented individual-enquiry decision. |
| Story | Restored desktop 2:1 photo/caption layout, unrestricted introductory lede and section spacing. |
| Team | Restored biography previews, heading/action spacing, leadership divider/background and Sister Company icons/layout. Six directors and sixteen leadership profiles checked. |
| Help | Removed artificial card height/link positioning; FAQs begin collapsed. All nineteen published FAQs retained. |
| Blog | Pagination and images checked; approved full dates/contained cover artwork and deferred filters retained. |
| Gurugram | Hero now uses viewport height rather than width. Existing event content and deferred neighbourhood claims retained. |
| Header/Footer | Restored dropdown descriptions/separators and supported sister/company links, corrected mobile breakpoint and 200% text overflow. |

### Remaining boundaries

ROADMAP.md remains the owner of unresolved product and content decisions: selected
homepage image publication requires an authenticated Production CMS session;
photo rights/final copy approval remain open; unsupported prices, booking controls,
individual long-stay quotations, neighbourhood claims and missing standalone designs
are not fabricated to reproduce prototype placeholders. Supplied About captions and
quantitative claims still require the recorded content-owner approval. Clean URLs
continue to show the current experience; this work stays behind `?design=new`.


### Integrated verification

Final lint, TypeScript, all 176 Node tests, 197-message locale audit, 177-route audit
and optimized production build pass. Post-integration browser checks confirm the
corrected desktop/mobile compositions, all three Property gallery images and count,
Help collapsed FAQs, Events icons/anchor, Gurugram hero height and Team biography
previews. Native gallery/director/menu dialogs retain Escape and focus return.
Home, Story and Team fit 390px with root text enlarged to 200% in English and
Japanese; other assigned pages passed the recorded text-enlargement checks. Shared
Stay dropdown renders at 288px with valid review destinations. The homepage
carousel reaches the second set of three real properties. The runnable Story/Team
route check passes locally. No browser errors were reported in the checked flows.


Hosted follow-up release `dpl_GhTMLUaHUParixsdaS7Z35hMckrU` is promoted to the
public Vercel alias. All 22 redesigned EN/JA routes and the runnable Story/Team
checks passed there. The exact old user-shared About Team fragment reached the
new Team page in the live mobile browser, with six biography previews and no
horizontal overflow or browser errors. Deployment-scoped error logs were empty
at verification. Six selected homepage photo publications remain pending CMS login.

## September 24 baseline review

The user requested a baseline commit before beginning the new designer-handoff
port. Reviewed the pending source changes for correctness, accessibility, security,
data-loss risk and unnecessary complexity; no blocking source findings remained.
No new handoff presentation changes are included in this baseline.

Fresh lint and TypeScript checks pass. The production build passes using the
existing local Docker database configuration, including all 176 tests and the
locale/route audits. The first build attempt lacked `DATABASE_URL` in its default
production environment; no environment files or credentials were changed.

The existing Story/Team check incorrectly accepted a failed sitemap response
while Docker was offline. It now requires successful current-page and sitemap
responses plus a sitemap root element. After starting the local database, the
strengthened check passes against the built application. Sampled mobile browser
checks confirm legacy review-anchor forwarding, no horizontal overflow, and
profile-dialog Escape/focus return, with no browser errors. This is baseline
verification, not a fresh exhaustive visual audit of every page.
