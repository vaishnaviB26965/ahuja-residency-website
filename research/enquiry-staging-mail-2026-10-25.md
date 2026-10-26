# Microsoft staging email activation — October 25, 2026

Akshay explicitly authorized turning emails on after the Sheets-only test. The
implemented scope remains protected synthetic staging: one notification per
accepted TEST enquiry from Reservations to Akshay's Gmail. Real staff recipients,
guest acknowledgements, Salesforce writes and Production activation remain off.
This does not consume or execute the separately held Salesforce sandbox test.

## Active review deployment

- Ready Preview: `dpl_EvxPTTzCBh6R5m6AS4WrgECaMncU`, source `140f5f2`.
- [Email-enabled Contact form](https://ahuja-residences-website-fkjkno6a1-akshaypatelys-projects.vercel.app/contact-us/?design=new).
- Deployment-only acceptance and dispatch flags: `test-only`.
- Deployment-only mail mode: `microsoft-staging`.
- Sender: `reservations@ahujaresidency.com` through the existing delegated
  Microsoft Graph connection and private Vault renewal broker.
- Sole actual recipient: `akshaypatel.y@gmail.com`; no CC or BCC.
- Intended operational To/CC addresses are displayed in the test body only.
- Submitted email remains a synthetic `@example.invalid` Reply-To; no guest
  acknowledgement task is created. Runtime Salesforce and guest routes remain null.

No new account, consent scope, permanent client secret, DNS, billing, project
environment setting or cloud recovery/monitoring target was added or changed.
The earlier Sheets-only Preview remains unchanged and is available for no-mail
review. A later deployment must explicitly select its intended mail mode rather
than assuming the current project's Preview default is off.

## Actual browser-to-inbox verification

One browser submission used `TEST Microsoft Mail Check 2026-10-25`, a synthetic
invalid-domain email, an all-zero test phone, category `others` and an explicit
test-only query. The acknowledgement checkbox was selected. The UI saved
reference `enq-b2a6cdf6-49f2-45d4-a05f-9b0a8089684b`, displayed its receipt and
disabled further submission on that form instance.

Google Sheets readback confirmed the matching row 11 in Contact Us Enquiries in
the existing [TEST workbook](https://docs.google.com/spreadsheets/d/1Lz8cdAhMg1Cn-7rCoW1Sw_Eo7iTiQwCgkdBqhDedBDE/edit).
The name, email, phone, query, category, canonical source page, locale and notice
columns matched. No production workbook was written.

Gmail search and message readback confirmed actual **INBOX** arrival, not merely
Graph acceptance. Message `1a175bfaed01de27` has the exact reference in its subject
and body, From Reservations, To Akshay's Gmail, no CC, and the synthetic Reply-To.
The verification search returned one message. Delivery occurred at approximately
6:07 p.m. PDT on October 25; provider UTC timestamps fall on October 26. Google's
receiving authentication results report SPF, DKIM and DMARC pass. Raw mail
headers, tokens and credential values were not saved in the repository.

[Browser receipt](enquiry-form-qa-2026-10-25/staging-mail-receipt.jpg).

Post-send capabilities stayed `enabled:true`, `syntheticOnly:true`, notice
`synthetic-test-only-v1`, `recoveryReady:true`. The form was reloaded to leave a
fresh test form. The backend's one-day TEST journal policy and real-identity
rejection remain unchanged. Existing accepted/uncertain claims were not reset
or replayed.

## Build and release boundary

The build ran 310 tests: 305 passed, five explicit database skips, zero failures;
locale/route audits, TypeScript and all 329 static pages passed. All 501
application/test/config source files matched the reviewed candidate. No app code
or schema change was required for this environment-mode activation.

The public Vercel alias remains on `dpl_33NmTWjNNvmdtFoqur9SACGcxgGh`, source
`cba11e7`. No main push, Production deployment/promotion, WordPress change,
Salesforce record or real staff/guest notification was performed. Keep the
remaining [activation gates](../ROADMAP.md#enquiry-activation-checklist) separate
from this verified staging email path.
