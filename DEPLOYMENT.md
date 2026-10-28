# Deployment operations

This file owns the durable Vercel and Supabase topology and release procedure.
Never add credentials, connection strings, database exports, or guest data.

## Current topology

| Environment | Application | CMS data plane |
| --- | --- | --- |
| Local | Developer machine | Docker PostgreSQL on `127.0.0.1:5433` and ignored local media |
| Preview | Protected Vercel deployment from a trusted non-production branch | Shared durable PostgreSQL database and public Blob store |
| Production | [ahuja-residences-website.vercel.app](https://ahuja-residences-website.vercel.app) from `main` | Shared durable PostgreSQL database and public Blob store |

- GitHub: `akshay-patel-y/ahuja-residency-website`
- Vercel: `akshaypatelys-projects/ahuja-residences-website`
- Vercel Functions run in Mumbai (`bom1`) through [`vercel.json`](vercel.json).
- The existing `ahujaresidences.com` domain has not been cut over.
- Preview and Production share CMS records, users, versions and Media objects. Their
  application secrets remain environment-scoped.

## Operator access

On October 26, 2026, Akshay approved renewing Diya's GitHub write/push
invitation (`diyaahuja21`) and inviting her as a Supabase **Administrator**.
On October 27, GitHub confirmed write access for `diyaahuja21`. Akshay corrected
the Supabase recipient to `diyais@stanford.edu`; its Administrator invitation shows
**Invited**, awaiting acceptance, and the superseded Gmail invitation was canceled.
Supabase access covers the Ahuja Marketplace organization's
three projects: `ahuja-residences-production`, `ahuja-residences-staging`, and
`ahuja-website-enquiries`. Administrator includes member, billing and project
management, including project deletion, but excludes organization settings and
owners. The existing release and shared-data boundaries still apply.

Supabase membership does not create a Payload CMS login or populate a developer's
local database. See [CMS bootstrap](#cms-bootstrap) for CMS accounts and
[Local development](README.md#local-development) for local content and media setup.

On October 27, Akshay completed the Vercel team's Pro upgrade; the API confirms
`pro`. The base plan is $20/month including the owner's seat, before usage and
taxes. Akshay corrected Diya's Vercel
recipient to `diyaahuja21@gmail.com`; this does not change her separate Supabase
invitation above. Akshay explicitly approved the additional $20/month deploying
seat, for a $40/month base total before usage and taxes. The invitation uses the
Developer role, which permits preview deployments and Git-based Production
deployments without owner/billing control; on Pro it applies across the team's
projects. Owner email reauthentication completed and the invitation was sent on
October 27. Vercel's pending-invitations UI and API both confirm
`diyaahuja21@gmail.com` with the Developer role, awaiting her acceptance. Team
invitations expire after one week. Access uses her own account rather than a
shared password.

## Shared-CMS publication boundary

[Decision 0004](decisions/0004-shared-cms-publication-boundary.md) replaced the
separate CMS data plane on 2026-09-02: protected Preview and Production use one
durable PostgreSQL database and one public Blob store.
Payload `_status` and versions are the release boundary; there is no record-copy
step or second promotion status. This file remains the authority for the current
topology and the executable release and rollback procedure.

## Environment contract

Each Vercel environment requires server-only `DATABASE_URL`, `PAYLOAD_SECRET`, and
`BLOB_READ_WRITE_TOKEN` values. Preview and Production database and Blob targets
match while `PAYLOAD_SECRET` remains environment-scoped. Vercel stores the Blob token
as a sensitive environment value, and the application derives the exact public image
hostname at build time.

Normal localhost uses the `.env.example` Docker identity and
`CMS_ALLOW_LOCAL_RELEASES=1` for disposable fixtures. A trusted localhost review of
shared data must omit that flag and every Blob write token; set only the non-secret
`BLOB_PUBLIC_HOSTNAME` so existing public images render without granting storage
write access.

The application refuses to start on a hosted Vercel deployment when the Blob token
is missing so uploaded media cannot silently land on an ephemeral filesystem. Local
development omits the token and uses the ignored `media/` directory instead.
New local file uploads store an empty `prefix`; public image mapping preserves their
Payload file URLs even when `BLOB_PUBLIC_HOSTNAME` enables shared-media reads.
Existing shared Media keeps its `media` prefix and public Blob URL. Do not copy local
file records into the shared CMS; upload approved originals through its release flow.
Hosted browser uploads remain server-mediated and are capped at 4 MB below Vercel's
request limit. The adapter's unconstrained direct-upload token route and remote-URL
paste feature are disabled. Public object URLs are served directly, so the adapter's
pre-hook file proxy is not installed; no-file and forged file-metadata requests are
rejected before Payload file generation. Larger approved masters require the
reviewed import workflow. Payload reserves a unique filename before each upload and
Vercel Blob adds a random suffix so replacements never overwrite a long-cached public
URL. Generated upload sizes stay disabled because adapter v3.86 does not persist their
randomized filenames; the CMS and guest UI use the stored original instead.

The Supabase Marketplace integration manages its additional `POSTGRES_*` and
`SUPABASE_*` values. Keep all values in the provider secret stores and inspect only
names and scopes with:

```bash
vercel env ls preview
vercel env ls production
```

Use the Supabase transaction-pooler connection for the hosted application's
`DATABASE_URL`; the Marketplace `POSTGRES_URL` is the source for that runtime value.
Keep Preview branch and Production secret scopes explicit although their data targets
are shared. Migration, backup and restore tools use the non-pooling connection
because those operations need a stable session. Do not reuse the application pooler
URL for them.

This split is also required for prerendering: the session pooler's 15-client limit was
exhausted by a 286-page parallel build, while the same build completed through the
transaction pooler. Treat a successful direct-connection migration check as database
evidence, not as approval to use that URL for the application runtime.

## Enquiry delivery boundary

### Current activation — October 28, 2026

Akshay explicitly approved enabling real enquiries on the main Vercel site,
including Salesforce and the existing staff notifications. This supersedes the
earlier staging-only/disabled state described in the dated setup history below.
The existing Hotel, Apartment, Contact, Managed Housing and Partnership form
placements now use the production journal/trackers, the existing live Salesforce
org and the approved Microsoft staff envelope. Guest acknowledgement email stays
off; dedicated dining/campaign forms remain deferred.

Production has `ENQUIRY_ACCEPT_ENABLED=sheets-only`,
`ENQUIRY_DISPATCH_ENABLED=sheets-only`,
`ENQUIRY_SALESFORCE_ENABLED=production`, and
`ENQUIRY_STAFF_MAIL_MODE=microsoft-production`. The legacy `sheets-only` operation
flag does not independently enable CRM: its separate Production-only flag and
validated connection are required. Preview/Development cannot select that mode.
The existing `salesforce/ahuja-website-staging` UID remains unchanged; its name is
historical. Its project link now allows this website in Preview and Production,
with Development and triggers still off. No Salesforce flow, ownership rule,
schema or provider OAuth scope was changed.

Each new normal enquiry saves one immutable plan for its production Sheet row,
one create-only standard Salesforce Lead and one Microsoft staff notification.
The CRM draft must exactly match its saved source row before it can be claimed.
Native Salesforce owner/custom-record/escalation automation remains authoritative;
it can also notify staff. The application retains the previously approved
WordPress To/CC routing with SEM excluded. It does not suppress or replace CRM
emails. No acknowledgement is fabricated for the removed form checkbox.

The temporary TEST banner/checkbox and idle instruction banner are retired. An
initial capability request does not show a false unavailable message. The live
region remains mounted for receipt/error feedback; a genuine disabled/unhealthy
state retains telephone help. Internal synthetic guards and the earlier marked
test records are unchanged.

Production OIDC → Connect → Salesforce identity, all selected metadata and both
record-type choices passed an authenticated read-only check. The capability API
reported `enabled:true`, `syntheticOnly:false`, `recoveryReady:true`; private
health had zero pending/unknown/interrupted/rejected/overdue tasks. The existing
Supabase production recovery target moved to the activated deployment and
returned 200. No schedule was added; the separate expiry job remains inactive.
This activation added no test submission or email. The October 27 website CRM
write test and separate Production Sheet/Microsoft inbox test remain the actual
provider-write evidence, not a claim of another combined live submission.

The manual clean-form activation build is `dpl_BMxWpVX2adALmNoZoLfyJhLr7oE6`
(`ahuja-residences-website-ni7qwfb0z-akshaypatelys-projects.vercel.app`), replacing
the initially activated `dpl_24WEnoeA19uZxcfVrQRVSoEudij8`. The existing recovery
Vault pointer targets its `/api/internal/enquiries/process/` route and returned
200. Promotion completed and the public alias API confirms the final deployment.
The main Contact form was inspected with an enabled Submit control and no test,
acknowledgement or unavailable banner. The public capability response remains
enabled/non-synthetic/recovery-ready, and the final deployment's error scan was
clean. Both builds use the same approved provider routing; the second build removes the
idle message and false unavailable flash while capabilities load. The full build
passed 321 tests with five database-dependent skips (326 reported), locale/route
audits, TypeScript and the optimized application build. Focused Production
mapping/identity/worker regressions passed 35 checks, including source-row
matching, missing acknowledgement, environment rejection and uncertain-create
non-replay. Local changed-file lint and whitespace checks passed. No database
regression is claimed for the five skipped checks.

This activation was initially deployed from reviewed working-tree changes over
`7531841`. Akshay subsequently authorized committing and pushing the completed
enquiry release to `main` on October 28. This source commit includes the provider
routing, form cleanup, regressions and operating evidence. The normal Git
integration can now deploy the same runtime using the configured Production
flags; inspect the public alias for the latest Git deployment. The fixed recovery
target above remains compatible and does not need to move for documentation-only
or equivalent Git builds. To pause new acceptance quickly,
the former main build `dpl_HDqKy4bhJVrAnhDFrAvyfJSTV3GU` has submissions off.
Keep the current recovery target available to finish already accepted immutable
plans; the older worker does not handle Production CRM plans. Persist a matching
off flag for future builds when intentionally pausing acceptance.

The [enquiry activation plan](ROADMAP.md#enquiry-activation-checklist) owns the
tracker inventory, staff roles, retained forms and public release criteria. The
[provisioning manifest](research/lead-tracker-provisioning-2026-10-17.json) records
the five native workbooks and their actual sharing. The October 18 hookup uses the
existing Supabase Marketplace installation and its **$0 Free** allowance: resource
`ahuja-website-enquiries`, ref `oeomkitthcqjrhywpiay`, store
`store_VTaSb5EDUAR3YuLF`, Mumbai. The shared CMS and suspended old resource were
not changed. No plan, payment method or billing change was made.

The resource contains separate logical databases `ahuja_enquiries_test` and
`ahuja_enquiries_prod`, with two limited runtime identities each. Scoped credentials
are installed in Vercel. Protected Preview permits synthetic TEST enquiries;
Production project-level acceptance/dispatch flags remain absent/off. A protected
staged Production deployment uses deployment-specific `sheets-only` flags for
synthetic verification, created with `--prod --skip-domain`. The public alias and
WordPress have not been promoted or changed. These are working-tree verification
deployments; no commit or push was authorized.

Browser submission → private Supabase journal → immediate Sheets delivery passed
in hosted Preview and staged Production. The real production identity wrote one
clearly marked synthetic Reservations row; no real guest data was used. The
[October 18 evidence](research/website-sheets-connection-2026-10-18.md) and manifest
record deployment IDs, accepted references, recovery checks and limitations.
The original delivery scope was **Sheets only**; the later synthetic Microsoft
Preview extension is documented below. Salesforce lead delivery remains disabled
and runtime CRM/guest-mail destinations remain null. On October 24 Akshay approved
the `salesforce/ahuja-website-staging` connector, its identity/API/offline grant as
`sohan.sharma@ahujaresidency.com` in the live Salesforce org, and access for only
`ahuja-residences-website` **Preview**. The connector and authorized installation
are created, dashboard token issuance passed, and the new Salesforce app's
365-day refresh-token limit and enforced IP restrictions were verified. The
protected Preview `dpl_44fJu5HZx7vyGsqJjUKHiUkEaMvX` subsequently passed the actual
hosted OIDC → Connect → Salesforce identity and complete prepared-mapping
metadata check for both standard record types and downstream field bounds.
Production and Development links and triggers are off; a real Development OIDC
exchange was denied. The credential is write-capable within Sohan's permissions;
the staging name does not isolate the live org. At that checkpoint no Lead
records were queried or submitted, and the Production deployment list and
recovery URLs were unchanged.
See the [mapping and verification evidence](research/salesforce-connection-preflight-2026-10-22.md#october-24-mapping-and-duplicate-safeguards)
for the protected URL, identifiers and verification limits, and ROADMAP.md for
the remaining controlled CRM/automation checks before activation. This setup
does not authorize live CRM dispatch or changes to existing Salesforce/WordPress
automation.

On October 25 Akshay authorized independent code review and local-main integration
of the prepared Salesforce slice. The [review and isolated verification evidence](research/salesforce-connection-preflight-2026-10-22.md#october-25-independent-review-and-local-integration)
records the result. Remote main must remain unpushed while the staging-only
instruction applies: its Git integration triggers Production deployment. This
code integration does not enable CRM dispatch or approve a controlled Lead test.

On October 27, separately approved **direct Salesforce UI** creation of one
synthetic Contact/Others enquiry passed: one standard Lead and its one native
custom tracker record, both New and assigned to Sandeep, retained the explicit
TEST/no-action description and reference. Existing configuration was unchanged.
This is not a hosted website-to-Salesforce write or journal/replay verification;
Salesforce owner-email inbox receipt also remains unverified. The [direct-test
evidence](research/salesforce-test-notification-review-2026-10-25.md#october-27-approved-direct-live-test--completed)
records the two review links and boundaries. Normal website CRM delivery and
public main-site submissions stay off.

The October 25 [form/copy review](research/enquiry-form-qa-2026-10-25/README.md)
uses protected Preview `dpl_A6qJTboZR9HfJAyNqEkJVaFumhDm` with deployment-only
acceptance, dispatch and staff-mail modes explicitly `off`. It is a no-send QA
deployment, not a replacement for the existing cloud recovery/monitoring targets.
Its browser rehearsals intercepted submissions on localhost and ran no provider
delivery. The public alias and existing project/recovery settings were unchanged.

Akshay subsequently authorized staging submissions. Protected Preview
`dpl_DWbYWv2VjGdwvcmgwyecAPXjRgyJ` enables `test-only` acceptance and dispatch,
with a deployment-only empty `ENQUIRY_STAFF_MAIL_MODE` override. It accepts
synthetic TEST details into the existing TEST journal/Sheet only; runtime
Salesforce and guest mail remain null. One hosted Contact submission and a
non-TEST rejection passed; see the [activation evidence](research/enquiry-staging-submissions-2026-10-25.md).
For Sheets-only review deployments, keep the empty mail override:
the project-level Preview mail setting remains unchanged, and literal `off` is
invalid when enquiry operations are active. This Preview does not replace the
existing cloud recovery/monitoring URLs or change the public alias. Live guest
collection and Salesforce writes remain separately gated; staging email requires
the explicit mode described below.

Akshay then explicitly authorized staging email. Preview
`dpl_EvxPTTzCBh6R5m6AS4WrgECaMncU` uses the same TEST-only acceptance/dispatch
with `ENQUIRY_STAFF_MAIL_MODE=microsoft-staging`. One new browser enquiry reached
the TEST Sheet and Akshay's Gmail Inbox from Reservations, with the same saved
reference. Actual To is fixed to Gmail with no CC; intended staff routing appears
only in the message body. Runtime Salesforce and guest mail remain null. This
Preview is the email-enabled review link; the Sheets-only Preview and existing
cloud recovery targets remain intact. See the [October 25 mail evidence](research/enquiry-staging-mail-2026-10-25.md).

### Production enquiry mail and record expiry

On October 27 Akshay authorized deploying the latest Production mail changes and
one controlled Contact submission. Both normal aliases now serve Ready
`dpl_HDqKy4bhJVrAnhDFrAvyfJSTV3GU`, with acceptance/dispatch off. The protected
test/recovery target is Ready `dpl_8RxDq8GBzvmXB8egN27tav2E9aqk` (`b7ufgyeby`),
using deployment-only `sheets-only` flags and `microsoft-production` mail. The
existing Production recovery Vault URL now targets it; no schedule was added.
One browser submission matched Production Contact row 4 and actual Reservations
Inbox receipt, with Namrata/SEO CC and SEM excluded. Salesforce and guest mail
remain disabled. See [the controlled-test evidence](research/enquiry-controlled-production-2026-10-27.md).

Akshay asked to retain legacy form behaviour where no privacy notice existed.
Read-only WordPress evidence and a current public Contact check confirm no form
acknowledgement checkbox. Live forms now omit the added checkbox; the API does not
fabricate acknowledgement, and both reserved Sheet notice fields are blank.
On October 28, after the controlled website-to-Salesforce test passed, Akshay
requested removal of the temporary TEST banner and checkbox. The shared form
client now enables only an explicitly enabled, non-synthetic capability response;
synthetic Preview remains unavailable in this cleaned-up UI. It does not silently
acknowledge a test condition or enable real submissions. The normal receipt and
phone/email fallback remain, without TEST or development-status copy. The internal
version binding, server-side synthetic validation, anti-spam and idempotency
controls remain. No new privacy page is
part of this enquiry slice; `/privacy-policy/` remains separate URL/content work.
Do not reintroduce the form checkbox from the historical schema requirements.

On October 26 Akshay authorized implementing 12-month main-record expiry and
Production mail preparation while keeping Salesforce and live submissions off.
He separately approved granting only `ahuja_enquiry_worker_prod` access to the
existing Reservations delegated broker and one synthetic test to his Gmail and
Reservations. `microsoft-production.sql` grants only connection/schema usage and
the existing token-read/renewal functions; direct Vault reads and the staging
alert queue remain denied. No OAuth scopes, Entra federation or mailbox-reading
permissions changed. The working delegated grant is not environment-bound like
the separate, inactive Preview-only app-only federation.

`ENQUIRY_STAFF_MAIL_MODE=microsoft-production` is prepared in Production.
Acceptance and dispatch stay absent/off. The runtime and worker require this
explicit mode, the matching Production worker identity, one Production Sheet
source and the approved exact staff To/CC envelope. Guest mail and Salesforce
remain disabled. Accepted or uncertain Graph sends never replay automatically.

On October 27 Akshay narrowed this work to the existing enquiry flow and asked
not to add new behaviour. The added automatic tracker expiry is retired:
`ahuja-enquiry-record-expiry` (job 7) is inactive, its dependency was removed from
the delivery monitor, its website route/configuration/implementation were deleted,
and private maintenance deployment `dpl_Fxk15vEfGJ6xrnVt1RT9EtCNEm69` was removed.
The five existing cloud jobs, their alert recipients and table protections remain
unchanged. The inactive job, private count-only status and owner-only SQL
functions remain as setup history; no deployed endpoint serves that target.
Do not reactivate them from the earlier retention approval.

The approved 12-month main-record duration remains an internal policy decision;
there is no automatic Sheet-cell deletion enforcing it. Google history/comments,
exports, mail, backups and Salesforce remain separate policy concerns. The
existing seven-day staged delivery-journal setting is unchanged. No retention
duration is added to frontend copy.

The one-off fixed-recipient email test completed successfully and its temporary
website route, flag, helpers and deployment have also been removed. At the end of
the October 27 verification, normal submissions, Salesforce and guest mail were
off. The October 28 activation above supersedes that release state; guest mail
remains off. See
[verified setup and retirement evidence](research/enquiry-production-readiness-2026-10-26.md).

### Salesforce read-only Preview check

`GET /api/internal/enquiries/salesforce/` is an operator-only metadata check.
It requires the approved Preview project and a separate high-entropy
`SALESFORCE_CHECK_SECRET`; it never falls back to the worker's `CRON_SECRET`.
Outside that Preview it returns 404, and a missing/wrong bearer returns 401.
Supply the check key only to a verification deployment, through a private process
environment; do not replace the existing worker secret or change recovery URLs.
Keep the private verification key outside the repository with mode 0600 and out
of process arguments/logs. Authenticated HTTP verification uses `vercel curl`
with the bearer header supplied through curl configuration on standard input.

`src/enquiries/salesforce-connection.ts` uses the pinned Vercel Connect SDK to
exchange the actual request's Preview OIDC token. It guards the team, project,
issuer, audience, subject, environment and expiry before exchange, then verifies
the connector, installation, tenant, external subject and token expiry. Vercel
Connect verifies the signed OIDC token and Preview-only project link. Provider
credentials remain in process memory and are never returned or logged.

The probe performs four fixed Salesforce GETs: the approved user's identity,
available API versions, standard `Lead` describe and custom `Lead__c` describe.
It verifies the asserted identity and both standard record types, returning only
selected field types/lengths and capability summaries. It reads no guest Lead
records and submits no CRM writes, enquiries, Sheet rows or mail. Standard
`Lead.LastName` feeds the existing redirect's custom `Lead__c.Full_Name__c`; the
probe checks the name/company limits on that downstream object. Errors expose
only a check phase and safe HTTP status, without provider bodies or exceptions.
The route is a manual verification tool; it is not attached to a cron or monitor.
The normal enquiry runtime still sets Salesforce routing to null.

With `?details=mappings`, the same protected GET also reads both standard record
types' UI API picklist metadata. It uses the mapping contract's pinned API v68.0,
requires Lead create capability, and checks every selected field's type, access
and lower bound, all non-default required fields, downstream name/company/comment
bounds and the approved record-type choices against `salesforce-schema.json`.
New required fields, removed choices, reduced limits or new picklist dependencies
fail `mappingVerified`; this is still a read-only preflight, not permission to send.
The default check remains four fixed GETs; detailed mapping inspection adds two.
`getVerifiedSalesforceStagingToken` requires this complete preflight before the
controlled sender receives a credential; draft validation itself is offline and
does not re-read provider metadata.

### Prepared Salesforce mapping and duplicate contract

`salesforce-mapping.ts` owns `ahuja-website-lead-v1`, an offline draft builder for
the eight legacy form kinds and the expanded Company Housing variant. The only
CRM write is standard Lead creation in the approved Preview-connected org.
The generic arbitrary field/destination mapping has been removed. Runtime CRM
routing remains null in ordinary deployments and the normal queue rejects every
Salesforce task. The bounded Preview rehearsal below is the only exception;
there is no public request field or automatic job that activates CRM.

The draft retains legacy record types: Apartment Sales for Apartment, Contact
and Partner; Hotel Sales for Hotel, Managed Housing, Restaurant and both Banquet
forms. It does not set Owner ID or change the existing ownership/redirect flows.
Both types use Status `New`; Apartment uses source `Website inquiries`, while
Hotel uses `Website`, matching the actual UI API choices. A controlled write test
must still confirm actual ownership and downstream automation.

All normalized form fields, form/version, reference, locale, source page,
property/venue context, consented attribution and notice acknowledgement are
retained in standard Description, which the existing redirect maps to custom
Comments. A reference and SHA-256 of that complete source precede the summary.
Structured fields additionally receive the verified email/phone, date/count,
service and exact picklist values. Source-specific details without a dedicated
verified field remain in the summary: Housing residents/units are not guessed
to be adult/attendee counts, nor are duration ranges forced into month choices.

Structured names use the narrowest downstream bound (Apartment 40, Hotel 80),
and Company uses 50. Longer values have a grapheme-safe abbreviated label ending
`… [full in comments]`; the full value remains in the summary and unchanged
Sheet/journal input. Oversized optional email, tracking values or URLs are omitted
from their short structured fields with an explicit mapping note, rather than
altered into a false value. Unknown optional picklist values also remain in the
summary. No package-owned external ID field is reused. Lead `Hotels__c` is
deliberately omitted: its text definition differs from the custom object's lookup,
whose resolution contract is unverified. Property name/ID/page remain in the summary.

Duplicate safeguards are independent of Salesforce's matching heuristics:

- The immutable plan and atomic `(reference, task)` claim commit before sending.
  Accepted, unknown and interrupted attempts cannot create another Lead on retry.
  Only a confirmed quota rejection is eligible for backoff; duplicate-rule
  rejections are non-retryable. HTTP 201 must contain a successful standard Lead ID.
- The create transport requests `allowSave=false`, `includeRecordDetails=false`
  and `runAsCurrentUser=true` through Salesforce's
  [Duplicate Rule Header](https://developer.salesforce.com/docs/platform/api-rest/guide/headers-duplicaterules.html).
  It never bypasses a duplicate alert, performs PATCH/upsert, or writes custom Lead.
  It discards provider messages and matching-record details.
- `reconcileSalesforceLead` is an unattached read-only operator helper using the
  saved draft. It bounds standard Lead candidates by type, original submission
  time and email (or the display name when email could not fit), reads at most
  201 candidates including deleted records, then requires the complete reference,
  fingerprint and summary match. It never merges on email alone. Missing,
  ambiguous, changed, deleted, paginated or unavailable results remain held;
  even an exact match does not authorize another create or mutate the journal.
  Keep query URLs, candidate bodies and credentials out of logs.
- Description is not a unique/filterable Salesforce key. The journal supplies
  the atomic claim; the summary supplies reconciliation evidence. It does not
  establish distributed exactly-once delivery. A new independent enquiry from
  the same guest is not automatically merged with an earlier request.

The plan builder rejects combining Salesforce with either application staff or
guest mail until a reviewed notification policy resolves the existing CRM email
actions. Current synthetic Sheets/Microsoft delivery is unchanged because its CRM
route is null. Keep the legacy Apartment check-in → custom Event Date and
Restaurant booking date → Follow-up Date behavior visible for business review;
expanded Housing retains the legacy Hotel Sales route. These choices, owner/mail
effects and complete custom-record propagation must be confirmed for each wider
CRM release. Preparing this code does not authorize another test. No Salesforce
configuration or Production grant was changed.

### One-enquiry Salesforce website rehearsal

The separately approved October 27 website test passed through the actual
Contact form → acceptance API → private journal → immediate worker → Salesforce
standard Lead → existing custom tracker, alongside one TEST Sheet row. Both CRM
records retained the reference, source fingerprint and explicit TEST query, with
owner Sandeep and status New. Health returned ready with no pending/unknown tasks;
Salesforce inbox receipt remains unverified. See the [website-test evidence](research/salesforce-website-test-2026-10-27.md)
for deployment, record links, scope expiry and verification limits.

`salesforce-website-test.ts` accepts deployment-only `ENQUIRY_SALESFORCE_TEST_ID`
(UUIDv4) and `ENQUIRY_SALESFORCE_TEST_UNTIL` (ISO expiry within one hour), only on
the approved hosted Preview with application mail off. The exact synthetic
Contact/Others profile and TEST query marker are required. Acceptance uses one
fixed durable key/reference across browsers; changed input conflicts. Dispatch
selects only that reference and exactly one TEST Sheet plus one validated CRM
task, after complete identity/mapping verification. Existing claims still hold
accepted/unknown/interrupted creates against replay. This adds no general CRM
flag, new schedule, Production access or automatic recovery-target change.

The browser's temporary synthetic form UI was retired on October 28 at Akshay's
request after this test. The current shared form client rejects synthetic-only
capabilities; the historical Preview and its expired scope are evidence, not a
current reusable test entry point. No new lead was submitted during this cleanup.

### Runtime and activation contract

`src/enquiries/configuration.ts` keeps acceptance and dispatch independent and off
by default. `runtime.ts` selects the server's verified Vercel environment, fixes
the Google file/tab/table allowlist and requires explicit environment-bound modes
for Production Salesforce and staff mail. Guest mail remains null. The historical
one-enquiry Preview rehearsal above is separate from normal routing.
Hosted access requires the exact existing Vercel project ID, an owner-controlled
environment/schema/notice/retention binding, limited SQL identities and verified
TLS. A flag alone cannot bypass these checks.

| Environment | Operation flag values | Storage and destination |
| --- | --- | --- |
| Local Development | `test-only` | Loopback database ending `_enquiry_rehearsal`; TEST Sheets only; synthetic input and one-day journal retention |
| Hosted Preview | `test-only` | Separate TEST enquiry database and limited TEST SQL roles; TEST Google identity; synthetic input and one-day retention |
| Hosted Production | `sheets-only` | Isolated production enquiry database and limited production SQL roles; production Google identity; explicit notice and 1..365 day journal retention |

Production GET capabilities and POST acceptance require a successful recovery
heartbeat within five minutes, no unknown/interrupted or non-retryable rejected
tasks, and no unresolved work older than five minutes. Synthetic Preview permits
supervised manual recovery without a recent heartbeat, while still rejecting
unresolved delivery failures. Recovery verifies all eight environment-bound Sheet
layouts before claiming work or refreshing health, including on an empty queue.
The owner must approve live wording/retention before using `sheets-enquiry-v1`;
that version constant is a technical contract, not evidence of legal approval.
Publish a reviewed privacy notice and resolve Sheet/backup deletion separately;
journal expiry does not delete a Sheet row.

The website reads `/api/enquiries/` capabilities. TEST forms require a name
starting `TEST ` and an email ending `@example.invalid`, plus the synthetic-data
acknowledgement. POST validates origin, bounded body, fields, notice version,
idempotency and server-resolved page/property context. Attribution is empty by
default. It saves the immutable plan, schedules delivery of that saved reference
immediately through Next.js `after`, then returns a receipt. The framework keeps
the invocation alive and awaits the delivery callback after sending the response;
normal delivery does not wait for cron. The same database claims protect this
attempt and scheduled recovery. An interrupted/failed scheduling attempt leaves
the committed enquiry for recovery and cannot undo its receipt. The receipt
confirms acceptance only, never a booking or completed provider delivery. Changed notice versions
require reloading before resubmission. Fields disable during/after success.

### Local synthetic website rehearsal

The guest acknowledgement envelope is now prepared by
`src/enquiries/guest-acknowledgement.ts`: English/Japanese plain text, saved
reference, one guest To, no CC and Reply-To from the approved operational To
route. It acknowledges receipt only and omits the private request/phone/tracking
data. Runtime guest routing remains null and the worker rejects guest tasks.
Copy preparation and local mock verification do not approve sending or settle
the legacy guest-CC replacement; real inbox/provider activation stays a reviewed
release gate. See the [copy and no-send test evidence](research/enquiry-form-qa-2026-10-25/README.md#guest-acknowledgement-copy).

Use the existing local Docker PostgreSQL settings with
`node --env-file=.env scripts/prepare-enquiry-rehearsal.ts /private/tmp/ahuja-enquiry-rehearsal.env`
on Node 24. This prepares the separate `ahuja_enquiry_rehearsal` database and its
explicit `src/enquiries/journal.sql` schema, then writes private temporary
configuration with a generated worker secret. Never copy this administrator-led
local identity to hosting. No Payload migration or shared CMS write is involved.

The database regressions are
`node --env-file=/private/tmp/ahuja-enquiry-rehearsal.env --test src/enquiries/journal.integration.test.ts src/enquiries/database-access.integration.test.ts`.
They are skipped in the ordinary suite without that explicit local configuration.
The role regression uses and removes a disposable local database/roles, covering
real positive/negative DML, grant creep and environment drift. Normal Next
Development must receive the private configuration in its process environment;
load it in a temporary launcher using `process.loadEnvFile` before starting the
normal CLI. Passing Node's `--env-file` directly to Next propagates an unsupported
option to its child process.

October 17 browser checks covered all six retained form placements, both designs,
Japanese input and optional Housing values. October 18 rechecked English Contact
and Japanese expanded Housing after the hosted contract change. Every new receipt
reached exactly one correct TEST row. The [provisioning manifest](research/lead-tracker-provisioning-2026-10-17.json)
records references and ranges. Those local checks sent no production Sheet row,
Salesforce record or mail; the later hosted production connection check added one
clearly marked synthetic Reservations row. The [October 18 evidence](research/website-sheets-connection-2026-10-18.md)
records tests and the existing-account audit.

### Google ownership and application identity

- Akshay explicitly authorized akshaypatel.y@gmail.com as Owner of all five files,
  superseding the initial company-storage proposal. The created files are in its
  private ChatGPT folder with Restricted access. Resume the recorded files; do
  not recreate them or assume a later ownership transfer. Akshay controls sharing
  and recovery. Service accounts will write the files rather than own them.
- The dedicated project **Ahuja Website Leads**, ID `ahuja-website-leads`, number
  `235288499709`, was created under Akshay's selected account on October 17.
  Sheets, IAM, IAM Service Account Credentials and Security Token Service APIs are
  enabled. Akshay explicitly approved the exact identities/trust/file grants;
  both service accounts are created without permanent keys or project-wide
  Editor/Owner roles. `ahuja-sheets-prod` has Writer access to the four production
  files and `ahuja-sheets-test` to TEST only, including their protected source
  columns. Overview remains owner-protected. Structural creation and sharing use the authorized owner
  separately. Give runtime identities access only to the files for their
  environment, with no broad Drive folder membership or domain-wide delegation.
  Google Writer access is not an append-only permission: the app's code must
  restrict routine work to the approved append/reconciliation operations. Do not
  describe that application restriction as a Google-enforced capability limit.
- Use [Vercel OIDC to Google Workload Identity Federation](https://vercel.com/docs/oidc/gcp)
  with service-account impersonation and short-lived access tokens carrying the
  Sheets scope. Pin the trust to the actual Vercel team, project and environment;
  reject Preview/Development identities from the production principal. Verify
  the real Sheets call and file ACL in TEST before relying on that configuration.
  Google Cloud IAM alone does not grant access to a Google spreadsheet.
- Verified Vercel project: `prj_dipBp6ca5io9uyoUsXosZ8mKfvkN`, team
  `team_IaA7ejPKM9WPiBGuWZQhmGe7`, issuer mode `team`, issuer
  `https://oidc.vercel.com/akshaypatelys-projects`. A real Development token was
  acquired and its non-secret claims checked. The configured pool/provider are
  `vercel-ahuja` / `vercel`, with the provider condition restricted to these immutable
  owner/project IDs and the three explicit environments. The service-account
  `roles/iam.workloadIdentityUser` grants use exact subjects: Preview/Development
  for TEST, Production only for production.
  `google-identity.ts` pins these coordinates, requests a provider-specific
  audience and a 15-minute Sheets-scoped token. Its OIDC audience starts with
  `https://iam.googleapis.com/`; Google's STS exchange audience uses the canonical
  `//iam.googleapis.com/` resource name. Live verification passed all eight TEST
  layouts, one synthetic RAW append/readback, native table coverage, denial of
  all four production files and denial of Development impersonating the production
  service account. Actual hosted Preview and staged Production token exchange
  and immediate append/readback also passed on October 18.
- Do not embed a personal Google OAuth refresh token, browser cookie or static
  service-account key in the app. If federation is blocked by company policy,
  resolve the company-authorized credential mechanism before activation; do not
  substitute an engineer's personal account. Revisit the trust if the Vercel
  project moves to another team.

### Environment and data isolation

Server-only configuration (Preview `test-only`; project-level Production flags off):

| Setting | Purpose |
| --- | --- |
| ENQUIRY_ACCEPT_ENABLED | Independent acceptance switch: blank/off, `test-only` or Production `sheets-only` as above |
| ENQUIRY_DISPATCH_ENABLED | Independent immediate/recovery delivery switch; leave enabled to drain safe accepted work after stopping acceptance |
| ENQUIRY_DATABASE_URL | Local loopback rehearsal only |
| ENQUIRY_ACCEPT_DATABASE_URL | Hosted acceptance SQL identity; no task updates or request deletes |
| ENQUIRY_WORKER_DATABASE_URL | Hosted worker SQL identity; no request/task insertion |
| ENQUIRY_DATABASE_CA | Trusted provider PEM root when needed; actual/newline-escaped PEM supported; verification never disabled |
| ENQUIRY_RETENTION_DAYS | Explicit Production journal retention, integer 1..365; TEST always one day |
| ENQUIRY_NOTICE_VERSION | Production must equal the approved `sheets-enquiry-v1` contract |
| CRON_SECRET | High-entropy bearer secret, at least 32 characters; worker and private status endpoints |

Routing IDs are checked-in contracts, not arbitrary environment/request overrides.
There is no public receipt lookup or guest-data listing endpoint.

Salesforce and Microsoft 365 authentication settings must be defined against the
administrator-approved app registrations and scopes at implementation; existing
WordPress connections are not transferable app authorization. Store credentials
as deployment secrets, scope them to the right environment and document rotation
without values. No credential, raw request or guest record belongs in Git, an
example environment file, browser bundle, screenshot, log or error response.
The [October 18 Salesforce metadata inspection](research/salesforce-readonly-inspection-2026-10-18.md)
shows standard Lead creation feeding an active custom-Lead redirect and email
actions. The redirect also runs on updates without entry conditions or matching-
record checks. Keep ambiguous POST outcomes blocked for read-only reconciliation;
do not substitute blind PATCH/upsert retries or also write the custom object.
Resolve the narrower downstream field bounds, apartment date mapping, effective
owner assignment and overlapping notification effects in the ROADMAP checklist
before any future CRM authorization/test or production activation. Existing
enabled External Client Apps are inventory, not authorization for this website.
Google's non-secret project/trust coordinates and file/tab/table allowlist are
checked-in contracts in `src/enquiries/google-identity.ts` and
`src/enquiries/tracker-destinations.ts`; there are no arbitrary credential URL or
file ID environment overrides. Select the explicit Sheets environment from the
server's verified Vercel environment; do not take it from a request body.

For a read-only connection check, run `node scripts/verify-google-trackers.ts` using
Node 24 and the existing authorized Vercel CLI login. This verifies all eight
TEST layouts, denial of all four production files and denial of Development using
the production identity. The October 17 run passed. Add `--append-test` only
for one clearly synthetic Contact row; the check prints its reference/accepted
range, verifies RAW text and ISO timestamps, and maintains the native table. One
accepted synthetic Contact row is retained in TEST; its receipt is in the manifest.
Do not rerun that write merely to reproduce the already-passing check. The script
never sends mail/CRM or enables guest forms. Do not repeat an uncertain append;
use `findGoogleTrackerReference` to reconcile its reference first. Serialize
dispatch and table maintenance per workbook in the durable worker; treat pending
maintenance separately from an accepted lead and never append that lead again.

Production resolves only the four production workbooks. Preview and the explicit
local rehearsal resolve TEST. Salesforce and mail are null in every runtime.
Offline unit checks use injected clients; the manual integration check uses the
real authorized TEST identity.
Reject cross-environment routing manifests and unknown file/tab/schema IDs.
Never trust the request body to select destinations. Connected-agent Drive access
does not supply or prove the deployed application's Google authorization.

The existing shared CMS Preview identity has CREATEROLE, CREATEDB and BYPASSRLS
and owns CMS tables. Schema-only separation there cannot isolate guest payloads.
The new enquiry resource is outside that administrator boundary. Its two logical
databases use verified Supavisor routing on the transaction pooler (port 6543);
provisioning uses the session connection (5432). All four cross-environment
connection attempts were denied with SQLSTATE 42501. Owner credentials were never
attached to the website; automatic Marketplace project connection/env pull was
explicitly disabled. The original CMS `DATABASE_URL` and provider secrets are
unchanged. The provider pooler root was verified with strict TLS on the actual new
resource; certificate validation is never disabled.

The limited TEST and Production URLs, trusted CA, separate worker secrets and
notice/retention configuration are stored in their corresponding Vercel scope.
TEST retention is one day. Production's prepared seven-day journal value and
`sheets-enquiry-v1` are for the protected synthetic rehearsal, not approval of
business privacy, backup or Sheet retention. Public acceptance remains off.
Free-plan backup/restore coverage and inactivity behavior still require an
operational decision before collecting real guest data. Supabase is the private
delivery journal; Sheets remains the staff tracker, with Salesforce deferred.

`scripts/prepare-hosted-enquiries.ts` is an explicit migration-owner operation on
the new resource, never a route or Payload migration. It first creates the fixed
private logical database from `template0`, refusing an existing database. It refuses public
application tables, existing reserved runtime roles, prior binding or guest
requests. It creates schema version 1, an owner-controlled environment binding and
two limited runtime roles (`ahuja_enquiry_accept_test` / `ahuja_enquiry_worker_test`,
or the corresponding `_prod` names). Roles have no ownership, memberships,
CREATE, TEMPORARY, superuser or RLS bypass powers, with a five-connection role
limit. Database CONNECT is revoked from PUBLIC and granted only to that
environment's two identities. Runtime checks verify effective grants,
including unexpected column grants, before acceptance/dispatch. Both roles can
read the journal; only the accept role inserts requests/tasks, and only the worker
updates tasks/heartbeats and deletes completed expired requests. Role separation
limits routine SQL paths; both URLs remain server secrets in the same application,
not process isolation.

For an explicitly approved new resource, provide its owner URL privately as
`ENQUIRY_SETUP_DATABASE_URL` with `sslmode=verify-full` and the provider root in
`ENQUIRY_DATABASE_CA` when required. Keep the setup identity out of Vercel.
Use a stable direct/session connection for provisioning; for a transaction pooler,
the helper retains Supabase's custom-role `.project-ref` username suffix and
switches limited runtime connections to port 6543 and the new private database. Run:

```bash
node scripts/prepare-hosted-enquiries.ts preview /private/tmp/ahuja-enquiries-test.env
node scripts/prepare-hosted-enquiries.ts preview /private/tmp/ahuja-enquiries-test.env --verify
```

The helper creates a new private 0600 recovery file before any role mutation,
never overwrites it and never prints credentials. If setup is uncertain, retain
that file and inspect/verify state before retrying; do not generate new roles or
passwords blindly. A Production run substitutes `production` and requires the
approved notice/retention values in the setup process environment. Upload only
the generated limited URLs, CA and worker secret into their exact Vercel scope;
leave operation flags off during initial verification. Never attach automatic
provider owner secrets to Preview/Production. Verify the provider certificate against the actual new pooler host; do not
assume a previously downloaded certificate applies without a successful strict
TLS check.

Do not add a public Payload collection for guest enquiries. Deny anonymous
table/API access, restrict authenticated operational detail and reconciliation
to the designated custodians, and log references/status/error classes only.
Rehearse journal migrations and rollback against an isolated restore. Approve
payload/receipt/Sheet/mail/CRM retention, restricted backup handling and expiry,
deletion propagation and legal-hold exceptions before live acceptance. Technical
retention settings must be present rather than defaulting to indefinite storage.

### Worker, monitoring and release

- Submit triggers a delivery attempt for its committed reference through Next.js
  [`after`](https://nextjs.org/docs/app/api-reference/functions/after). It targets
  that enquiry only, without draining unrelated backlog or waiting for Google's
  response before showing the saved receipt. The callback awaits the same guarded
  dispatcher as recovery, including its SQL claims, environment allowlist and
  unknown-write safeguards. It does not refresh the recovery-worker heartbeat;
  normal traffic must not hide a stopped scheduler. No public dispatch endpoint
  accepts a guest-selected reference. This framework-managed attempt is not a
  replacement for durable recovery after deployment interruption or provider failure.
- GET `/api/internal/enquiries/process/` requires `Authorization: Bearer <CRON_SECRET>`.
  It obtains a fresh environment-bound Google token even on an empty queue, then
  recovers due work in small locked batches. Each invocation processes at most 20 records and
  stops starting batches after 30 seconds. The function ceiling is 300 seconds;
  provider requests have individual timeouts. Claims commit before external I/O;
  accepted maintenance is separate and never appends the same lead again.
- GET `/api/internal/enquiries/status/` requires the same private bearer and returns
  counts/heartbeat age only, never guest details/references. HTTP 200 means ready;
  stale/missing Production heartbeat, unknown/stale in-flight, permanent rejection
  or overdue work returns 503. Synthetic Preview does not require a fresh heartbeat. Auth failures return 401. A failed Google auth prevents a
  successful heartbeat. Completed expired payloads are purged when the worker runs;
  unresolved/expired payloads remain held for operator reconciliation and alerting.
- Recovery uses the same Supabase resource's `pg_cron` and synchronous `http`
  extension, with encrypted Vault entries. No Vercel cron or paid upgrade is needed
  for this setup. `src/enquiries/recovery.sql` defines an owner-only,
  SECURITY INVOKER function in the default `postgres` database, not the CMS or
  either guest journal. It pins HTTPS to this project's immutable deployment
  hosts and the fixed worker path, bounds requests to 55 seconds, checks HTTP
  200 plus `ready:true`, and writes only a safe status/error to job history.
  It does not follow redirects or use a shared request-header queue. Avoid
  `pg_net` for credentials: its queued headers are readable by database roles
  ([provider warning](https://supabase.com/docs/guides/troubleshooting/database-roles-can-read-request-headers-queued-by-pg_net-ad6357)).
- Akshay explicitly approved a dedicated project protection credential on October
  18. The original credential remains unchanged. The new credential is stored only
  in private Vault as `ahuja_enquiry_vercel_protection`; each environment also has
  `ahuja_enquiry_preview_worker` / `ahuja_enquiry_production_worker` and its
  corresponding `_url` entry. Vault is available to provider administrator/service
  roles, never the website's four limited identities. Real negative tests denied
  those identities both Vault reads and recovery-function execution. No Supabase
  owner or service-role key was attached to Vercel. The outer protection credential
  passes Vercel protection for this project; the separate worker bearer remains
  mandatory, and the function accepts no caller-selected URL.
- Jobs `ahuja-enquiry-test-recovery` and `ahuja-enquiry-prod-recovery` run
  `SELECT enquiry_recovery.run('preview')` / `('production')` every minute as
  `postgres`. `ahuja-enquiry-history-retention` removes only these jobs' history
  older than seven days at 03:13 UTC. Cron commands contain no credentials.
  Check `cron.job_run_details` for success and the authenticated app status for
  safe counts. A scheduled HTTP call is recovery, not an independently delivered
  incident alert. The staging monitor below now sends company failure alerts to
  Reservations through Microsoft 365. Additional independent incident/backup
  services were deferred by Akshay on October 26; Sohan monitors the existing
  Reservations alerts.
- At each reviewed release, wait for the replacement protected deployment to be
  Ready, then update only its Vault URL using parameterized `vault.update_secret`.
  Manually call `SELECT enquiry_recovery.run('preview')` or `('production')`,
  confirm the next automatic run succeeds, and verify fresh private app health.
  Never change the URL merely because a build was queued. Rollback restores the
  last verified URL without resetting claims or re-appending accepted enquiries.
  Pause a job with `cron.alter_job(job_id, active := false)` when necessary;
  preserve its Vault configuration and journals. Revoke only the dedicated
  Vercel recovery credential if retiring this integration, preserving unrelated
  protection credentials.
- Vercel remains Hobby. No billing changes are authorized. Its commercial hosting
  suitability remains part of the final launch decision; Supabase scheduling
  resolves recovery frequency without requiring a Vercel scheduler upgrade.
  See [Vercel plan scope](https://vercel.com/docs/plans/hobby) and
  [Supabase Cron](https://supabase.com/docs/guides/cron/quickstart).
- Separate submission acceptance, worker dispatch and each provider's health.
  Observe queue age, per-destination receipts, unknown writes, rejected writes,
  authentication failures, schema/permission drift and scheduler heartbeat.
  Alert routes must be independent of the guest-mail path that might be failing.
  Resolve the actual monitored channel and coverage before activation; do not
  claim alerts are working merely because log statements exist.
- Keep the routing manifest immutable for every accepted enquiry. A destination
  or credential change requires a controlled release; never resend acknowledged
  destinations. Reconcile uncertain writes against external receipts/reference
  before an audited manual retry. Protect operational status/reconciliation
  endpoints separately from the public submission endpoint.
- Hosted TEST and staged Production verification are recorded in the October 18
  evidence and the October 27 controlled-test evidence. The legacy form-parity
  decision above supersedes the added notice checkbox. Before public activation,
  confirm the temporary-journal policy and reviewed application
  release. Staff access is confirmed; automatic tracker expiry was retired. Extra
  backup/outage services remain deferred follow-ups under the October 26 decision. Keep the
  global Production flags off until those decisions and public promotion are
  authorized. Do not promote the synthetic staging URL as a public release.
- `.vercelignore` excludes local environment files, media, Git metadata, keys and
  unrelated research from CLI uploads. Before a working-tree deployment, use
  `vercel deploy --dry --format=json` and inspect the file list; `.gitignore`
  alone did not exclude local `.env` files in the October 18 preflight.
- Before release, save non-secret workbook/tab IDs, schema versions, permission
  roles, environment/identity bindings, provider test receipts and the rollback
  boundary. Capture exact test destinations outside public documentation; keep
  synthetic guests clearly marked and use no real booking/payment action.
- To stop new traffic, switch acceptance off and retain phone/email alternatives.
  Continue dispatch for already accepted work when safe; pause only affected
  destinations if receipts are uncertain. Preserve the journal, queue and new
  workbooks across application rollback. Rollback must not drop accepted records,
  reset claims or re-enable WordPress as a fallback submission endpoint.
- WordPress remains read-only during this new-site work. Any later retirement of
  old rules requires separate authorization after custom-domain cutover and an
  inventory of remaining WordPress/campaign consumers. Historical lead export,
  migration, old-file permission changes and deletion likewise require their own
  recorded outcome.

### Staging monitoring and restore verification

Akshay requested staging only and cloud monitoring that works with his laptop
off. `src/enquiries/staging-monitor.sql` is installed in the dedicated enquiry
resource's owner-only `postgres` database. Job **ahuja-staging-enquiry-health**
(ID 4) runs `SELECT enquiry_recovery.check_staging()` every five minutes as owner.
Its first automatic run succeeded at 22:50 UTC on October 18. It reads only
`/api/enquiries/` capabilities on the two protected immutable deployments referenced
by the existing recovery Vault URLs; the public alias cannot pass its URL check.
It reuses the approved outer protection credential, with verified TLS, no redirect
following and no shared header queue. It does not run recovery or refresh the
heartbeat it is observing. Both targets initially passed.

Checks require enabled state, the expected notice/environment and strict recent
`recoveryReady`, including synthetic Preview. Owner-only `staging_checks` retains
the latest safe result and revision. `staging_events` records only new failure
and recovery transitions; healthy baselines and unchanged failures create no mail
event. No response body, guest record or credential is stored. All four app SQL
identities are denied direct schema access, event reads and monitor execution.
The TEST worker has only the narrow Microsoft mail functions described below. Job-history
retention includes this monitor and the prepared sender, still seven days.
`node scripts/check-staging-enquiries.mjs` remains a manual diagnostic using the
existing Vercel CLI login.

Akshay authorized temporary Resend alerts to **akshaypatel.y@gmail.com**, followed
by Microsoft 365 and Reservations after verified delivery. On October 20 that
replacement passed: a Supabase-triggered Microsoft test reached both inboxes,
and **ahuja-staging-enquiry-alerts** (ID 6) was changed to
`SELECT enquiry_recovery.dispatch_microsoft_staging_alerts()` every minute.
Ordinary failure/recovery events now go only to **reservations@ahujaresidency.com**.
The health check still runs in Supabase, with Vercel handling Microsoft token
renewal and sending; no laptop or local monitor is required. See the
[delegated connection runbook](#reservations-delegated-staging-connection).

The former Resend function in `src/enquiries/staging-alerts.sql` and private Vault
entry `ahuja_staging_resend` are inactive rollback resources; its October 18 test
was verified in Gmail. No scheduled job calls that sender now. Do not revoke its
key or remove accepted receipts as part of a routine deployment. After agreeing
an operational owner and rollback window, retire the unused credential explicitly.

The former thread schedule `ahuja-staging-failure-alerts` is **PAUSED** following
verified cloud delivery. It is not needed for the Supabase checks or email sender.
Do not resume it alongside cloud delivery and create duplicate alerts. To pause
the cloud checks/sender, use `cron.alter_job` on the explicitly named job IDs,
preserving event receipts and Vault configuration; stop both before retiring the
temporary credential. After any sender change, verify delivery before resuming
dispatch and never reset accepted event receipts. The manual CLI diagnostic does
not send email or replace the scheduled cloud jobs.

A monitor inside the same Supabase project cannot report that project's full
outage, suspension or scheduler failure. On October 26 Akshay deferred additional
backup/outage services and confirmed Sohan monitors Reservations and failure
alerts. Retain existing cloud recovery/alerts; keep independent coverage and a
backup contact as follow-ups without changing billing. Real guest/staff enquiry mail is inactive; synthetic
Preview lead mail is pinned to Gmail. See the
[Microsoft 365 and recipient handover](ROADMAP.md#email-sender-and-lead-notification-handover).

Akshay subsequently approved the staff lead-notification recipients observed in
WordPress, excluding `sem@digitactix.com` and retaining `seo@digitactix.com` plus
the other internal To/CC recipients. `src/enquiries/notification-routing.ts` owns
the approved eight-form policy and the delivery-plan builder applies it whenever
staff mail is explicitly requested. Current hosted acceptance/worker configuration
allows only synthetic staff-mail review in Preview; no enquiry has been sent to
the real staff To/CC lists. Cloud incident alerts have completed the approved
Gmail-to-Reservations replacement. Preserve all accepted event receipts.

A consistent, verified-TLS `pg_dump`/`pg_restore` rehearsal passed for both enquiry
logical databases on October 18. PostgreSQL 17 clients matched the provider;
exported snapshots covered only the `enquiry` schema. Disposable local restores
matched row fingerprints/counts for requests, tasks, configuration and heartbeat,
and verified the limited accept/worker grants plus private database ACL. At that
checkpoint TEST had two requests/tasks and staged Production one, all synthetic.
Only newly created local restore databases/roles were removed; hosted journals,
shared CMS and local CMS data were untouched. Temporary dumps and owner setup
credentials were removed after verification. A dump does not contain role
passwords, Google identity grants or Vault recovery secrets; reconstruct those
from the provider secret stores and this runbook. Free-resource automatic/offsite
backup coverage, recovery point/retention and inactivity handling remain deferred
follow-ups under Akshay's October 26 instruction; a successful rehearsal is not a
scheduled backup.

Akshay approved **12 months for the main enquiry record** on October 26, 2026.
This resolves the business-record retention decision. On October 27 Akshay
removed the added expiry automation from scope; the duration remains an internal
policy, without automatic Sheet-cell deletion. See the
[scope correction](#production-enquiry-mail-and-record-expiry).
Temporary delivery-journal payloads, processing evidence, mail and
backups need their own schedules, and this approval does not establish Salesforce
retention or booking/accounting policy. Existing synthetic TEST one-day and staged
Production seven-day journal settings are unchanged; the short delivery journal
is not the business master record.

Akshay requested that the retention period not be added to frontend copy. Keep
the duration in internal operations documentation; the current enquiry-purpose
acknowledgement and receipt wording remain unchanged. Review the live privacy
notice separately before collecting guest details. This business approval does
not establish legal applicability or replace that release review.

Staff invitations to the known company addresses are saved after Akshay explicitly
approved Google's non-Google invitation method.
Akshay confirmed staff tracker access on October 26, 2026, and Sohan's ownership of
Reservations/failure alerts. The separate source-custodian follow-up is tracked in the
[sharing plan](ROADMAP.md#ownership-and-sharing-plan).

### Microsoft 365 sender authorization handover

The October 19 inspection confirmed the signed-in Outlook mailbox as
`reservations@ahujaresidency.com`. Its account-manager tenant reference is
`debc1cc4-2229-41dd-aa80-5d34e864c58d`; the administrator must confirm this tenant
before registering the application. Microsoft 365 admin center explicitly denies
this mailbox account administrator access. Entra requires a separate
Authenticator challenge, and Akshay does not have that Authenticator. No app
registration, consent, credential or Microsoft email delivery was created or
verified. Existing browser login does not supply unattended runtime authorization.

On October 20, a helper completed the Authenticator step. Entra home now opens
for Reservations in the confirmed Ahuja tenant and displays **No roles assigned**.
Akshay then explicitly approved the single-tenant staging registration, Microsoft's
Platform Policies, exact Vercel Preview trust and Reservations-only Exchange role.
The app **Ahuja Website Mail - Staging** was created with client ID
`ed773343-ca50-4379-ab4c-ab20e8baef2d`, application object ID
`b817e520-e91b-4d13-96bd-f33aa6966347` and enterprise service-principal object ID
`6046c9db-724e-4445-b24a-eafcddfa40e9`. Reuse these IDs; do not create a duplicate.

Federated credential `vercel-ahuja-website-preview` is saved with issuer
`https://oidc.vercel.com/akshaypatelys-projects`, audience
`api://AzureADTokenExchange` and exact subject
`owner:akshaypatelys-projects:project:ahuja-residences-website:environment:preview`.
It has no Production/Development trust, certificate or client secret. Remove the
trust before deleting/renaming this project or reusing its slug. The default
delegated `User.Read` request was removed; API permissions now shows **No
permissions added**. Do not add broad Graph application `Mail.Send` alongside
the planned Exchange scope.

`src/enquiries/microsoft-identity.ts` prepares the keyless Vercel-to-Entra exchange
with fixed tenant/client coordinates, project/team/environment/expiry guards and
sanitized failures. This app-only client is not activated; its token exchange
remains unverified. The working delegated Microsoft route is documented below.
The Exchange tab was refreshed after a reported admin sign-in and still
identified Reservations with only **My account**, Groups, Settings and Block or
allow. No Exchange role/scope was created. The remaining access requirement is a
session authenticated as an Ahuja Exchange administrator; Reservations itself
does not need an administrator role. Follow steps 2–5 below using the app above.

A further October 20 read-only check found zero active and zero eligible
assignments in Reservations' **PIM → My roles**. The portal also displayed its
P2/Governance licensing requirement. **Admin consent settings** displayed requests
set to **No**, with editing disabled; **User consent settings** returned 401 / No
access. These observations rule out an available role activation or built-in
approval-request route for this account. They do not establish whether the tenant
would allow delegated mailbox-level `Mail.Send`: that requires an actual consent
flow. No access was changed in that inspection; the subsequent approved delegated
flow succeeded, as recorded below. Keep the distinction when explaining the
administrator dependency.
The existing app's Graph permission picker also exposes delegated `Mail.Send`
(Send mail as a user) with default **Admin consent required: No**, alongside its
warning that tenant policy can override the default. It was inspected without
selecting or adding the permission; catalogue availability is not a consent test.

If selecting app-only authorization for a later release, ask Ahuja's Microsoft
365/Exchange administrator to perform or supervise this setup; the administrator
can keep control of their sign-in and MFA:

1. Confirm the dedicated staging app and identifiers above, independently of the
   working WordPress app. Its **Enterprise application** service-principal object
   ID differs from the app-registration object ID.
2. Grant **Application Mail.Send** through Exchange Application RBAC with a
   resource scope matching only `reservations@ahujaresidency.com`. Preview the
   scope and verify that it contains exactly the intended mailbox. No mail
   reading, mailbox modification or directory-wide access
   is required by the website's existing mail transport.
3. Inspect the app's effective grants. Do not add tenant-wide Entra Graph
   `Mail.Send` alongside a narrow RBAC role: those authorities are additive.
   Test the intended mailbox as in-scope and an administrator-selected unrelated
   mailbox as out-of-scope with `Test-ServicePrincipalAuthorization`, then confirm
   actual token/API behavior after permission propagation. The RBAC test alone
   does not include separate Entra grants.
4. Verify the saved Vercel Preview federation and use the prepared exchange
   client. Keep permanent credentials absent. Any additional environment trust
   requires separate approval. No mailbox password, Authenticator code or
   WordPress token belongs in application code, chat, browser storage or public
   configuration.
5. With that authorization available, connect token acquisition to the existing
   Graph transport and make a clearly marked synthetic staging send to Akshay's
   approved test address, then verify Reservations delivery before switching the
   failure-alert recipient. Test staff routing against an isolated staging
   recipient; keep the approved real To/CC policy for later activation. Guest
   acknowledgement wording remains a separate unresolved mail contract.

Microsoft cloud delivery and the recipient switch are now verified through the
delegated route below; the old Resend sender is retained inactive for rollback.
Graph `sendMail` returning 202 means accepted, not delivered;
it does not offer Resend's idempotency-key contract. Any replacement cloud sender
must preserve accepted receipts and durably block uncertain sends before network
dispatch, rather than reuse the Resend retry loop and risk duplicates. Public
acceptance, Salesforce writes and real staff/guest mail remain disabled during this
handover. The app-only RBAC setup above requires administrator participation.
It is not the only possible email transport: delegated Graph `Mail.Send` can
allow user consent, subject to tenant policy and authentication requirements,
and that route now works for Reservations in staging. Admin-center denial alone does not
prove delegated sending is unavailable. Resend can also send website mail after
verification of an Ahuja-controlled sending domain through DNS, while receiving
mail remains on Microsoft 365. Akshay selected this alternative on October 19;
the DNS and staging activation steps below remain incomplete. See
[Microsoft consent rules](https://learn.microsoft.com/en-us/entra/identity-platform/consent-types-developer)
and [Resend domain verification](https://resend.com/docs/dashboard/domains/introduction).

Sources: [app registration](https://learn.microsoft.com/en-us/entra/identity-platform/quickstart-register-app),
[Exchange application RBAC](https://learn.microsoft.com/en-us/exchange/permissions-exo/application-rbac),
[application authentication](https://learn.microsoft.com/en-us/entra/identity-platform/v2-oauth2-client-creds-grant-flow),
and [Graph sendMail](https://learn.microsoft.com/en-us/graph/api/user-sendmail?view=graph-rest-1.0).

### Reservations delegated staging connection

On October 20 Akshay explicitly approved device-code sign-in for the existing
staging app, the actual consent screen's send-as-user, maintain-access and basic
profile permissions, encrypted Supabase Vault storage and synthetic tests to his
Gmail and Reservations. Public-client flows were enabled and verified after
reload. Microsoft accepted Reservations' consent without administrator approval;
a fresh device flow issued access and refresh tokens. A direct refresh succeeded.
The granted scopes are `profile openid email https://graph.microsoft.com/Mail.Send`.
No mail-reading, shared-mailbox sending, tenant-wide application role or client
secret was added. The previous Exchange-admin handover remains an alternative for
app-only authorization, not a prerequisite for this delegated connection.

The synthetic reference `ahuja-ms-e7059ddc-c05c-47e9-83db-e7e7716be365` received
Graph acceptance and was observed in Gmail and the Reservations Inbox. Its
renewable authorization is encrypted in `ahuja_staging_microsoft`, Vault ID
`8b1fbd5f-40c4-4f5c-a710-4db39ad4d99a`, in the dedicated enquiry project's
`postgres` database. Never copy it into source, SQL editor history or Vercel envs.
Delegated authorization is revocable and can require a fresh Reservations sign-in;
it is not the Preview-bound app-only federation described above.

`src/enquiries/microsoft-mail.sql` exposes only connection read and compare-and-
swap renewal functions in `enquiry_mail` to `ahuja_enquiry_worker_test`. All other
app identities are denied, and none can read Vault directly. The existing TEST
worker connects over verified TLS to the dedicated resource's `postgres` database.
Vercel renews access over verified Microsoft HTTPS and writes rotated credentials
back to Vault; tokens exist only in encrypted transit and temporary server memory,
never source, Vercel environment variables, SQL query text or logs. A database-HTTP
renewal prototype failed TLS and was removed without weakening verification.
Concurrent renewals use a refresh-token digest to avoid overwriting a newer grant.

`ENQUIRY_STAFF_MAIL_MODE=microsoft-staging` is saved only in Vercel Preview and
accepted only for the approved project. Synthetic staff-mail delivery is pinned
to Akshay's Gmail; real intended staff recipients appear only in the test body.
Hosted reference `enq-9b7d30fc-c42e-4f64-a700-761075a26e7b` produced one TEST
Contact row and one Gmail inbox message. Repeating its idempotency key returned
the same reference without another row. Setting the cached expiry to zero before
the test proved cloud renewal, recorded in Vault at `2026-10-20T08:25:31.005335Z`.

`src/enquiries/microsoft-alerts.sql` installs TEST-worker-only claim/receipt
functions plus the owner-only Supabase dispatch wrapper. Each claim commits as
held before Graph is contacted. Accepted and uncertain outcomes never replay
automatically; only explicit throttling requeues with backoff. Operator review
is required for held sends. The sender fixes Reservations as sender and ordinary
alert recipient, caps accepted mail at 60 per UTC day and includes no guest data.
Synthetic event `f9b4895e-2518-4596-b523-16ad05f62cd2` was accepted once and
observed in Gmail and the Reservations Inbox. The alert endpoint requires both
deployment protection and the existing worker bearer; a bearer-free test got 401.

The protected Preview `dpl_Dy7KsAqYkrMj1mHjUbQTWvvS7eb8` passed 253 tests,
four explicit database skips, locale/route checks, TypeScript and all 329 static
pages. Only Preview's recovery Vault URL moved to that Ready deployment. Both
staging targets are healthy; public Production, WordPress, Salesforce and the
Production mail configuration are unchanged. No permanent Microsoft client
secret, DNS or billing change was needed. The provisioning manifest owns exact
URLs and receipts. Local consent/token setup files are removed after verification.

For rollback, pause job 6 first, preserve accepted/held claims and restore the
previous verified protected Preview URL. If Microsoft sending is unavailable,
the retained Resend owner function can resume Gmail alerts after reviewing
pending/held events; never reset an uncertain claim to force a resend. Remove
the Preview mail mode only when no pending Microsoft lead tasks depend on it.
Revoked consent or tenant sign-in policy can require Reservations to reconnect;
the separate app-only federation still needs Exchange administrator authorization
if selected for Production. Real staff/guest activation remains a reviewed release.

### Resend sending-domain staging setup

Akshay selected Resend website sending while Microsoft administrator/MFA access
is unavailable. The existing Outlook mailbox continues receiving mail. A pending
Resend domain, `notify.ahujaresidency.com` (Tokyo), has been created in Akshay's
existing account. It is **not verified**. GoDaddy manages the authoritative
`ahujaresidency.com` zone. On October 20 Akshay deferred this setup and asked to
continue on Vercel for now. The later verified Microsoft connection above now
handles synthetic Preview mail and cloud alerts to Reservations. Keep this Resend
domain setup deferred as an optional alternative; its Preview mail mode stays off.
No GoDaddy access is required for the working Microsoft arrangement. Domain
verification is required only if activating this Resend sender later.
Vercel hosting does not supply a replacement mail sender identity; its
[sending guidance](https://vercel.com/kb/guide/sending-emails-from-an-application-on-vercel)
uses an email provider. The three exact additive
records and domain ID are recorded in
[`research/lead-tracker-provisioning-2026-10-17.json`](research/lead-tracker-provisioning-2026-10-17.json).
Do not change root MX/SPF, nameservers, website records or enable Resend receiving.

The optional `ENQUIRY_STAFF_MAIL_MODE=resend-staging` path is prepared in source,
but no hosted flag or credential has been installed. Configuration rejects this
mode outside this project's hosted Preview. It only accepts synthetic inputs;
the worker independently checks the fixed sender
`notifications@notify.ahujaresidency.com`, sole recipient
`akshaypatel.y@gmail.com`, empty CC and synthetic Reply-To. The approved real
staff routing appears only in the test body. Salesforce and guest mail stay off.

Before activation, obtain action-time approval for the three DNS additions and a
dedicated **sending-only key restricted to this domain**, verify authoritative and
public DNS plus Resend's verified status, confirm click/open tracking are off,
and use enforced TLS. The UI currently offers creation of a tracking subdomain;
none has been configured. Keep key values private and install only in server-side
Preview secrets. Deploy a protected Preview, coordinate its recovery/health URL
with the existing Supabase TEST jobs, then prove browser submission → committed
journal → TEST Sheet row → Resend receipt → actual Gmail arrival. Confirm a
repeated submission/worker run adds neither a second row nor email. A provider
receipt proves acceptance, not inbox delivery. Keep public Production unchanged.

Resend requests use a stable enquiry/task idempotency key, but its 24-hour window
does not replace durable journal claims. Accepted, unknown and interrupted sends
cannot replay automatically. Preserve existing cloud-alert receipts and sender
while verification is pending; the later alert-recipient change to Reservations
and retirement of the temporary alert key are separate tracked steps.

## Release

1. Review the intended commit and `git status --short --branch`. Exclude secrets,
   local tooling, and unrelated work.
2. Install dependencies when needed. For an application release, run `pnpm lint`,
   `pnpm typecheck`, `pnpm build` and `git diff --check`; the build already runs Node
   tests and locale/route audits. Use the task-specific verification guidance in
   [AGENTS.md](AGENTS.md) for documentation-only changes.
3. Push a non-production branch and verify its protected Preview. Draft review may
   use shared data with decision 0004's active credential and release guards intact.
4. Rehearse every migration against a fresh isolated restore. Use
   expand/migrate/contract sequencing so the old and new application remain
   compatible during deployment.
5. Back up and apply each reviewed migration once to the shared database; never replay
   the same migration as a content-promotion mechanism. Before
   changing connections, verify both environment Blob tokens resolve to the selected
   store and every persisted Media URL belongs to that retained store and delivers.
6. Push the approved commit to `main`, wait for the Git-triggered Production
   deployment, and complete the checks below.
7. Review drafts in protected Preview. Publish, unpublish or restore public content
   only through authenticated Production Payload Admin/API. Restore Site Settings
   versions there as well because Payload global restores rewrite the live row even
   when restored as draft. Then verify detail, aggregate and sitemap output
   immediately.

Run migrations from a trusted shell with the target Supabase non-pooling URL provided
as `DATABASE_URL` and a strong ephemeral `PAYLOAD_SECRET`:

```bash
pnpm payload migrate
pnpm payload migrate:status
```

Never use the shared database as the first migration test. Development
schema push remains disabled.

## Verification

Confirm that:

- `/` and `/admin` return `200`.
- Unauthenticated `/api/users?limit=1` returns `403`.
- Unauthenticated Site Settings and valid preview requests return `403`; an
  authenticated editor can enter and exit preview only for an allowlisted local
  route.
- An editor can create and update drafts but cannot release or manage users. A
  Preview administrator is also blocked from publish, unpublish, public restore,
  deletion, cross-user management and existing Media metadata edits. A Production
  administrator can perform those actions, and a loopback Docker administrator can
  manage disposable fixtures.
- An authenticated Media upload through Payload lands in the environment's Blob
  store with a unique object name, and its resulting public Blob URL loads. Direct
  client-token uploads and remote-URL paste are unavailable.
- A file above 4 MB and a create/update that forges stored file URL, name, prefix,
  focal or derived-image data are rejected before Payload fetches or processes them.
- Hosted Media file replacement and deletion are rejected. Preview may create new
  non-sensitive Media, while existing shared Media metadata edits require the
  Production release boundary. Keep destructive operations disabled until an
  independent Blob object backup and restore has been rehearsed.
- `/api/graphql` and `/api/graphql-playground` return `404`.
- Desktop and 390 px mobile views have no overflow, hydration error, framework
  overlay, or console error.
- Vercel reports the intended commit, Production target, Ready status, aliases,
  and `bom1` functions, with no unexpected runtime errors.

Use `vercel ls` to find a deployment and
`vercel inspect <deployment-url> --wait` to inspect it. Preview URLs are generated
and protected, so do not record a particular Preview URL here.

## CMS bootstrap

CMS credentials are neither seeded nor copied. The shared database owns one user set;
an approved owner assigns administrators and draft-only editors. User creation,
deletion and role changes run only through Production.

## Rollback and recovery

- On 2026-09-30 (2026-10-01 UTC), migration
  `20260924_205237_design_editorial_content` was applied once to the shared CMS
  after a fresh private public-schema backup, isolated PostgreSQL 17 restore,
  and successful up/down/up rehearsal. All 18 migrations are applied. Properties
  (41), Media (1,079), Posts (62), Pages (3), and Venues (16) retained their counts
  both in the rehearsal and after the shared migration. Backup SHA-256:
  `ece8fee168b701c7af857e635904b3dd973bff485be8b13a5e9a8fb759cda6e7`.
  Connections and credentials were not changed. The provider-managed Production
  non-pooling reference still points to the retired tenant; the working shared
  non-pooling connection remains in the Preview scope, as established during the
  September 2 activation. Reviewed design editorial content still requires an
  authenticated Production CMS publication; schema application does not publish it.

- The rendered design-fidelity follow-up was released and promoted as
  `dpl_GhTMLUaHUParixsdaS7Z35hMckrU` on 2026-09-15 (2026-09-16 UTC).
  This source-only CLI snapshot includes the Story/Team split below plus the
  supported visual and responsive fixes recorded in the
  [audit](research/design-page-structure-audit-2026-09-15.md#rendered-fidelity-follow-up).
  All 22 EN/JA redesigned page checks and the runnable Story/Team route checks
  passed against the public alias. Browser verification of the old About Team
  fragment reached the new Team page with six biography previews, no mobile
  overflow and no browser errors. Deployment-scoped error logs were empty during
  verification. No migration or shared-CMS content write was performed.
  The September 24 baseline commit captures this source snapshot on top of
  `88065a7`. Push that baseline before a later Git-triggered release so the
  deployed Story/Team and fidelity fixes remain included.
  The preceding compatible release is `dpl_Epuc5jV3tqekPpJ3GXUSZxpgmZYE`.

- The Story/Team split and navigation correction was released from a source-only
  snapshot of the reviewed working tree as `dpl_Epuc5jV3tqekPpJ3GXUSZxpgmZYE`
  on 2026-09-15 (2026-09-16 UTC). Its source changes on top of `88065a7` are
  included in the September 24 baseline commit described above. Hosted checks
  passed before promotion: separate EN Story/Team and JA
  Team return 200, current Team redirects to About, Admin returns 200 and anonymous
  Users returns 403. No new migration or CMS content write was needed for this slice.

- On 2026-09-15 (2026-09-16 UTC), Git deployment `88065a7` reached Ready but
  property queries failed because shared PostgreSQL lacked
  `properties.redesign_homepage_image_id`. Production was temporarily rolled back
  to `4286da0`. A fresh private public-schema backup was restored into an isolated
  local database; the migration passed there before it was applied to the shared
  CMS. All 17 migrations now report applied. Properties (41), Media (1,079), Posts
  (62), and Venues (16) retained their counts. Backup SHA-256:
  `38f25650aedbdd6f67610299411cb6f814f9bf55f8bf611ea1922d24651ea357`.
  Deployment `dpl_CzbE9qRA7w8E6LWaVsDZgameJzJM` (`88065a7`) was then promoted
  again after its new homepage returned 200 with the expected content. Live checks
  passed for current/new English homepages, the Japanese new homepage, Stays,
  Dining, Events, Blog and Admin. Anonymous Users remained 403 and GraphQL 404.
  Desktop and 390px homepage checks showed no overflow or browser errors; the
  AIR Property route also rendered successfully at 390px. Publishing
  the six approved image selections remains a separate authenticated CMS step
  tracked in ROADMAP.md. A Ready build alone does not establish runtime schema
  compatibility.

- For an isolated migration rehearsal without a scheduled provider backup, retain a
  reviewed same-project in-database rollback copy of its existing public tables and schema
  metadata until the migration and validation checks pass, then remove it explicitly.
  Such a copy protects only against the reviewed staging changes: it is not
  independent, its restore must be rehearsed before relying on it, and it does not
  survive project loss or satisfy the Production backup and restore requirement.
  A schema copied with table defaults can still depend on live public sequences;
  remove that reviewed copy before a clean logical restore and rehearse the exact
  command against the real schema topology.
- If Payload reports that the configured database tenant cannot be found, inspect the
  exact Supabase resource and environment state before changing secrets. With approval,
  resume that project and wait for both its HTTP and
  database endpoints to recover; then check migration status. Do not create a
  replacement database or rotate working connection values merely to clear a pause.
- Use `vercel rollback <deployment-url-or-id>` only when the previous application
  is compatible with the current database schema.
- Vercel rollback does not reverse migrations or restore Supabase data.
- Vercel Blob has no native backup for deleted objects. A database restore can still
  reference a missing file, so hosted Media replacement and deletion remain disabled
  until an independent object copy and restore procedure is proven.
- Use a reviewed corrective migration or a verified database restore plan for
  Production data or schema recovery.

Automated migration gating, backup and restore rehearsal, external error
monitoring, and custom-domain cutover remain launch requirements.

### October feedback release

On 2026-10-14, `20261014_050934_upcoming_hotels` was applied once to the shared
CMS before merging the Overall application changes. A fresh private public-schema
backup was restored into an isolated PostgreSQL 17 database; up/down/up and the
exact Payload migration passed there first. All 19 migrations report applied.
Properties (41), Media (1,079), Posts (62), Venues (16), FAQs (69), Pages (3),
Site Settings (1), and Settings versions (5) retained their counts during both the
rehearsal and shared application. Backup SHA-256:
`78d5a27c068d4bf2883721f5bb0b83d2cca6e757b337188f38975c9bc6790d48`.
The active shared non-pooling connection came from Preview, as documented above;
the retired provider-managed Production reference and all credentials were unchanged.

The four additive tables store localized Coming Soon announcements and versions.
The October 17 content publication completed after Akshay explicitly requested a
one-time direct backend release instead of an interactive CMS login. A fresh private
public-schema backup was restored into isolated Docker, where the guarded native
Payload runners produced the reviewed documents and version history. An allowlisted
content delta was rehearsed forward/rollback/forward on a second fresh restore;
every public table matched its expected snapshot, and a concurrent-edit test rejected
the release before mutation. The shared transaction checked all affected tables for
drift, applied only that delta, and verified the result before committing. No admin
credentials were minted or changed and no application release guard was disabled.
This owner-requested maintenance exception does not replace the normal authenticated
Production Admin/API publication procedure above; the checked-in runners remain
restricted to Docker.

The release updated 16 existing Properties (including hotel ordering), added eight
FAQs and six amenities, corrected existing FAQ/amenity copy, added five Venues,
updated nine existing Venues including the nonexistent café unpublication, and
published the three localized Coming Soon announcements and central reservations
email. All previous versions were retained. Counts after publication: Properties 41,
Media 1,079, Posts 62, Pages 3, FAQs 77, amenities 133, Venues 21 and Site Settings 1.
All 19 migrations remain applied. Users, Media, Posts, Pages, Testimonials and the
migration ledger were unchanged. Fresh backup SHA-256:
`0bebb8bc08323152062978507754b8d6ffd94bd26e3e0fa8e447e6589c7bbd4d`.

Vercel's linked-project Data cache was purged after publication; the CDN tag endpoint
was inapplicable because this project has no CDN Cache Namespace. Public detail,
aggregate, EN/JA and sitemap verification is recorded in the
[publication audit](research/feedback-2026-10-13/verification.md#publication-audit--october-17).
The final F&B heading correction merged in PR #26 as `cba11e7` and deployed as
`dpl_33NmTWjNNvmdtFoqur9SACGcxgGh` (Ready, Production alias, `bom1`). Fresh EN/JA
current/new Asagao checks passed and deployment-scoped error/fatal counts were empty.
The private backup remains outside Git, the temporary connection export was removed,
and the original local fixture was restored after removing the disposable rehearsals.
A schema rollback that drops the announcement tables also drops their content;
preserve it before rollback. See the [feedback review](research/feedback-2026-10-13/overall.md)
for remaining content/design inputs.
