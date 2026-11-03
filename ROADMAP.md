# Remaining delivery work

The rebuilt application and shared CMS are active on Vercel. Custom-domain cutover,
final design/content acceptance and the launch checks below remain open.
[DEPLOYMENT.md](DEPLOYMENT.md) owns current operating state; completed work is in
Git history and the retained [feedback evidence](research/feedback-2026-10-13/verification.md).

## Design approval and consolidation

Supported redesign compositions are implemented behind `?design=new`; clean URLs
retain the current experience. Source files and deliberate adaptations are in the
[design reference](research/design-reference.md). Outstanding decisions:

| Area | Remaining decision or input |
| --- | --- |
| Shared shell | Final Contact/Stays modal designs; resolve Manage Booking and unsupported legal/governance actions through verified local journeys or explicit omission. |
| Home | Approve rendered composition, category-image rights and review excerpts; verify the six selected Property images in the shared CMS. Finalize cross-page business metrics rather than treating migration counts as portfolio totals. |
| All Stays | Omit, relabel or implement guest, amenity, neighbourhood, sorting, map, price and availability controls only with complete data/contracts. Existing date inputs are browse filters. |
| Property | Decide structured street addresses, policies, sourced reviews/ratings and room/mobile rate actions. Keep rooms conditional. Prices remain absent without an authoritative provider source. |
| Dining | Confirm property-specific hours, cuisine, seating and outlet phones. Accept existing telephone handoffs or approve a distinct restaurant enquiry contract. |
| Events | Reconcile venue inventory, every area/capacity and catering/support claim; approve the phone/Contact handoff or a distinct event form. Missing Aura, Sky Pavilion and KLJ lawn figures remain in the feedback tracker. |
| Managed Housing | Approve service scope, meal/cook availability, lead times, billing/account arrangements and Japanese copy. The expanded eleven-field form is implemented and uses the active enquiry pipeline. |
| Story / Team | Approve people/roles, founding claims, archival photo rights/caption, separate page structure and sister-company destinations; Ahuja Rentals needs a verified destination or explicit omission. Sister Companies remains on Team. |
| Help | Approve FAQ policies, operating hours, response/language claims and supported booking-change/quote actions. |
| Gurugram | Approve the combined accommodation/events page, event placement and cross-city strategy; area descriptions, distances and extra actions need verified data. |

Before approval, complete responsive, keyboard, 200% text-enlargement and interactive
state checks across both languages, including real font/fallback rendering and
shared-media delivery on the deployment network. Obtain a larger Events banquet
master if the existing 704px image is insufficient for its placement.

Refresh the broad design browser checks for the current Dining composition,
PeopleStrong Careers destination and active enquiry forms before consolidation.
`scripts/check-help-and-dining.mjs` covers the revised Help/Dining journeys.

After approval, promote the chosen compositions, remove the rejected variants,
query resolver, comparison toolbar/clearance, review indexing/rendering guards and
flag-only tests. Verify clean URLs, caching and that obsolete query values no
longer change output. Move approved `redesignHomepageImage` selections into
`homepageImage` and remove the temporary field through a reviewed migration.
Long Stays is retired; its [redirect and persisted-data outcome](URL_MIGRATION.md#long-stays-retirement-2026-10-07)
remain compatibility requirements.

## Content and editorial ownership

- [ ] Resolve the Payload/Next development request-context mismatch after a public
  page initializes Payload before Admin: authenticated Preview can report that
  `draftMode` is outside a request scope, and revalidation can lose its cache
  context. This also reproduces on the released baseline. Use the compiled
  application (`pnpm build` then `pnpm start`) for CMS release verification.

- [ ] Obtain approved copy and a portrait for Jai’s additional Team profile. Team
  records and portraits are managed in the CMS; biographies remain stored for
  editorial use and the About comparison. Medha’s truncated career-history
  sentence is omitted. [Team indexing](URL_MIGRATION.md#story-and-team) remains
  a separate approval from the standalone page release.

- [ ] Finish remaining rows in the [owner feedback tracker](https://docs.google.com/spreadsheets/d/1xkNLxPJpgDc476qDUIRtj90cWPHbTr-F3qXCybirASI/edit).
  Its Implementation status column owns row-level outcomes. October 17 publication
  is complete; outstanding rows need approved photos/access, genuine reviews,
  room/venue details, outlet phones, offers, opening dates, hero material or team
  profiles. Use the existing plans in `scripts/data/property-feedback/`; their
  runners remain Docker-only. Do not replace inaccessible approved imagery.
- [ ] Confirm the four property closures mentioned at 22:45 in the
  [October 8 call](https://app.read.ai/analytics/meetings/01M4CXGY122TGYW6RY1CZ4ADBA/transcript).
  The transcript does not name them. Obtain current identities and approved
  public-URL outcomes before changing published inventory.
- [ ] Complete owner factual/media-rights review and the deferred broader Japanese
  editorial review. Reconcile the [historical property defect ledger](research/public-site/property-detail-content-2026-08-03.md)
  against today's records: identities, room sizes, amenities, distances, venue
  facts, claims, review attribution and watermarked/cross-property floor plans.
  Rights review includes Central Park's Square Yards plans, Park Place's six
  ABC Realty plans and unrelated Belaire/CommonFloor plan, Belaire's PropTiger/DLF
  plans and branded M3M/Belgravia imagery; Preview migration did not license them.
  Approve corrections/removals in English before aligning Japanese. Review legal
  identity and the Whistleblower Policy with the responsible owner.
- [ ] Resolve business-metric definitions, source and date across Home, About and
  Partner. The redesign's previously approved 500+ Properties / 2,500 Rooms /
  8 Cities is not derived from the site's 41 retained Property identities; later
  city-count removal and cross-page inconsistencies require current owner review.
- [ ] Guard Coming Soon navigation when editors remove all announcements; the
  link must not target an absent section. Obtain the approved favicon.
- [ ] Review navigation wording if CMS ownership of shared interface labels is
  requested. Fixed page editors now own informational/policy copy, both Home
  designs, photographs, listing introductions and venue capacities; Site Settings
  supplies shell logo/contact/social/footer/SEO overrides. Enquiry routing,
  WhatsApp destinations, public routes and booking contracts remain code-owned
  configuration.
- [ ] Replace undersized imported Web Story posters with approved full-resolution
  originals. Existing published images can be retained during text edits; newly
  selected posters must satisfy current geometry requirements.
- [ ] Configure CMS password-recovery email delivery; administrator ownership is
  recorded in [DEPLOYMENT.md](DEPLOYMENT.md#operator-access).
- [ ] Confirm editor/publisher ownership after the legacy agency-draft/Ahuja-approval
  workflow. Complete the first
  authenticated shared-CMS draft → Preview → Production publish/unpublish/republish
  smoke test, including Namrata/Sohan's property-management handover, and verify
  detail, aggregate and sitemap consumers. October 17's
  approved backend maintenance exception does not replace that editorial proof.
- [ ] Establish ongoing independent CMS database/Media backup ownership, schedule,
  retention and restore proof. Past checkpoint restores do not establish a
  scheduled service; hosted Media replacement/deletion stays disabled.

## Booking, routes and measurement

- [ ] Confirm BookMyStay/Sabre contracts, provider IDs/parameters, vendor contacts,
  failure behavior and real booking confirmation/cancellation outcomes. Validate
  mobile handoff and trace completed bookings without handling card data locally.
- [ ] Replace temporary hotel/apartment stay-length classification and the Parklane
  exception with approved minimum-stay/eligibility data before adding availability
  or richer booking behavior.
- [ ] Finish pending aliases, property identities, six job URLs and `/privacy-policy/`
  in [URL_MIGRATION.md](URL_MIGRATION.md). Careers uses PeopleStrong; verify board
  ownership, current jobs and applicant-data handling. Refresh live sitemap,
  translated-link and redirect evidence immediately before domain launch.
- [ ] Resolve retained campaign attribution, distinct dining/banquet flows, any active
  social feed and six disabled virtual tours; preserve or explicitly retire each.
  See the [WordPress functionality baseline](research/wordpress-functionality-audit-2026-09-26.md).
- [ ] Inventory cookies/tags and implement approved reversible consent, analytics
  events and conversion measurement. No attribution storage by default. Define
  baseline traffic, rankings, performance, enquiries and direct-booking conversion.

## Enquiry activation checklist

Hotel, Apartment, Managed Housing and Partner forms are active on the main Vercel
site with Production Sheets, Salesforce and approved Microsoft staff notifications.
Contact Us provides direct phone and email contacts. Guest mail and dedicated
restaurant/banquet/campaign forms remain outside activation. Do not restore
obsolete staging-only release gates.
[DEPLOYMENT.md](DEPLOYMENT.md#enquiry-delivery-boundary) owns flags, identities,
monitoring, exact release/rollback targets and retention constraints.

- [ ] Verify business propagation for the remaining form kinds and native CRM
  automation under separately authorized testing: Housing → Hotel Sales,
  Apartment check-in → custom Event Date and Restaurant date → Follow-up Date.
  The completed Contact test does not prove every form or Salesforce inbox receipt.
  Resolve the legacy Hotels text-to-lookup mapping before adopting it; current
  code retains property context in Description/Comments.
- [ ] Approve any additional dining/campaign UI and its recipients, fields, source,
  success/failure behavior and safe verification before activation. Eight
  provisioned tracker layouts do not authorize eight UI journeys.
- [ ] Finalize separate temporary-journal, processing-history, mail, backup,
  provider-history/export and Salesforce retention/deletion policies. Main-record
  retention is 12 months as internal policy; automatic tracker expiry was removed
  from scope. Do not reactivate it or add retention text/a privacy checkbox to
  forms from historical requirements. `/privacy-policy/` remains separate work.
- [ ] Confirm agency data-handling/offboarding ownership, Sohan's authenticated
  protected-source custodian access and an alert backup person. Staff tracker
  access and Sohan's Reservations/alert ownership were confirmed October 26;
  do not resend invitations or request alternate addresses.
  Separately verify that the legacy lead workbook's anyone-with-link access,
  flagged at 17:41 in the October 8 call, was restricted. Current tracker access
  does not prove the old workbook was secured; follow the legacy-data boundary
  in [DEPLOYMENT.md](DEPLOYMENT.md#rollback-and-recovery).
- [ ] Review when Salesforce adoption permits retiring the parallel tracker.
  No bidirectional Sheet/CRM sync or historical lead import is approved.

### Email sender and lead notification handover

Microsoft delegated sending and Reservations failure/recovery alerts work without
an operator computer. Existing Salesforce notifications also run; keep the approved
staff routing with SEM excluded and SEO retained.

- [ ] Approve the guest-only acknowledgement envelope replacing legacy guest CCs
  and personal Reply-To headers, then separately verify provider and inbox delivery
  before enabling guest mail. Prepared EN/JA copy is receipt-only.
- [ ] Agree a rollback window and retire the inactive temporary Resend alert
  credential explicitly. Resend domain setup and Microsoft app-only RBAC are
  optional alternatives; neither blocks working delegated mail.
- [ ] Revisit independent outage coverage and backup/inactivity handling if requested.
  Additional enquiry backup/outage services were explicitly deferred October 26;
  retain existing recovery and alerts without adding services or changing billing.

## Launch verification

- [ ] Add CI with the relevant existing checks, critical-flow browser/accessibility
  automation and performance budgets. Implement and verify CSP/HSTS and the rest
  of the security-header baseline against media, booking and draft preview.
- [ ] Test guest/editor journeys on mobile/desktop, keyboards, slow networks and
  provider failures; audit access roles, sessions, abuse controls, SEO, consent and
  analytics. Review permissions/account ownership and outstanding collaborator
  invitation acceptance in the deployment runbook.
- [ ] Resolve measured LCP issues on Home, Property and Web Stories after identifying
  the actual candidate; avoid making every image eager.
- [ ] Rehearse deployment, CMS migration recovery, accepted-enquiry preservation,
  domain/redirect rollback and post-launch checks. Keep the deployed enquiry
  runtime and recovery targets compatible during subsequent releases.
- [ ] Approve custom-domain cutover and operational ownership; verify traceable
  bookings, redirects and conversion/error monitoring after launch. Prioritize
  later features from observed guest and operational needs.

## Deferred product scope

Blog topic/month filters need a complete approved topic model; free-form SEO tags
are insufficient. Expanded curated properties and Destinations navigation need
photography/city editorial review. A versioned external property API requires a
real consumer and contract using the same published source as guest pages.
