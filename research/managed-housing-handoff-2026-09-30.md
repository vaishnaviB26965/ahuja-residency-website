# Managed Housing standalone handoff — September 30, 2026

## Source and scope

The user supplied a separate Managed Housing design after the Long Stays recheck:
`/Users/akshay/Library/Containers/net.whatsapp.WhatsApp/Data/tmp/documents/662267E1-191A-4AF2-B864-CA00D58E0DC6/Ahuja Residences - Managed Housing.html`.
Its SHA-256 is `d43790664315e8de05313204788161e608e7c97e3fe2aa1532256295065d7bcc`.
The earlier `design_handoff_ahuja_residences` directory had only the combined Long
Stays template; this later standalone file establishes the separate page target.

The supported composition is implemented at `/managed-housing/?design=new` and
its Japanese equivalent. Clean/current URLs retain their existing component and
content. Long Stays remains a separate page; its earlier fidelity findings are
not closed by this work.

## Implementation

- Replaced the superseded long-form introduction, statement, meeting-room feature
  and navy form with the supplied split hero, services/process columns, four steps
  and stone-background enquiry section with a white form panel.
- Added the company-specific form fields: company, name, work email, optional phone,
  city, optional area, start date, duration, residents, rooms/apartments and note.
- Added the fixed two-action mobile bar at the supplied 860px breakpoint, with
  safe-area, footer, WhatsApp and review-toolbar clearance. Form columns collapse
  at 560px. Native enquiry links move keyboard focus to the enquiry section.
- Reused the existing central contact content and local Team sister-company anchor.
  New unique page copy is paired in the existing English/Japanese content family;
  no CMS schema or shared-data write was needed. Deleted obsolete new-mode form
  content, component markup and styles rather than preserving unused contracts.

The hero is the exact source photograph referenced by the standalone HTML:
`https://ahujaresidences.com/wp-content/uploads/2025/10/Ahuja-Residency-GCR-8-scaled.webp`.
It already appears in the reviewed property editorial inventory. The optimized
1600×994 WebP is `public/images/redesign-editorial/managed-housing-hero.webp`
(179,114 bytes), served through Next Image. The source describes it as a garden
entrance, but the actual image shows a dining room; both localized alt texts are
corrected accordingly. This does not change the existing photo-rights release gate.

## Intentional differences and delivery boundary

The supplied form does not deliver an enquiry. It simulates a send and redirects
to a prototype thank-you page with a fabricated reference and the guest's first
name in query parameters. The implementation retains the existing disabled-form
boundary, announces that online enquiries are unavailable, and provides working
telephone/email links. No simulated receipt, guest data collection or new delivery
integration is introduced. Prototype city/date/headcount values are not prefilled.

The unverified 1–3-business-day reply promise and consolidated-invoice claim are
omitted. The meal/cook service marked `TO VERIFY` is omitted from the nine-item
service list; meal requirements can be discussed with the team. Services are
qualified by property and agreed housing plan, and lead time/account/billing details
require confirmation. The form's unsupported privacy promise is replaced by its
unavailable status. These preserve the existing operational gates in ROADMAP.md.

Small muted text uses the established accessible color. Contact targets retain
44px minimum height, and the existing shared header/footer/navigation remain.
Those choices, qualified copy, omitted meal item and disabled form presentation
are the intentional differences from the new reference.

## Verification

The legacy public page and supplied reference were inspected at desktop and
mobile sizes before implementation. The retained Managed Housing block in
`scripts/check-design-system.mjs` was updated for the new composition and form;
its focused execution covers English/Japanese responsive layouts, image loading,
keyboard enquiry anchors, sister-company navigation, contact destinations,
disabled/empty form controls, enlarged text, mobile action clearance and
clean/current/unknown-mode isolation.

The first browser run exposed a 320px overflow caused by the hero image's minimum
height and aspect ratio. Constraining the image container to its grid width fixes
the overflow without clipping page content. Enlarged-text checks also corrected
submit-button padding and excessive Japanese label tracking.

Final focused browser checks passed in both languages at 320, 390, 560, 561, 768,
860, 861, 1024, 1180 and 1440px, plus 200% text. Desktop/mobile English and
mobile/tablet Japanese screenshots were inspected; the local browser reported no
uncaught errors. A source comparison confirmed 46 supported English headings,
paragraphs, service names, form labels and option labels against the supplied HTML,
and the exact hero source. Only the intentional copy differences above remain.

Lint, typecheck, locale/route audit and `git diff --check` passed using Node 24.
The unchanged current-page content was also compared against HEAD in both
languages. The browser check executed only the revised Managed Housing block of
the retained design-system script, not its unrelated site-wide checks. No full
application build, shared-CMS change, deployment, live enquiry, commit or push was
performed during the initial implementation review. A separate code review found no blocking correctness, accessibility,
security or complexity issues; no dependency or client-side state was added.

## Release review

The user subsequently authorized review, merge to main, push and deployment.
The final independent review found no release-blocking correctness, security,
accessibility or regression issues. The production build passed with all 198 Node
tests, locale/route audits and TypeScript. Local `.env.production.local` contained
empty database/secret overrides, so the build explicitly used the existing loopback
fixture settings without editing those files or using shared-write credentials.
The protected Preview and Git-triggered Production release follow DEPLOYMENT.md;
the new page stays opt-in and its enquiry form remains disabled.

Project-memory MCP remains unavailable because its OAuth connection requires
authorization; durable outcomes are recorded here and in ROADMAP.md.
