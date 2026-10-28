# Controlled Production enquiry — October 27, 2026

Akshay authorized deploying the latest Production changes and one controlled
submission, while asking not to add a privacy notice absent from the legacy
flow. This authorizes the test, not general live acceptance or Salesforce.

## Deployed application

- Main release: `dpl_HDqKy4bhJVrAnhDFrAvyfJSTV3GU`,
  `ahuja-residences-website-g1c5yrg27-akshaypatelys-projects.vercel.app`.
  Both normal Vercel aliases now resolve to it. Acceptance and dispatch are
  explicitly off; `/api/enquiries/` returns `enabled: false`. Salesforce's
  operator route returns 404 in Production; runtime CRM/guest-mail destinations
  remain null.
- Protected controlled/recovery candidate: `dpl_8RxDq8GBzvmXB8egN27tav2E9aqk`,
  `ahuja-residences-website-b7ufgyeby-akshaypatelys-projects.vercel.app`.
  Deployment-only `sheets-only` acceptance/dispatch and `microsoft-production`
  staff mail use the existing Production identities and restricted broker.
- Both are Ready working-tree deployments from base commit
  `7531841d8c5023155d31e801d11eb0c8dac69402`; no Git commit/push was requested.
  Reviewed source manifest: 554 files, SHA-256
  `3511c44353da563c6c4280992c4a6f17113ac81806918b8b142e7b0dc1c0eb2a`.
  The base Git SHA alone does not identify these uncommitted source changes.
  Subsequent documentation updates do not change the deployed application.
- No new account, OAuth scope, permanent credential, billing change, Sheet,
  database schema, scheduler or WordPress write was needed.

## Legacy form parity

The September 26 read-only inspection found no acceptance/consent checkbox in
any of the eight CF7 forms. The current public Contact page was also inspected
read-only during this test: name/email/phone/category/query/Submit, with no
privacy acknowledgement or notice alongside the form. This is evidence about
the form, not a legal conclusion about requirements or text elsewhere.

Live enquiries now omit the added checkbox and do not require acknowledgement
in the API. The internal `noticeVersion` still guards the saved form/configuration
contract; it is not evidence that a guest saw a privacy notice. Both reserved
Sheet notice columns remain blank for live-mode submissions, even if a client
forges `noticeAcknowledged: true`. Existing Sheet headers and source protections
are unchanged. A partial/invalid notice context is still rejected by serialization.
Synthetic Preview retains its test-details-only checkbox. Origin, validation,
honeypot, body-size, rate and idempotency controls remain.

## One actual browser submission

The protected candidate's Contact form was submitted once with a clearly marked
TEST name, the owner's approved Gmail, all-zero synthetic phone, category Others
and “CONTROLLED WEBSITE TEST — NO ACTION REQUIRED” in the query. There was no
checkbox and no WordPress post.

- Saved reference: `enq-ba1a5f33-2c38-41ba-92ee-76b63c45ec09`.
- Receipt timestamp: `2026-10-28T05:59:42.937Z`, **10:59 p.m. PDT October 27**.
- The browser displayed the matching received/reference message and disabled
  repeat submission on that form instance. It was not clicked again.
- Reservations workbook `1W4868ehG7sdSMAvfqe7n51xz7AR_630l9An7_JreCi4`, tab
  `Contact Us Enquiries` (`sheetId` 164694091), row 4: the reference, timestamp,
  contact kind, canonical source page, English locale, synthetic values, category
  and query matched. Both notice columns were empty. The bounded reference read
  found one matching row.
- Actual Reservations **Inbox** receipt was verified after Akshay restored the
  Outlook sign-in. Subject and body match the reference and timestamp. From and
  To are Reservations; CC is Namrata and `seo@digitactix.com`. SEM is absent.
  The message is visibly marked as a controlled test; no guest auto-reply or
  Salesforce Lead task was created. Namrata/SEO inboxes were not independently read.
  Outlook search also shows the normal Sent Items copy; that is not an additional
  submission. Raw message headers or credentials were not saved.
- Authenticated Production worker readback: HTTP 200, ready true; pending,
  unknown, rejected, interrupted, overdue and maintenance counts all zero.
  No error/fatal runtime log groups were reported during verification.

## Recovery and validation

The existing `ahuja_enquiry_production_url` Vault pointer moved from the verified
`4gb2k58dq` deployment to the Ready `b7ufgyeby` candidate so immediate processing
and retries use the same staff-mail code. The owner-only existing recovery
wrapper succeeded before the test. No secret was copied into source or logs.
The former URL is the rollback target; preserve accepted/unknown task receipts
when changing a target, and never replay the test.

The five existing jobs retain their schedules. Added expiry job 7 stays inactive;
no automatic tracker deletion was reintroduced. Main-site acceptance stays off
until a separate live-enabling instruction. Synthetic testing uses the existing
seven-day Production journal binding; the twelve-month business-record duration
remains policy only, as requested.

Final cloud readback at `2026-10-28T06:04:02Z` (11:04 p.m. PDT October 27):
Preview and production-staged healthy, five active jobs, expiry inactive, and the
latest automatic Production recovery succeeded. Main-site browser and API
readback confirm submissions disabled after promotion.

Local checks: 316 Node tests (311 passed, 5 database-dependent skips), TypeScript,
changed-source ESLint and diff checks passed. Both hosted builds are Ready and
completed the normal prebuild/build pipeline. No CMS schema or content write was
performed. The earlier real PostgreSQL monitoring regression is unchanged.

See [deployment operations](../DEPLOYMENT.md#production-enquiry-mail-and-record-expiry)
for the current release boundary. Code remains uncommitted for review.
