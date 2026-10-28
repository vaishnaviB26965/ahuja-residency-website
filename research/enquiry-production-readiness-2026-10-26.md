# Enquiry Production preparation — October 26, 2026

This records the new website's preparation, not permission to release guest
collection. Akshay requested 12-month expiry and Production email setup while
keeping live submissions and Salesforce off. He approved the exact Production
broker grant and one synthetic email to Gmail and Reservations. Staff tracker
access is confirmed; do not ask for alternate staff emails or resend invitations.

## Current outcome — October 27 scope correction

Akshay asked not to add behaviour absent from the existing enquiry flow. The
new automatic Sheet expiry was retired: cloud job 7 is inactive, the delivery
monitor's expiry dependency is removed, source route/configuration/implementation
are deleted, and private maintenance deployment
`dpl_Fxk15vEfGJ6xrnVt1RT9EtCNEm69` is removed. All five pre-existing recovery,
history and alert jobs retain their active schedules. Private count-only setup
history is retained, without a deployed target; do not reactivate it from the
previous 12-month approval.

The 12-month duration remains an internal policy decision, not an implemented
automatic deletion promise. The successful one-off mail probe's route, helpers,
flag and temporary deployments are removed as cleanup. The required Production
email transport/broker preparation is preserved. Main aliases still target
`dpl_7A2qcMTWEXikkJ1qzFdapCqGwSJo`; live submissions, Salesforce and guest mail
remain off. No new leads or test emails were sent for this correction.

Retirement readback: job 7 inactive, five existing jobs active with unchanged
schedules; Preview and production-staged delivery checks both healthy and the
monitor has no expiry dependency. Source checks: 315 Node tests, 310 passed,
5 database-dependent skips, no failures; TypeScript and changed-source ESLint
passed after regenerating Next's route types for the removed routes. The affected
monitoring regression also passed against isolated PostgreSQL with no skips,
including the retained inactive expiry function not affecting delivery health.
Disposable test databases were removed and the local PostgreSQL service stopped.
The corrected application source remains uncommitted; no replacement deployment
or public promotion was needed to retire the private automation.

The sections below are the October 26 implementation history, superseded by this
scope correction where they describe active expiry or a retained private target.

## Release boundary

- Project: `ahuja-residences-website`,
  `prj_dipBp6ca5io9uyoUsXosZ8mKfvkN`, team
  `team_IaA7ejPKM9WPiBGuWZQhmGe7`.
- Main public alias stays on `dpl_7A2qcMTWEXikkJ1qzFdapCqGwSJo`, base commit
  `7531841d8c5023155d31e801d11eb0c8dac69402`. No promotion or Git push is part
  of this slice.
- Final private maintenance candidate:
  `dpl_Fxk15vEfGJ6xrnVt1RT9EtCNEm69`,
  `ahuja-residences-website-3hyr2onjr-akshaypatelys-projects.vercel.app`.
  CLI `--prod --skip-domain` uses Production identities without promoting the
  public alias. This includes uncommitted source; the base Git SHA alone does
  not identify its complete contents.
- The reviewed deployment manifest contains 559 files, SHA-256
  `6c0905373a56c79d6f603f2b47df27da78ed94385db323e36faa0ea10b1e854b`.
  Local environment/credential files are excluded. Subsequent documentation
  updates do not change the candidate's application runtime. The subsequently
  installed monitoring SQL adds explicit RLS to its two existing private tables;
  that SQL and its isolated regression were verified separately after upload.
- Candidate acceptance and dispatch are explicitly `off`, mail-check is `off`,
  and maintenance alone is `12-months`. Salesforce and guest-mail runtime
  destinations remain null. Normal staff routing is prepared, inactive.

## Production email

Applied `src/enquiries/microsoft-production.sql` only in the dedicated
`ahuja-website-enquiries` project (`oeomkitthcqjrhywpiay`), not the shared CMS.
Only `ahuja_enquiry_worker_prod` gained database connection/schema usage and
execution of the existing Reservations token-read/renewal functions. Effective
grant readback confirmed broker access and denied direct Vault-table access and
the staging alert queue. No new OAuth scopes, inbox reading, other mailbox grant
or Production Entra federation was added.

`ENQUIRY_STAFF_MAIL_MODE=microsoft-production` is prepared only in Vercel
Production. Acceptance and dispatch remain absent/off at project scope. The
worker verifies the environment, restricted SQL identity, one approved Production
Sheet source and exact saved staff envelope before acquiring a mail token.
Accepted and uncertain messages retain the journal's no-replay controls.

The temporary private probe `dpl_GDa57pB667YWX8QunkzX2rwXU2ps` acquired the
Production broker token and sent exactly one fixed synthetic message:

- Reference: `enq-mail-check-8486c39d71eb7b7817cc289e`.
- From: `reservations@ahujaresidency.com`.
- To: `akshaypatel.y@gmail.com`, `reservations@ahujaresidency.com`.
- No CC, BCC, guest Reply-To, Sheet append or Salesforce write.
- API receipt: HTTP 200, `complete: true`, staff-email `accepted`.
- Gmail connector found one matching INBOX message at
  `2026-10-26T18:55:54Z` (11:55:54 a.m. PDT), message `1a17991c4f62969f`.
  [Verified Gmail message](https://mail.google.com/mail/u/?authuser=akshaypatel.y%40gmail.com#all/1a17991c4f62969f).
  Reservations was an addressed recipient; its Inbox was not independently read
  again during this slice.

The fixed probe uses a durable per-deployment claim; it was not posted again.
Graph acceptance alone is not inbox-delivery proof; the Gmail observation is
the independent delivery evidence. See
[Microsoft's sendMail response contract](https://learn.microsoft.com/en-us/graph/api/user-sendmail?view=graph-rest-1.0).

## Main-record expiry contract

Twelve calendar months start at the protected server-written Received at UTC
timestamp, with leap-day clamping. Only this site's canonical UUIDv4 references
in its four Production trackers/eight tabs qualify. Current complete-row values,
including operational follow-up cells, are cleared without shifting rows or
removing headers, native tables, formats or protection. This is current-cell
expiry, not purging Google revision history/comments/exports, mail, backups,
booking records or Salesforce. The seven-day staged delivery journal stays
separate. No retention duration was added to frontend copy.

The scan verifies native file/tab/table IDs, schema and exact source protections;
rejects ambiguous metadata; serializes against appends using the existing
transaction lock; verifies that the same transaction still holds that lock before
writes; rechecks candidate metadata and confirms provider receipts. A timeout
requires a fresh scan. Maximum 100 records per tab per run. Delivery incidents
block apply. The private wrapper stores only counts/time, and the existing cloud
monitor checks the hourly job and a success within 90 minutes.

The earlier Production dry run checked all eight tabs and returned eligible 0,
cleared 0, unmanaged 0. A rollback-only SQL rehearsal verified the wrapper and
monitor installation while leaving all five existing jobs unchanged. The status
table has RLS and no PUBLIC/anon/authenticated grant; the functions are owner-only.
The final private candidate repeated the count-only dry run: eligible 0, cleared
0, unmanaged 0. Authenticated mail-check returned 404, public submissions reported
`enabled: false`, unauthenticated maintenance/worker requests returned 401, and
Salesforce returned 404 without a provider call.

Installed `ahuja-enquiry-record-expiry` at `23 * * * *` with the private candidate
as its Vault URL. The initial wrapper call completed at
`2026-10-26T19:11:15.146773Z`, cleared 0, unmanaged 0, readiness true. Six cloud
jobs are active: the new expiry plus the five unchanged recovery/history/alert
jobs. Installation uses a transaction and fails without committing if its
initial run cannot complete. Expiry status and both existing monitor tables
explicitly enable RLS, with no new public table/function access.

Automatic approval review rejected the initial SQL editor's “Run without RLS”
option. That action was cancelled. The safer canonical SQL explicitly enables
RLS on all three private tables and passed an isolated PostgreSQL regression
before installation, so no warning bypass or RLS disable was used. Existing
Microsoft alert functions are SECURITY DEFINER and share the tables' postgres
owner; the worker still has no direct table reads. No additional email test was
sent during this hardening.

Google's [batchClear contract](https://developers.google.com/workspace/sheets/api/reference/rest/v4/spreadsheets.values/batchClear)
preserves non-value cell properties. It does not establish deletion of revision
history or independently copied records.

## Verification

- Final targeted expiry/probe/envelope regressions: 13 passed, including lost-lock
  refusal before a clear request. Changed-source ESLint, TypeScript and diff
  whitespace checks passed.
- Real isolated PostgreSQL regressions: 5 passed, none skipped. These cover
  delivery/expiry locking and rollback, durable no-replay behavior, acceptance
  races/restart, immediate processing, and cloud monitoring including stopped
  expiry/recovery transitions. Disposable databases were removed; the initially
  stopped local PostgreSQL container was stopped again. Shared CMS untouched.
- Local full build ran tests/locale/route checks and compiled; page-data generation
  was blocked by this shell's absent CMS `DATABASE_URL`. No shared connection was
  copied locally to work around it. Hosted build uses existing Vercel settings.
- Hosted final candidate: Ready; optimized build, TypeScript, 329 static pages,
  locale and route audits passed. Node tests: 324 total, 318 passed, 6 explicit
  database-dependent skips, no failures. The isolated PostgreSQL run above
  exercises the affected database behavior with no skips.
- RLS hardening: the monitoring PostgreSQL regression passed again (1 test,
  no skips), changed test ESLint passed; disposable databases removed and local
  PostgreSQL stopped again.
- Main and secondary project aliases were read back on the existing deployment;
  both temporary verification deployments were removed, retiring the consumed
  mail probe. Main-site GET `/api/enquiries/` still returned `enabled: false`.
- Post-install cloud checks at `2026-10-26T19:11:45Z`: Preview and
  production-staged both healthy, expiry ready. Job 7 is the hourly expiry;
  original jobs 1, 2, 3, 4 and 6 retain their schedules and active states. Readback
  verified RLS on all three private tables, anon denial of expiry-function
  execution, Production-worker denial of direct status-table access and the
  unchanged Reservations alert recipient. No error/fatal runtime log groups were
  reported for the final candidate during verification.

## Operations and deferred work

Akshay confirmed **Sohan** monitors Reservations and delivery-failure alerts.
Existing Supabase recovery and Microsoft cloud alerts remain; the local monitor
stays paused. Akshay explicitly deferred additional backup/outage services on
October 26. Supabase Free has no included project backups; monitoring within
that project cannot detect its complete outage. Independent coverage, a backup
person and provider-history/export handling remain follow-ups, with no added
services or billing changes in this slice. Sohan's protected-source custodian
grant is separate from the staff tracker access already confirmed.

Live activation, notice/privacy review and the live temporary-journal policy
remain separate release decisions. Salesforce delivery and guest mail remain off.
See the canonical [deployment contract](../DEPLOYMENT.md#production-enquiry-mail-and-record-expiry)
and [enquiry plan](../ROADMAP.md#email-sender-and-lead-notification-handover).
