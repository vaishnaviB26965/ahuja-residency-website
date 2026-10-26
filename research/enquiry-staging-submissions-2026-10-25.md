# TEST-only staging submissions — October 25, 2026

Akshay asked to allow submissions while the website remains in staging. The
implemented scope is protected synthetic TEST submissions to the existing TEST
tracker; it does not enable real guest collection, Salesforce lead delivery or
enquiry email. The Salesforce sandbox test remains separate and unperformed.

## Deployment and controls

- Ready Preview: `dpl_DWbYWv2VjGdwvcmgwyecAPXjRgyJ`, built from local `140f5f2`.
- [Contact form](https://ahuja-residences-website-kjc3ozv09-akshaypatelys-projects.vercel.app/contact-us/?design=new).
- Deployment-only `ENQUIRY_ACCEPT_ENABLED=test-only` and
  `ENQUIRY_DISPATCH_ENABLED=test-only`.
- Deployment-only `ENQUIRY_STAFF_MAIL_MODE` is the empty string, which disables
  staff mail. Do not substitute the literal `off`: it is not a valid mail mode
  when acceptance/dispatch are enabled. The project-level Preview mail setting
  was not changed; future review deployments must retain the explicit override
  unless mail is separately authorized.
- Runtime Salesforce and guest-mail routes remain null. No Salesforce record,
  real staff notification or guest acknowledgement was sent.
- Vercel Authentication remains enabled. Akshay completed browser sign-in.
- Existing Supabase recovery URLs/jobs, cloud failure alerts, Vault credentials,
  public Vercel alias and WordPress were not changed.

Read-only `/api/enquiries/` checks before and after verification returned
`enabled:true`, `syntheticOnly:true`, notice `synthetic-test-only-v1` and
`recoveryReady:true`. The TEST journal retains its one-day schedule. Names must
start with `TEST ` and email addresses must end in `@example.invalid`; these
requirements are enforced by the server before saving. This is not approval
for business retention or a public release.

## Hosted verification

The enabled Contact form displayed editable controls, its synthetic-data
acknowledgement checkbox and an enabled Submit button. One synthetic browser
submission used `TEST Staging Sheets Only 2026-10-25`, a reserved invalid-domain
email address, an all-zero test phone and an explicit test-only query.

Saved reference: `enq-0c7c7476-f522-4456-933a-53f29eeb89d0`.

The browser showed its receipt. Google Sheets connector readback confirmed the
exact reference and expected values in row 10 of Contact Us Enquiries in the
existing [TEST workbook](https://docs.google.com/spreadsheets/d/1Lz8cdAhMg1Cn-7rCoW1Sw_Eo7iTiQwCgkdBqhDedBDE/edit).
A bounded reference-column read found exactly one matching row. The submitted
phone, category `others`, query, locale `en`, canonical page and notice columns
matched. No production tracker was written.

A separate synthetic negative request with a name lacking the TEST prefix was
rejected with HTTP 422 / `synthetic-only`, before saving. No second positive
submission or retry was needed. The original successful form was reloaded to
leave a fresh form for Akshay.

[Successful browser receipt](enquiry-form-qa-2026-10-25/staging-submission-receipt.jpg).
[Fresh enabled form and checkbox](enquiry-form-qa-2026-10-25/staging-submissions-enabled.jpg).

The deployment build ran 310 tests: 305 passed, five explicit local-database
skips, zero failures; locale/route audits, TypeScript, optimized compilation and
all 329 static pages passed. All 501 application/test/config source files
matched the reviewed candidate after verification. No app source, dependency or
database schema was changed for activation.

The public Vercel alias remained on `dpl_33NmTWjNNvmdtFoqur9SACGcxgGh`, commit
`cba11e7`. Local main was not pushed and no Production deployment was created or
promoted. The previous no-send QA Preview is also unchanged. Live guest
collection, staff/guest sending, Salesforce writes and Production release retain
their separate [activation gates](../ROADMAP.md#enquiry-activation-checklist).

Akshay subsequently approved staging email. A separate [Microsoft email-enabled
Preview](enquiry-staging-mail-2026-10-25.md) passed browser → TEST Sheet → Gmail
Inbox verification; this earlier Sheets-only URL remains unchanged.
