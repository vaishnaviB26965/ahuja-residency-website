# Legacy functionality evidence — September 26, 2026

Read-only authenticated WordPress inspection: ten Contact Form 7 definitions,
17 AFI integrations, WPCode booking/UTM snippets, global code, 15 popups,
204 redirect rows, recruitment, languages and saved social feeds. No form, email,
booking, application or settings write was performed and no guest/applicant record
was opened. Configuration is not successful delivery evidence.

This retains legacy behavior only. Current implementation/remaining gates belong
in [ROADMAP.md](../ROADMAP.md); route outcomes in
[URL_MIGRATION.md](../URL_MIGRATION.md#newly-discovered-legacy-urls--2026-09-26).

## Forms and downstream behavior

Eight main forms have staff/guest email, Sheets and Salesforce rules; legacy
WordPress also stores entries. Contact has two different destination tabs, not
proof of duplicate rows in one tab. Exact recipients/headers/mappings are in the
[routing inspection](wordpress-enquiry-routing-2026-09-26.md).

| Form (WordPress ID) | Fields beyond required name/email/phone |
| --- | --- |
| Hotel (25070) | Required check-in/out, adults, children and message; five hidden UTM fields. |
| Apartments (25185) | Required duration (1–12 months or 12+), check-in and message; five UTM fields. |
| Contact Us (26668) | Required category: Hotels, Service Apartments, Banquets, Meeting Rooms, Others; optional query; five UTM fields plus source/campaign tracker fields. |
| Managed Housing (26687) and Partner (26660) | Required Hotel/Suites/Apartment service; optional message; five UTM fields. |
| Restaurant (26585) | Required booking date; optional query; five UTM fields. No party-size or time field in this definition. |
| Banquet Booking (23418) | Required location, attendees (1–1000), date and free-text event type; optional details; five UTM fields. |
| Banquets Landing Page (27342) | Required date, event type (Wedding, Corporate, Christmas Party, New Year Party, Others) and one of four venue choices; optional details; five UTM fields. No attendee field. |
| Book a table (24390) | Name/phone/guest count/date required; email and message optional. A date-only field is labelled Date & Time. Two configuration errors; public usage unresolved. |
| Contact Us copy (27639) | Contact categories/query fields; a campaign tracker field, without the same five hidden UTM fields. Public usage unresolved. |

All ten forms configured a Thank You redirect and empty Additional Settings.
Definitions had no acceptance checkbox; this does not establish privacy text
elsewhere. Source defects requiring an explicit outcome:

- Legacy Salesforce editors displayed blank Email/Phone mappings and Apartment
  duration despite required form fields. Enabled rules alone do not prove data
  propagation. Current app mappings are a separate verified contract.
- The banquet campaign email references missing tags; its actual field/AFI contract
  differs from the general banquet form. A page redirect does not migrate that flow.
- Book a table has configuration errors/no matching AFI rule; public use remains
  unresolved. Do not confuse it with the main Restaurant Form or invent a ninth
  website journey from its saved definition.

## Contact-number conflicts

Both the public Contact page and its saved editor content contain these conflicts.
Neither label nor dial link is independently authoritative:

| Location | WordPress displayed number | WordPress `tel:` number | September 26 local snapshot |
| --- | --- | --- | --- |
| Mumbai | 9220904630 | 9819302345 | 9220904630 |
| Ahmedabad | 9910809659 | 7838947410 | 7838947410 |
| Bangalore | 9220904013 | 7428918185 | 9220904013 |

Bangalore's captured dial target matches Chennai. October feedback subsequently
resolved Ahmedabad to `+91 9910809659` and the office to `+91 124 7177445`.
Reconcile remaining historical conflicts with current approved content; do not
reapply the September snapshot as live configuration.

## Recruitment, tracking and dormant features

- Six native job links have category/type/location filters and applications with
  name/email/phone, cover letter, PDF/DOC/DOCX CV and consent. Applicant/staff/expiry
  notifications are configured; recruitment reCAPTCHA was disabled. No applicant
  record/submission was tested. PeopleStrong, embedded jobs and Zoho were separate
  legacy entry points; the rebuilt approved PeopleStrong handoff and pending old
  job outcomes are in the URL map.
- UTM code stores five campaign parameters in session storage and fills hidden form
  fields. Tracking code includes GTM, Clarity and an active Meta Pixel plugin;
  configuration does not establish consent, ownership or working conversion events.
- Eight popups are enabled: six biographies and Restaurant/Banquet forms. Six
  Virtualle tours (Defence Colony, Hines Elevate, Emaar Digi Homes, DLF Belaire,
  Belgravia, DLF Park Place) and a demo are disabled. Their keep/retire outcome is
  separate from preserving active functionality.
- A saved Social Feed Gallery row does not prove current placement or freshness.
- The global footer has a central Reservations WhatsApp destination/preset message;
  current local implementation/settings work is tracked in the roadmap.
- Booking code forwards the provider date/occupancy/tracking contract, including
  SynXis room count clamped to adults. This was a code comparison, not a completed
  provider reservation.

## Legacy redirect boundary

The 204 rows include duplicate/conflicting rules, tracking variants, old property
names/blog paths and broad catch-alls. Query/regex matching and runtime precedence
need reconciliation. Do not copy the unrelated privacy-policy → Whistleblower target
or homepage fallbacks. The canonical URL map owns useful aliases, unresolved
property targets and six job URLs; sitemap coverage alone is insufficient.
