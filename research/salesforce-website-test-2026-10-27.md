# Website → Salesforce controlled test — October 27, 2026

## Result

**Passed through the actual website form.** One Submit click on the protected
Preview Contact page returned `enq-f8eef867-a6c9-4a62-8d85-e253d776faf4`.
The existing acceptance API committed its immutable plan in the TEST enquiry
database, then the immediate worker used the approved Preview OIDC → Vercel
Connect → Salesforce connection and existing create-only transport.

The same reference and complete source summary were verified in both the
[standard Lead](https://app-connect-2215.lightning.force.com/lightning/r/Lead/00QOW00000zcXfl2AE/view)
and its automatically generated
[operational tracker record](https://app-connect-2215.lightning.force.com/lightning/r/Lead__c/a08OW000016pNGNYA2/view).
Both are Apartment Sales, status **New**, owned by **Sandeep Kumar**. Their
Description/Comments retain the same source fingerprint:
`23a6c891dfdc4fd40b9b3031f62080cce35ff7233e5624f7877ae44df5370d48`.
The test query begins **TEST ENQUIRY — NO ACTION REQUIRED** and explicitly says
there is no real guest, booking or sales follow-up. Both marked records remain
for review; neither was updated, converted, deleted or submitted again.

The matching TEST Sheet append was independently read at
`'Contact Us Enquiries'!A12:AF12` in spreadsheet
`1Lz8cdAhMg1Cn-7rCoW1Sw_Eo7iTiQwCgkdBqhDedBDE`. It retains the same reference,
timestamp, synthetic contact details, Others category and full test query.
No Production Sheet row or application staff/guest email was included.

This is distinct from the earlier **direct Salesforce UI** test, reference
`sf-test-f53e2381-f436-45f1-a29a-f48a2ad6582e`. That earlier test did not exercise
the website; this later test does. The user corrected that distinction and
explicitly asked to enable and test the website connection.

## Scope and deployment

- Vercel project: `prj_dipBp6ca5io9uyoUsXosZ8mKfvkN`, team
  `team_IaA7ejPKM9WPiBGuWZQhmGe7`.
- Protected **Preview**: `dpl_5t3uHwuAUr1NPU94Youf6Yxxkpuj`,
  `https://ahuja-residences-website-2gt44xmg5-akshaypatelys-projects.vercel.app`.
- Form: `/contact-us/?design=new`; frontend/API behavior is shared with the
  existing Contact form, with no replacement submission endpoint.
- Accepted at `2026-10-28T06:36:50.664Z` = **11:36 p.m. PDT October 27**.
- Synthetic name `TEST Website Salesforce Enquiry`, email
  `website-salesforce@example.invalid`, phone all zeros, category Others, no
  campaign. The visible synthetic-data acknowledgement was checked.
- Deployment-only test ID `f8eef867-a6c9-4a62-8d85-e253d776faf4`; acceptance
  expires at `2026-10-28T07:19:31.268Z` = **12:19 a.m. PDT October 28**.
- Source manifest: 556 files,
  SHA-256 `2089d6e920eb364df7150ae0ab93d3ec2c78bc3af7094914a691c85717949539`.
  Later documentation updates are not runtime changes to that build.

Only this deployment receives the test scope. It accepts one exact synthetic
Contact/Others identity and a marked query; the server fixes the durable key and
reference across browsers. A changed payload conflicts instead of creating a
second enquiry. The worker selects only that reference, accepts exactly one TEST
Sheet task plus one validated Salesforce task, and rejects application mail.
Complete identity and mapping metadata must pass before it exposes a Salesforce
credential to the transport. Production, Development, foreign projects, expired
windows and broad/unbound CRM dispatch remain rejected.

Existing Salesforce configuration, permissions, flows, schemas and ownership
rules were unchanged. No new connector, Production trust, database grant,
scheduled job or recovery-URL change was made. The normal main Vercel deployment
was not replaced, and its `/api/enquiries/` capabilities still returned
`enabled:false` after the test. Existing Preview/Production recovery schedules
continue to use their previous targets.

## Verification and limits

The authenticated status route for this Preview returned HTTP **200**, ready
**true**, with pending, unknown, rejected, interrupted, maintenance and overdue
counts all **zero**, and a fresh recovery heartbeat. The check called the existing
health-only GET using existing private credentials inside Supabase; no credential
values were returned. Deployment error logs contained zero error records.

Local TypeScript, changed-file ESLint and `git diff --check` passed. The hosted
build passed 316 tests with 5 database-dependent tests skipped (321 reported
tests), locale and route audits, TypeScript and the optimized Next build. New
regressions cover the Preview/time/input boundaries, fixed-key acceptance,
changed payload rejection, full metadata gating, and one provider create across
repeated worker runs, including an uncertain result. The existing durable
Postgres replay tests were not rerun locally because Docker did not respond;
the hosted acceptance/journal and real provider writes were verified above.

There was one browser Submit and no live retry/error injection or second create.
This test validates Contact/Others; it is not evidence for every other form's
native business routing, scheduled automation or date meaning. Native emails to
Sandeep were authorized under the
[notification review](salesforce-test-notification-review-2026-10-25.md#october-27-live-notification-review-after-restored-sign-in),
but his inbox was not accessed, so actual delivery/count remains unverified.
Ongoing or Production Salesforce delivery is not activated by this test.
