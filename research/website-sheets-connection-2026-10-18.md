# Website to Sheets connection — October 18, 2026

## Authorized scope and outcome

Akshay requested finishing the new website/Sheets connection while keeping
Salesforce read-only. The implemented runtime is Sheets only; Salesforce and
staff/guest mail destinations are null, and the worker rejects any persisted plan
containing them. WordPress remains read-only. No Salesforce interaction or change
was needed for this slice.

Hosted Preview and protected staged Production now pass browser → private Supabase
journal → immediate Google Sheets delivery. Automatic Supabase recovery is also
installed and verified. This later hookup supersedes the earlier local-only
preparation recorded below. No real guest data, Salesforce write or email was
sent. Existing Supabase Free capacity was used with no billing change. Public
Production flags remain off and the public alias was not promoted. See
[DEPLOYMENT.md](../DEPLOYMENT.md#enquiry-delivery-boundary) for the current runbook
and the [ROADMAP checklist](../ROADMAP.md#enquiry-activation-checklist) for public
release and business decisions.

## Initial existing-account inspection (before provisioning)

Existing Vercel CLI access and the existing Supabase Marketplace SSO provided
dashboard access. No additional login from Akshay is needed at this point.
The hosting account is `_akshaypatel_@berkeley.edu`; the five Sheets remain owned
by the separately selected `akshaypatel.y@gmail.com` account.

- Vercel project `ahuja-residences-website`, team `akshaypatelys-projects`, is on
  Hobby. OIDC is enabled; cron definitions are empty. No enquiry environment
  variables exist on the hosted project. Existing CMS settings were not changed.
- Supabase org `vercel_icfg_XdZo5GwHJyCEaPefhwmYcFDW` is Free and managed through
  Vercel Marketplace. The signed-in account is its Owner.
- Current shared CMS project `ahuja-residences-staging`, ref
  `qxxilaxnebqulmqqlrpd`, is the active resource in Mumbai. The old
  `ahuja-residences-production`, ref `rlmirsnimedtgudtjbke`, is suspended.
  Neither was changed, resumed or reused for enquiries.
- Downloaded the trusted database root from authenticated Database Settings.
  A strict TLS, read-only privilege query confirmed that the existing CMS Preview
  principal has CREATEROLE, CREATEDB and BYPASSRLS and owns CMS tables. It is not a
  superuser. This rules out schema-only production enquiry isolation in that
  existing database. No guest/CMS rows were read or exported for the audit.
- Inspected the new-project form only; no project/password/security/billing
  submission occurred. The proposed TEST name is `ahuja-website-enquiries-test`.
  The form initially enables the Data API and automatic table exposure; review
  these settings before any isolated resource is created. No browser form
  values should be mistaken for saved configuration.

The official [Vercel cron limits](https://vercel.com/docs/cron-jobs/usage-and-pricing)
allow daily-only Hobby schedules and minute-level Pro schedules. The
[Hobby plan](https://vercel.com/docs/plans/hobby) is personal/non-commercial.
[Vercel Pro](https://vercel.com/pricing) is listed from USD 20/month plus usage.
[Supabase pricing](https://supabase.com/pricing) lists two active Free projects,
inactivity pausing, and Pro from USD 25/month with one project's compute credit;
additional active projects add compute. These are public reference prices, not
an approved or account-specific checkout quote. Do not assume two extra isolated
projects are covered by the existing Free installation or approve an upgrade
without reviewing the actual project count and invoice.

## Implementation and verification

Hosted support checks exact Vercel project/environment, verified TLS, owner-only
environment binding and real SQL permissions. Acceptance/worker identities are
separate and cannot own tables, create roles/schemas or bypass RLS. The explicit
setup helper refuses an occupied CMS database or an existing bound journal and
saves private recovery material before creating roles. Runtime secrets and
certificates were not added to the repository or hosted environment.

The worker obtains the actual environment's Google identity, awaits bounded
batches and reports private count-only health. Missing/stale heartbeat, unknown
writes, interrupted claims, permanent rejection or overdue work closes hosted
acceptance. Unknown writes are never blindly retried. The health endpoint is an
implemented building block; no independent alert delivery was installed.

Live acknowledgement and receipt copy is prepared in EN/JA and bound to a notice
version. It is not approved legal/privacy wording. The expanded Housing form's
surrounding availability text now follows its actual connection state, preserving
the existing layout and telephone/email links.

Verified against the real isolated local PostgreSQL instance:

- Acceptance races, immutable/idempotent plans, safe interrupted claims, worker
  overlap, table-maintenance recovery and completed-payload expiry.
- Actual limited-role positive/negative DML, role ownership/membership rejection,
  column-level grant creep, environment-binding drift, heartbeat and cascade
  deletion. The role test's disposable database and reserved TEST roles were
  removed afterward.
- 228 ordinary Node tests passed; two explicit database tests skipped there and
  both passed separately. TypeScript, full ESLint, final changed-file ESLint,
  locale/route audits, final production build and `git diff --check` passed.
  The build used the existing local CMS configuration and two prerender workers;
  it was not a deployment. Final UI changes were included in the final build.

Two new synthetic browser receipts were checked field by field:

| Form | Reference | Accepted TEST range |
| --- | --- | --- |
| English Contact, new design | `enq-8b93cb19-5599-498a-ad5c-a6be2c7d1e5e` | `'Contact Us Enquiries'!A5:AF5` |
| Japanese expanded Housing, new design | `enq-c38c47d9-05d4-4c11-933d-9e731890df1f` | `'Managed Housing Enquiries'!A6:AM6` |

Each reference appeared once. Readback preserved leading-zero Contact phone,
Japanese text, blank optional Housing phone, city/duration IDs, ISO start date,
numeric resident/unit counts and `synthetic-test-only-v1`. Repeating the worker
processed zero records. Authenticated status returned 200 with an empty healthy
queue; unauthenticated status returned 401. The TEST workbook now retains 18
synthetic rows, including earlier fixtures/checks. The four production files
received no new lead rows. Saved receipts/ranges are in the
[provisioning manifest](lead-tracker-provisioning-2026-10-17.json).

Screenshots were saved locally and shown in chat for the English and Japanese
receipts. They contain synthetic details only. Private audit configuration was
removed; the local preview and its private rehearsal configuration remain
available for review. Changes remain uncommitted.

## Remaining boundary

Actual hosted provisioning needs the reviewed storage/scheduler choice and any
paid/access approval. Then configure scoped limited secrets and authorize a
protected Preview deployment/TEST verification. Live acceptance additionally
needs the reviewed notice/privacy-policy route, journal/Sheet/backup retention,
operational monitoring and release approval. Available account access already
works. Missing staff Google sign-in identities remain the deferred sharing todo
Akshay requested; do not ask for old tracker access or invent personal addresses.

Salesforce and Microsoft 365 are separate later integration work. The current
Sheets-only slice neither activates them nor requires their credentials.


## Immediate Submit delivery follow-up

Akshay questioned why the Sheet write did not start on Submit. Corrected the
normal delivery path: after durable acceptance the application schedules that
saved reference immediately using the installed framework's Next.js `after`.
The callback awaits the same guarded dispatcher; cron is recovery/maintenance,
not the normal delivery trigger. This does not add a dependency, provider,
credential, paid service or Salesforce/mail action.

The journal's parameterized reference filter keeps an immediate attempt from
processing unrelated backlog. It reuses the worker lock and atomic claims, and
accepted/unknown writes stay protected from repeats. A scheduling failure cannot
undo a committed receipt. Immediate attempts do not refresh the recovery
heartbeat, so normal traffic cannot mask a stopped scheduler. The framework
keeps the callback alive within its function duration; durable recovery remains
necessary when that invocation is interrupted.

A real local-browser Contact submission reached TEST without invoking either
cron or the manual worker:

- Reference: `enq-7f9e5145-fe54-4329-9a86-9ac1a8b5c98b`.
- Exact readback: `'Contact Us Enquiries'!A6:AF6`, one matching reference, correct
  fields/leading-zero phone, accepted journal receipt and no pending maintenance.
- Repeating the same HTTP submission/key returned the original reference and
  retained one Sheet row and the original task receipt.
- TEST now retains 19 synthetic rows. No production row, CRM record or mail was sent.

231 ordinary tests passed, with three explicit PostgreSQL tests skipped there;
all three passed separately. New checks prove post-commit scheduling, receipt
preservation when scheduling fails, reference-only selection, no reclaim after
accepted dispatch, immediate/scheduled overlap protection and no masking of the
recovery heartbeat. TypeScript, targeted enquiry/API ESLint, production build and
`git diff --check` passed. The local receipt screenshot was saved for review.
Hosted provisioning, billing and release remain unchanged and inactive.

## Hosted setup status follow-up

Read the authenticated Supabase billing page and Vercel Marketplace plan selector.
The current installation has no payment method configured. Expanding the plan
details quotes Supabase Pro from USD 25/month, with the current active CMS Micro
compute at USD 10 and a USD 10 credit, totaling USD 25/month before overages.
The selector explicitly applies the plan to every product in this installation;
that current-project quote does not include new enquiry compute. No plan was
selected or submitted, and the selector was cancelled. Vercel team billing still
shows Hobby; its upgrade control was not invoked. No billing/security settings
changed. The account-specific quote screenshot is retained privately for review.

## Correction: existing Supabase capacity before additional spending

Akshay challenged the storage-budget prerequisite and clarified that leads should
go to Salesforce/Sheets. The budget request overstated the requirement: extra
paid storage has not been shown necessary. Supabase is the private delivery
journal only; the staff destinations remain the new Sheets and, after a change
to the read-only scope and proper integration/testing, Salesforce.

A fresh authorized Vercel integration read again returned one available Supabase
resource (`ahuja-residences-staging`) and one suspended resource
(`ahuja-residences-production`). The official Free plan allows two active
projects; account-wide quota still needs checking. The official Supavisor FAQ
documents multiple logical databases and role/database/mode-specific pools.
This supports evaluating one additional Free project containing separately
permissioned TEST/production databases, instead of assuming two additional paid
projects. The existing CMS administrator boundary still cannot contain live guest
payloads safely. Cross-database denial, actual pooler routing and backup handling
must be verified before claiming the revised candidate is deployed or isolated.
No hosted resource, grant, credential, billing or release change occurred.

Sources: [Free plan](https://supabase.com/pricing),
[Supavisor FAQ](https://supabase.com/docs/guides/troubleshooting/supavisor-faq-YyP5tI).


## Hosted Supabase hookup and recovery

Akshay explicitly instructed use of the existing Supabase installation and later
approved a dedicated Vercel protection credential for its private recovery job.
The first credential action was rejected by automatic approval review because the
bypass scope needed specific authorization; it was not worked around. After the
explicit approval, Vercel created one dedicated credential, preserving the original
one. Google uses short-lived identity federation, with no service-account keys.

The existing integration created `ahuja-website-enquiries`, project ref
`oeomkitthcqjrhywpiay`, store `store_VTaSb5EDUAR3YuLF`, Mumbai, on its quoted
**$0 Supabase Free Plan**. No payment method, plan change, CMS write, password reset,
old-resource resumption or automatic Vercel project connection occurred. Only scoped
limited enquiry credentials/configuration were installed in the appropriate Vercel
environments. Supabase owner/API/service-role credentials were not attached to the
website. Production's project-level operation flags remain absent/off.

Two fixed logical databases were created from `template0` outside the CMS resource:
`ahuja_enquiries_test` and `ahuja_enquiries_prod`. PUBLIC CONNECT and TEMPORARY are
revoked on each; only its two limited runtime roles can connect. Roles have no
ownership, memberships, CREATEDB, CREATEROLE, SUPERUSER or BYPASSRLS and have a
five-connection limit. Runtime verification of both identities, owner bindings and
effective DML grants passed for both environments. All four TEST↔Production
connection attempts were denied with SQLSTATE 42501. All four runtime identities
were also denied both Vault reads and recovery-function execution. Strict TLS
passed against the actual new Supavisor host with its trusted provider root;
no certificate validation was weakened. Session provisioning uses port 5432;
limited runtime connections use the supported logical-database routing on 6543.

The final protected working-tree deployments are:

| Scope | Deployment | URL |
| --- | --- | --- |
| Synthetic Preview | `dpl_2zudVaAvAKSKRcTihA98MHGvPP5c` | [TEST website](https://ahuja-residences-website-jckrtab4l-akshaypatelys-projects.vercel.app/contact-us/) |
| Staged Production, `--skip-domain` | `dpl_5oxg2Nsbu2LNm16BNwQmCtQcVFkf` | [Protected production connection](https://ahuja-residences-website-21uxaxdeo-akshaypatelys-projects.vercel.app/contact-us/) |

The public `ahuja-residences-website.vercel.app` alias was separately checked and
still resolves to October 17 deployment `dpl_33NmTWjNNvmdtFoqur9SACGcxgGh`. No commit,
push, pull request, public promotion or custom-domain cutover was performed.
The preflight discovered that CLI upload included local `.env` and media despite
Git ignore rules. `.vercelignore` excluded them before any actual upload; only the
needed provisioning manifest remains among research build inputs.

Real browser submissions first passed on protected deployments
`dpl_Gg1qN2tLABvGV3FwS1QftPXqtguZ` (Preview) and
`dpl_4C14PQQU4vXXgc4JXCL2y2JLR3bF` (staged Production). Their exact same-key
requests were replayed against the final deployments, returning HTTP 202 and the
same references. Readback and durable receipts each show one row, accepted status
and no pending table maintenance. The production row is explicitly synthetic:
`TEST Production Connection — No Follow-up`, `staged-production@example.invalid`.

| Environment / trigger | Reference | Accepted range |
| --- | --- | --- |
| Preview browser, immediate callback | `enq-52e2e6d1-18ff-4d39-9490-b90b783dde08` | `'Contact Us Enquiries'!A7:AF7` in TEST |
| Staged Production browser, immediate callback | `enq-d50e86b0-639f-4691-96e9-1c4d121cde38` | `'Contact Us Enquiries'!A3:AF3` in Reservations |
| Preview committed plan, no immediate callback | `enq-b00fc1b7-d4d7-4ad7-9a82-4d82032a3ad8` | `'Contact Us Enquiries'!A8:AF8` in TEST |

The third request was accepted through the same journal class with the limited
TEST acceptance identity, deliberately omitting the immediate callback. No manual
worker processed it. The automatic schedule delivered it on the next minute,
proving recovery of saved work. TEST now contains **21** synthetic rows;
Reservations contains **one** synthetic setup row; the other three production
files remain empty. No rows were removed. All five Overview status cells were
updated narrowly, read back and reviewed in native Sheets at 100% zoom, preserving
formatting, protections, formulas and sharing. No unrelated workbook was edited.

Recovery runs in the new resource's default `postgres` database using `pg_cron`,
synchronous `http` and encrypted Vault. Jobs 1/2 run every minute for TEST and staged
Production; job 3 expires only their safe job history after seven days. Cron SQL
contains no credentials. The restricted SECURITY INVOKER function pins the exact
project host and worker path, bounds the HTTPS call and records no headers,
response bodies or guest data. Its URLs were updated only after final builds were
Ready. Manual final-runtime checks returned 200 after all eight layouts in each
environment were verified using their actual deployed identity. Automatic jobs
also recorded success. Website SQL identities cannot execute the function or read
Vault; provider administrator/service roles retain their normal Vault access.
No `pg_net` credential queue is used because its headers are role-readable under
the [provider's documented limitation](https://supabase.com/docs/guides/troubleshooting/database-roles-can-read-request-headers-queued-by-pg_net-ad6357).

Production acceptance still requires recovery within five minutes and no unresolved
failures. Preview is synthetic-only and permits supervised manual recovery without
a recent heartbeat, while still blocking unknown/interrupted/rejected/overdue work.
Recovery preflights all eight layouts before claiming work or refreshing health;
a regression proves schema/access drift cannot produce a healthy heartbeat.
The worker returned 401 when invoked through Vercel login without its separate
application bearer secret. Count-only health never exposes guest details.

Final validation: 233 ordinary Node checks passed; three explicit database checks
are skipped without their isolated test configuration. The updated real-role
regression passed separately, including logical-database cross-access and TEMPORARY
denials. TypeScript, changed-file ESLint and both final hosted builds passed; the
builds include the complete Node and locale/route audits. Earlier journal database
regressions remain applicable because their logic was unchanged in this follow-up.

Remaining public release decisions are independent incident notification coverage,
Free-resource inactivity and backup/restore handling, reviewed notice/privacy route,
and journal/Sheet/backup retention. The prepared seven-day Production journal
configuration is for synthetic staging and is not business retention approval.
Staff Google sign-ins remain the user's deferred sharing todo. Dedicated dining
and campaign forms remain deferred; current telephone/Contact handoffs are intact.
No additional account login is required for the completed protected Sheets hookup.


Final automatic runs at **20:44 UTC** succeeded for both jobs, each after its final
Vault target URL update. Authenticated health on both final builds returned HTTP
200 / `ready:true`, with pending, unknown, interrupted, rejected, maintenance and
overdue counts all zero. Narrow reference readback after same-key replay confirmed
one row per browser enquiry and one queued-recovery row. A credential-value scan
of all 52 changed/new source and documentation files found zero matches;
`git diff --check` passed. Temporary owner/provider and setup credential copies
were removed after verification; active scoped values remain in provider secret
stores. The working tree remains uncommitted, including unrelated pre-existing
feedback evidence which was left untouched.


## Staging alerts, restore rehearsal and retention follow-up

Akshay explicitly selected **akshaypatel.y@gmail.com** for failure alerts and
instructed completion of technical checks while keeping the site in staging.
Gmail profile readback confirmed that account. The clearly labeled setup email
`1a15121c79dd0e18` returned both SENT and INBOX labels, with no guest details or
credentials. The ACTIVE `ahuja-staging-failure-alerts` schedule runs every five
minutes in this chat, reads only the two protected stages, and emails on a new
failed state or recovery. It suppresses unchanged incidents and healthy results.
It uses existing CLI/Gmail access, no new service or billing, and depends on the
computer/app being on. This staging monitor is not independent production incident
coverage. Guest/staff enquiry mail and Salesforce writes remain disabled.

The existing capabilities endpoint now returns a safe `recoveryReady` boolean,
strict about recent recovery even in synthetic Preview. The read-only monitor
also checks notice/environment/acceptance and rejects public/foreign/credential-
bearing targets. It prints no raw provider body or credential. Two regressions
cover stopped recovery, malformed/missing signals and unsafe targets; final
ordinary checks total 235 passing with three explicit database tests skipped.
TypeScript, changed-file ESLint and both hosted builds passed.

Updated protected stages:

- Preview `dpl_9p2HJpRX7xGZt3GqjP9j6A76bvxY`:
  https://ahuja-residences-website-guo2cfuwf-akshaypatelys-projects.vercel.app
- Production staging `dpl_9sFPehRsTCNMyYgbSPZhNcaWTA1g`, `--skip-domain`:
  https://ahuja-residences-website-4gb2k58dq-akshaypatelys-projects.vercel.app

Both were Ready before Vault targets were switched; each recovery call returned
200 and the read-only staging monitor reported both healthy. No new lead was
submitted in this follow-up and no public promotion or commit occurred.

The backup rehearsal used PostgreSQL 17 `pg_dump` with an exported read-only
snapshot and verified TLS, covering only the isolated `enquiry` schema. Both local
disposable restores matched all four tables by row count/fingerprint and preserved
limited role grants, with PUBLIC database access/temporary creation revoked. The
snapshot held two TEST requests/tasks and one synthetic Production request/task.
Only rehearsal-created local databases/roles were removed. The CMS was excluded;
no hosted row/configuration was changed by the backup test. Temporary dumps and
owner setup copies were removed after success. Routine offsite backup scheduling
and Free-resource inactivity remain production operations work.

The retention recommendation is a proposal: plan for **12 months for the main
enquiry record and required processing evidence**, with periodic review of closed
leads and separate booking/accounting retention. [MeitY's notified DPDP Rules](https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf),
rules 6/8, include one-year provisions; rule 1 phases their commencement. This is
not a determination of Ahuja's legal scope or an instruction to erase records.
The prior Salesforce inspection did not establish a retention policy. Its data,
settings and automation remain untouched. Staging retention is unchanged; no new
business deletion rule was enabled. The current runbook remains in DEPLOYMENT.md.

## Cloud staging monitor and temporary email sender

Akshay requested removing the computer/app dependency while keeping the website
in staging. Supabase owner-only monitoring now runs in the existing dedicated
Free enquiry resource; it never uses the CMS resource. Job
`ahuja-staging-enquiry-health` (ID 4) checks both protected immutable deployments
every five minutes through the approved Vault protection credential. Its first
automatic run succeeded at 22:50 UTC. It reads capabilities only and does not
run recovery or refresh the worker heartbeat it is checking. Healthy baselines
and unchanged failures produce no event; failure/recovery transitions persist
safe event IDs before email delivery. Full provider bodies, guest records and
credentials are excluded. The four website SQL identities cannot read the
schema/events or invoke either monitoring or email functions.

After the Microsoft 365 question, the October 17 read-only WordPress evidence
confirmed its existing sender: WP Mail SMTP connected to
`reservations@ahujaresidency.com`. That connection does not authorize the new app.
Akshay explicitly chose **temporary Resend now, Microsoft 365 replacement later**,
and signed into Resend with his Gmail. A dedicated Sending access key is stored
only in private Supabase Vault entry `ahuja_staging_resend`; the website receives
no email credential. One unused setup key briefly appeared in a setup result;
Akshay explicitly approved its permanent revocation, the provider confirmed its
deletion, and a fresh send-only replacement was stored privately. The revoked key
was never connected to Supabase or any application. No domain/DNS or billing
change was made, and no Gmail OAuth token was exported.

`ahuja-staging-enquiry-alerts` (ID 6) dispatches pending safe events every minute
as the resource owner. The fixed test sender is `onboarding@resend.dev`, which
can mail only its account owner's address in this setup. The recipient remains
`akshaypatel.y@gmail.com`. Job history contains safe counts rather than headers
or provider response bodies. Transient retries retain the event ID and immutable
payload; permanent rejections and uncertain events older than 23 hours are held
instead of risking duplicate mail beyond Resend's 24-hour idempotency window.
Accepted messages cannot resend, and dispatch has a 60-accepted-message UTC daily
cap. The existing history-retention job includes both new jobs, still seven days.

The actual **automatic Supabase job**, rather than a local send command, sent
one clearly labeled synthetic setup message at **22:57 UTC**:

- Event `873e1c83-ee12-4fbd-ac2b-ae97bb45ce35`.
- Resend receipt `01a1513b-8f30-7265-81df-a806efb57590`, provider status Delivered.
- Gmail message `1a1513b925c7d274`, confirmed INBOX with matching event/body.
- Subject `[STAGING TEST] Ahuja cloud enquiry alerts`; the body explicitly says
  this is a synthetic setup test and no actual outage is being reported.

The former Codex heartbeat `ahuja-staging-failure-alerts` was then **PAUSED**;
tool readback confirmed that status. Cloud monitoring and email sending do not
require the laptop or Codex. The existing CLI script remains a manual health
diagnostic only. A monitor in this same Supabase resource cannot detect the
resource's full outage, pause or scheduler failure; independent production
coverage remains a launch item.

The runnable disposable PostgreSQL regression exercises healthy/stopped delivery,
HTTP failure, malformed responses, duplicate suppression, recovery transitions,
public-target rejection, overlap locks, restricted execution, missing sender,
email retries with unchanged idempotency/payload, permanent rejections and expired
uncertainty holds. It passed. The ordinary Node suite remains 235 passing, with
four explicit database tests skipped without isolated configuration; the new
database regression passed separately. Targeted ESLint and diff checks passed.
No website rebuild was needed for these owner-only SQL jobs and documentation.

The [canonical email handover](../ROADMAP.md#email-sender-and-lead-notification-handover)
now records company Microsoft 365 authorization, the company failure-alert owner
and backup, new-site lead routing approval and whether legacy agency CCs should
continue receiving guest details. No change to Google file ownership is implied.
Guest/staff enquiry email and Salesforce delivery remain disconnected. The public
alias, protected staging deployments, WordPress and Salesforce were unchanged.

Final readback at **22:59 UTC** found both stages healthy, all four recovery/monitor/email jobs active with successful latest runs, and exactly one accepted synthetic email event with one attempt. The later automatic sender run stayed quiet. All four app SQL identities were denied monitoring schema usage, sender execution and Vault reads. A scan of 56 changed/new source and documentation files found zero active credential values. Temporary owner/setup and Resend key copies were removed after verification; active credentials remain only in provider stores. No changes were committed.

## Approved lead recipients and Reservations email handover

Akshay approved the existing WordPress staff To/CC routes with one explicit
change: exclude sem@digitactix.com from every new-site staff notification.
seo@digitactix.com and the remaining internal recipients/copies are retained.
The typed eight-form policy in src/enquiries/notification-routing.ts is consumed
by the delivery-plan builder whenever staff mail is explicitly requested;
callers configure the sender/subject but cannot replace staff To/CC destinations.
Each persisted plan gets independent recipient arrays. Both Managed Housing
variants share the approved route; staff Reply-To remains the guest email.
Historical WordPress evidence is unchanged and no WordPress write occurred.

Hosted staff/guest mail remains inactive pending Microsoft 365 integration;
this change sends no staff enquiry emails and does not add tasks to existing
accepted Sheets-only plans. Salesforce remains read-only. Supabase cloud alerts
remain active, with the local monitor paused as explicitly confirmed by Akshay.
The current failure-alert recipient remains akshaypatel.y@gmail.com. The
canonical roadmap now explicitly tracks replacing it with
reservations@ahujaresidency.com after company mailbox/Microsoft 365 verification,
alongside replacing the temporary Resend sender. No Google file ownership
transfer or immediate company-mailbox activation is implied.

Verification for the recipient-policy change used the pinned Node 24.18.0: 235 ordinary tests passed, with four database tests explicitly skipped without isolated database configuration. The eight-form staff-routing regression verifies exact To/CC lists, SEM exclusion, retained SEO copies, guest Reply-To and independent recipient arrays. TypeScript, targeted ESLint and git diff checks passed. No hosted deployment, provider credential or current alert recipient was changed; edits remain uncommitted.


## October 19 Microsoft mailbox access follow-up

Akshay signed into the Outlook tab and asked to finish the remaining email
connection while retaining staging-only scope and read-only Salesforce. The
account-manager UI confirmed `reservations@ahujaresidency.com` and tenant reference
`debc1cc4-2229-41dd-aa80-5d34e864c58d`. The Microsoft 365 admin center explicitly
denied this account permission to view or manage the admin page. Entra setup
required a code from Microsoft Authenticator; Akshay confirmed he does not have
access to that Authenticator. This blocks further Entra permission inspection;
mailbox sign-in does not establish an unattended application authorization.

The correctly linked Vercel CLI project and team were confirmed. Its Connect
list returned no existing connectors; Marketplace messaging discovery returned
Resend, not an existing Microsoft connection. Current Vercel Connect documentation
requires Microsoft tenant setup/consent for a managed Microsoft app. No connector,
app registration, app credential, consent or Microsoft message was created. No
mailbox message was opened or exported. Outlook stays signed in.

A read-only check at `2026-10-20T02:50:13.408Z` (October 19 in America/Los_Angeles)
confirmed both recorded protected staging enquiry targets healthy, with the
expected environment/notice/recovery flags. The public alias was not checked or
changed. Existing Sheets delivery and Supabase/Resend alert configuration were
unchanged; staff/guest mail and Salesforce writes remain disabled.

The concrete next step is Ahuja Microsoft 365/Exchange administrator authorization
for a separate single-tenant website sender, with `Application Mail.Send` scoped
only to Reservations and no additive tenant-wide Entra mail grant. Runtime
credentials, mailbox-positive/outside-scope tests, synthetic delivery and alert
cutover still require completion. The canonical steps are in
[DEPLOYMENT.md](../DEPLOYMENT.md#microsoft-365-sender-authorization-handover);
[ROADMAP.md](../ROADMAP.md#email-sender-and-lead-notification-handover) records the
remaining access dependency. No application source or deployment changed in this
inspection. Documentation content/link review and diff checks are the appropriate
verification for this slice; no application build was needed.

## October 19 Resend alternative prepared

After the Microsoft access limitation was explained, Akshay selected the Resend
alternative. A pending `notify.ahujaresidency.com` domain was created in the
existing Resend account, region Tokyo (`ap-northeast-1`), ID
`1c2b4bbd-18e9-41ef-8d52-976dcfdd09d8`. Manual setup generated one TXT DKIM record
and two CNAME sending records; their exact public values are in the provisioning
JSON. These are the values from the current Resend UI, not the older Amazon SES
MX/TXT setup. All three names returned authoritative NXDOMAIN before changes.
GoDaddy sign-in is pending. No DNS, root MX/SPF, nameserver or website record was
changed. Resend receiving is off; no tracking subdomain is configured. Confirm
click/open tracking off and enforced TLS before sending.

Source now supports an explicitly enabled, hosted Preview-only synthetic Resend
staff-mail task. It is pinned to `notifications@notify.ahujaresidency.com` and
Akshay's Gmail, with no CC and a synthetic Reply-To. Real approved staff recipients
appear only in the test body. Configuration and worker checks reject other
environments or changed envelopes before claiming delivery. Durable journal
claims prevent replay after accepted, unknown or interrupted sends; a stable
Resend idempotency key provides an additional 24-hour provider safeguard.
Salesforce and guest mail remain disconnected.

No key, hosted environment, deployment, recovery URL, existing cloud alert sender
or recipient changed. DNS/key approval, verification and actual staging delivery
remain outstanding. Canonical activation steps are in
[DEPLOYMENT.md](../DEPLOYMENT.md#resend-sending-domain-staging-setup).

Verification used pinned Node 24.18.0: 241 ordinary tests passed, with four
database integration tests explicitly skipped without an isolated test database.
New regressions cover recipient/environment isolation, confirmed receipts, quota
backoff and blocked replay of accepted/uncertain sends. TypeScript, targeted
ESLint, locale/route audits and the full Next build passed. Initial builds were
blocked by blank local production secrets and a saved retired CMS connection;
fresh Preview configuration resolved this without modifying existing local env
files or hosted settings. The successful build rendered all 329 static pages
against the current shared CMS, with local publication disabled, an ephemeral
Payload secret, no Blob write token and all enquiry/mail flags off. The temporary
pulled configuration was removed afterward. No shared schema/content write,
provider send, deployment or public promotion occurred. Changes remain
uncommitted; inbox delivery cannot be claimed before DNS and hosted tests.


## October 20 Microsoft staging identity created

A helper completed Reservations' Authenticator challenge. Entra home then showed
no assigned roles. Akshay explicitly approved Microsoft Platform Policies, a
single-tenant staging app, exact Vercel Preview federation and Reservations-only
Exchange Application Mail.Send when an administrator is available. The new app
and one federated credential were created and verified in the UI; their actual
client/application/service-principal IDs are recorded in the provisioning manifest
and deployment handover. The default delegated User.Read request was removed;
API permissions now shows No permissions added. No permanent secret, Production
trust, Exchange role/scope, WordPress change or Salesforce change was created.

After a reported administrator sign-in, a refreshed Exchange tab still identified
Reservations and exposed only My account, Groups, Settings and Block or allow.
Administrator access is not verified. An Exchange administrator must authorize
the single-mailbox application role; completing MFA for Reservations does not
assign that role. Existing cloud alerts remain on Resend/Gmail.

A prepared keyless authentication client has fixed tenant/client/Vercel routing,
Preview-only claim checks, expiry checks and sanitized failures. Three focused
regression tests, targeted ESLint, TypeScript and diff checks passed under Node
24.18.0. The client is not activated in the hosted worker; actual token exchange
and mail delivery remain unverified. No deployment or public promotion occurred.

On a further October 20 read-only inspection, Reservations' PIM My roles showed
zero active assignments and zero eligible assignments, with a P2/Governance
licensing notice. Admin consent requests were set to No and all editing controls
were disabled. User consent settings returned 401 / No access. The account has no
observed role it can activate to complete the approved app-only grant, and the
built-in approval-request workflow is unavailable. This is not evidence that
delegated Mail.Send is prohibited: Microsoft's permissions reference distinguishes
its default user-consent requirement from application Mail.Send, and the tenant's
actual delegated consent outcome remains untested. No new consent, redirect URI,
refresh token, permission request or configuration change was created. The
administrator handover remains valid for the approved keyless application flow.
The existing app's permission picker was inspected under Microsoft Graph →
Delegated permissions: Mail.Send (Send mail as a user) shows default Admin consent
required: No, with an explicit tenant-override warning. Neither it nor
Mail.Send.Shared was selected or added. This confirms an alternative permission
type exists, not that this account's real consent or token renewal would succeed.

## October 20 delegated Microsoft staging connection verified

Akshay explicitly approved enabling public-client/device-code sign-in for the
existing staging app and accepting the displayed send-as-user, maintain-access
and basic-profile permissions for Reservations, with renewable authorization in
private Supabase Vault and tests only to Gmail and Reservations. The saved
public-client setting was verified after reload. A fresh device flow then
succeeded without administrator consent and issued `profile openid email
https://graph.microsoft.com/Mail.Send`. No inbox-reading, shared-mailbox sending,
application Mail.Send, permanent client secret or Production trust was added.

A direct Graph test, reference
`ahuja-ms-e7059ddc-c05c-47e9-83db-e7e7716be365`, was accepted and observed in
both inboxes. Direct refresh succeeded. The renewable connection was saved in
the dedicated enquiry resource's private Vault as `ahuja_staging_microsoft`.
The database HTTP renewal prototype failed Microsoft TLS; it was replaced by
Vercel HTTPS renewal with certificate verification retained. TEST-only SQL
functions read/save that one connection, with a refresh-token digest preventing
concurrent overwrites. All four app roles remain unable to read Vault directly;
only the TEST worker can call the narrow connection and alert functions.
Delegated tokens are not bound to the separate app-only Vercel federation.

Protected Preview `dpl_Dy7KsAqYkrMj1mHjUbQTWvvS7eb8` built successfully with
253 tests passing and four explicit database integration skips, plus locale/route
audits, TypeScript and 329 static pages. The synthetic hosted submission
`enq-9b7d30fc-c42e-4f64-a700-761075a26e7b` produced Contact row 9 in the TEST
workbook and Gmail message `1a1586a7c7b2f685` from Reservations. Repeating the
same key returned the same reference; readback found exactly one row and one
matching email. Expiring the cached token before the submission proved actual
Vercel renewal; Vault recorded the refreshed authorization at
`2026-10-20T08:25:31.005335Z`. The Preview mail mode is saved for future builds.
All actual staff To/CC destinations remain only in the synthetic review body.

Supabase-triggered synthetic alert `f9b4895e-2518-4596-b523-16ad05f62cd2`
was accepted at `2026-10-20T08:53:29.32762Z` and observed in Gmail and the
Reservations Inbox. Its durable receipt stayed accepted with one attempt after
another dispatch. The new sender commits held claims before Graph calls;
uncertain sends remain held, and only explicit throttling retries automatically.
A request without the internal worker bearer returned 401 even with normal
Vercel CLI protection access.

After inbox proof, only Preview's recovery URL moved to the Ready deployment.
Existing alert job 6 now calls `dispatch_microsoft_staging_alerts()` every minute;
its automatic run succeeded at `2026-10-20T09:41:00.546196Z`. Ordinary failure and
recovery mail now goes to Reservations, completing Akshay's approved Gmail
replacement. The old Resend function/key remain inactive rollback resources.
Both staging health checks were healthy at `2026-10-20T09:40:41Z`; no local
monitor, DNS or billing change was needed. Public Production still resolves to
`dpl_33NmTWjNNvmdtFoqur9SACGcxgGh`. WordPress, Salesforce, Production mail
flags, real staff/guest delivery and shared CMS content were unchanged. Setup
tokens and pulled configuration were removed locally after cloud verification.
The canonical operations/rollback instructions are in
[DEPLOYMENT.md](../DEPLOYMENT.md#reservations-delegated-staging-connection);
live-release and owner/backup follow-ups remain in ROADMAP.md.
