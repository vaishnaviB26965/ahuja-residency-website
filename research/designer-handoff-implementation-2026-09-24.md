# Designer handoff implementation review — September 24, 2026

## Scope

Implemented the supported portions of the September 24 designer handoff against
baseline commit `6b67cde`. The baseline preserves the earlier reconciliation work;
this implementation is recorded separately from that baseline. The source assessment
and asset comparison are in the [handoff audit](designer-handoff-audit-2026-09-24.md).
Outstanding approvals and integration work belong to [ROADMAP.md](../ROADMAP.md).

## Reviewable changes

1. **System and editorial presentation:** added a shared token layer scoped to
   `?design=new`, retained the self-hosted Newsreader/Archivo fonts and Japanese
   fallback, mapped existing new-mode styles to the tokens, and applied weight-400
   headings. Removed superseded Home/Dining overlines and aligned supported labels
   and the restaurant CTA. Existing image sources and complete-logo/Blog-artwork
   sizing remain in place; the new pack contains no replacement photography.
2. **Navigation:** moved the new header's collapse boundary to 1180px, retained
   the utility bar down to 860px and smaller logos below 560px, and used native
   mobile accordions inside the existing accessible dialog. Book actions use the
   implemented local stay search. Footer layout retains its separate 1100px boundary.
3. **Team and Help:** inline Know more/Less biographies reuse the existing roster;
   current-mode profile dialogs remain. Help's direct contacts reuse the existing
   contact directory, with seven apartment contacts plus hotel and event teams.
4. **Property:** title-level booking/enquiry and telephone actions reuse current
   booking configuration and central reservations. Amenities show eight unique
   entries initially, expand into groups and collapse without duplicated lists.
   Verified location and review links remain.
5. **Thank-you:** adopted the supplied layout with truthful contact guidance.
   The page does not claim an enquiry was delivered or invent a reference, name or
   response-time promise. Current-mode presentation remains unchanged.

## Deliberate differences and unresolved inputs

- Written typography rules take precedence over inconsistent sample overrides:
  hero maximum 60px/weight 400, section maximum 38px and plain-title maximum 46px.
  These choices remain part of the visual approval, not a claim of pixel identity.
- Muted small text uses `#5e6670` on cream (approximately 5.29:1) because the supplied
  `#737b85` is approximately 3.90:1. The homepage search shadow was removed per the
  written shadow rule. Keyboard focus and reduced-motion behavior are preserved.
- Sister Companies stays on Team per the September 13 decision. Deferred navigation,
  Blog filters, placeholder prices and unsupported forms are not made functional by
  the handoff. Their existing roadmap gates still apply.
- Ahmedabad retains the existing contact-source number pending owner confirmation;
  the handoff's conflicting replacement and the office landline remain tracked in
  the roadmap. No contact records, CMS schemas or shared data were changed.
- Existing booking providers and contact paths remain authoritative. A delivered
  enquiry receipt requires a real submission contract and verified success.

## Verification and cleanup

- `pnpm lint`, `pnpm typecheck` and `git diff --check` passed.
  The pre-commit rerun also passed lint, type checks and the complete 48-page browser
  regression with interaction checks against the production preview.
- `pnpm build` passed using the existing local fixture database: 176 tests,
  205 translated messages, 1,629 paired content values, 177 route identities and
  327 generated pages. No shared database writes or deployment were performed.
- `node scripts/check-design-system.mjs http://localhost:3000` passed: 12 pages
  × English/Japanese × 390px/1440px (48 page checks), checking titles, heading
  weight, token activation, horizontal overflow and browser errors. Additional
  checks cover navigation boundaries, accordion/Escape/focus return, biography
  expansion, unique amenities, booking anchor, contact links, untrusted confirmation
  query parameters, enlarged text, reduced motion and current-design isolation.
- Rendered spot-checks covered Home, press logos, mobile navigation, Team, Help,
  Property and Thank-you, with supplied and existing production references inspected
  at comparable viewports. This is not an exhaustive pixel or external-provider audit.
- The built preview passed the Story/Team separation, locale redirects, legacy
  anchor and sitemap check in `scripts/check-about-routes.mjs`. Final browser checks
  against the built preview also passed at 1181, 1180, 1101, 1100, 861, 860, 560 and
  320px, covering header/footer boundaries, menu/Escape, overflow and amenities.
- Correctness, security, accessibility and data-loss review found no blocking issue
  in the supported change. Complexity review removed unused tokens, obsolete overline
  styles and the new Team's copied dialog content. No dependencies or speculative
  CMS controls were added. The browser regression script is retained for these flows.
- Live bookings, email delivery and telephone calls were not submitted. Content
  approvals, original photography limitations and final visual acceptance remain
  the roadmap's open work.

## Compare the pages

The designer preview serves the unmodified handoff `pages` directory on port 3100;
the application preview runs on port 3000. Both links require these local servers.
The [supplied Design System](http://localhost:3100/Design%20System.dc.html) is the
visual reference; [design-system.css](../src/app/design-system.css) is the scoped
application implementation.

| Page | Designer | Local new design |
| --- | --- | --- |
| Home | [Design](http://localhost:3100/home.dc.html) | [Local](http://localhost:3000/?design=new) |
| All Stays | [Design](http://localhost:3100/all-stays.dc.html) | [Local](http://localhost:3000/blogs/search-listing/?design=new) |
| Property | [Design](http://localhost:3100/property.dc.html) | [Local HAYs AIR](http://localhost:3000/hotels/hays-air-by-ahuja-residences/?design=new) |
| Dining | [Design](http://localhost:3100/restaurants.dc.html) | [Local](http://localhost:3000/food-beverages/?design=new) |
| Events | [Design](http://localhost:3100/events.dc.html) | [Local](http://localhost:3000/restaurants-banquet/?design=new) |
| Long Stays | [Design](http://localhost:3100/long-stays.dc.html) | [Local](http://localhost:3000/managed-housing/?design=new) |
| Gurugram | [Design](http://localhost:3100/destination-gurugram.dc.html) | [Local](http://localhost:3000/gurugram/?design=new) |
| Story | [Design](http://localhost:3100/story.dc.html) | [Local](http://localhost:3000/about-us/?design=new) |
| Team | [Design](http://localhost:3100/team.dc.html) | [Local](http://localhost:3000/our-team/?design=new) |
| Help | [Design](http://localhost:3100/help.dc.html) | [Local](http://localhost:3000/faqs/?design=new) |
| Blog | [Design](http://localhost:3100/news.dc.html) | [Local](http://localhost:3000/blogs/?design=new) |
| Thank-you | [Design](http://localhost:3100/thank-you.dc.html) | [Local](http://localhost:3000/thank-you/?design=new) |

Use `/ja/` before the application path for the Japanese counterpart. Clean URLs
retain the original experience; the review toolbar also provides Current/New.
