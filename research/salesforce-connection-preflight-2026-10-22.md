# Salesforce connection preflight — October 22, 2026

Akshay signed into Salesforce in the in-app browser and requested a new website
connection. Inspection opened Setup successfully, whose welcome identifies Sohan.
No Salesforce record, flow, app, grant or credential was created or changed.
Public website acceptance, Salesforce dispatch and the WordPress integration
remain unchanged.

This file records successive dated checkpoints. The latest implementation is the
[October 24 mapping and duplicate safeguards](#october-24-mapping-and-duplicate-safeguards);
earlier pending/denied checks below describe their state at that time.

## Connection inventory and proposed next step

The existing Vercel CLI login read the `akshaypatelys-projects` team connection
inventory: `connectors: []`. The linked website remains
`ahuja-residences-website`. Current official Vercel documentation offers a managed
Salesforce OAuth client and separate project/environment links; authorizing a
connector is distinct from allowing a deployment to obtain provider tokens.

Proposed connector name: **ahuja-website-staging**, in the existing Vercel team.
The attempted creation was rejected before execution by automatic approval review:
the prior explicit Salesforce read-only restriction did not approve this exact
persistent connector change. No connector was created. Akshay was asked for
specific approval to create only the unattached configuration, stopping before
OAuth consent or any project link. Approval is pending at this checkpoint.

The actual Salesforce permission screen, authorizing identity, target org,
retention/renewal behavior and Vercel Preview-only link must be reviewed before
granting access. Do not infer a Lead-only security boundary from an OAuth `api`
scope. No Production link or automatic CRM task should be activated as part of
configuration creation. A browser login alone does not authorize the website.

## Sandbox inventory observed

Setup → Environments → Sandboxes lists:

| Name | Type | Status | Org ID | Completed date displayed |
| --- | --- | --- | --- | --- |
| Ahuja | Developer | Completed | `00DC1000003mOkf` | 29/01/2026 |
| Ahujaparti | Partial Copy | Completed | `00D7200000417I5` | 05/11/2025 |
| Dev | Developer | Completed | `00DC4000004sSZh` | 22/07/2026 |

Developer capacity shows 2 of 25 licenses in use, 23 available. No additional
Developer Pro, Partial Copy or Full license is available in the displayed table.
These observations establish inventory only. Sandbox ownership, current work,
metadata parity with the October production flows, email isolation and suitability
for website tests are not yet verified. No sandbox was logged into, refreshed,
cloned, created or deleted. A Partial Copy sandbox may contain guest data; do not
query it merely because it is labeled a test environment.

The next test environment must be explicitly identified and its automation/email
effects inspected before synthetic writes. Preserve the standard-Lead ingress
and uncertain-write safeguards in the
[October 18 inspection](salesforce-readonly-inspection-2026-10-18.md).

Sources checked:
- [Vercel Salesforce connector](https://vercel.com/connect/salesforce)
- [Connect authentication and project links](https://vercel.com/docs/connect)
- [Connect pricing](https://vercel.com/docs/connect/pricing): Hobby currently includes
  500 token requests and 1,000 triggers per month. No paid upgrade or trigger is
  part of this preflight.
- [Connect product terms](https://vercel.com/docs/connect/legal)

Current integration work and release gates remain owned by ROADMAP.md and
DEPLOYMENT.md. This file records dated evidence, not permission to activate writes.

## October 23 approved configuration preparation

Akshay answered the specific connector-creation request with “can u do it”. This
authorizes preparation/creation of `ahuja-website-staging` in the existing Vercel
team, initially without project links, Salesforce consent or record submission.
It does not authorize package installation or acceptance of newly displayed terms.

The team inventory was read again and remained empty. The installed CLI's
managed-create path automatically adds the linked project ID and requests
`autoinstall=true`. Its browser setup was not completed; the waiting CLI process
was canceled. Inspection of the installed CLI source confirmed the automatic
installation query and optional project ID. No project was linked.

A narrower authenticated API request used `autoinstall=false` without a project
ID. Salesforce managed creation returned HTTP 422 requiring
`managerInstallationId`, establishing that this provider cannot finish the empty
managed connector before its provider-side prerequisite. The inventory was then
read again and still returned `connectors: []`.

The normal Vercel dashboard creation form was prepared in the existing signed-in
Chrome session for team `akshaypatelys-projects`, UID
`salesforce/ahuja-website-staging`. Its URL has `autoinstall=false`, triggers off,
no project ID and no stale CLI request code. The form explicitly requires
**Install Vercel Connect Package** before configuration can finish. It also says
proceeding accepts Vercel Connect terms and authorizes its managed OAuth client.

The form's Salesforce Domain was set to **test.salesforce.com**, not the default
production login host. This is client-side preparation only: no sandbox has been
selected, authenticated, installed into or changed. The page includes 500 token
requests over 30 days and says usage pauses at the limit; no upgrade was selected.

The exact page was captured for approval in
`/private/tmp/ahuja-salesforce-setup-review-2026-10-23.png` and the live form was
kept for continuation. Akshay was asked to approve the displayed terms and opening
the sandbox package installation review, with a separate stop before final
installation or any Salesforce permission grant. That approval is pending at
this checkpoint. Browser confirmation rules require approval for acceptance of
legally binding terms; the earlier connector-creation approval does not cover it.

No connector, package, Salesforce OAuth grant, project link, API token or lead was
created. No existing Salesforce/WordPress flow was altered. Website CRM dispatch
and Production settings remain off/unchanged. Temporary CLI setup logs containing
expired setup state were removed; the handoff page contains no CLI request code.

## October 24 approved live-org package installation

Akshay changed the Salesforce login host to `login.salesforce.com`, choosing the
live `app-connect-2215` org rather than a sandbox. Website staging and Salesforce
environment selection are separate: the proposed connector's staging name does
not isolate its provider-side data or automation.

The installer identified **Vercel Connect**, publisher **Vercel**, version **0.1**,
package version `04tPZ000001AHa5YAG`, described as “External Client Applications
for Vercel Connect”. **Install for Admins Only** was selected. Salesforce warned
that the package is not authorized for distribution through its AppExchange
Partner Program. The component-detail panel opened blank, so its detailed
contents were not verified before installation.

Akshay explicitly answered **“Approve this package installation only”** to the
request naming the live org, version, Admins Only setting, warning acknowledgement
and unavailable component details. That approval stops before OAuth consent,
website linking or lead submission. The first status read after approval found
installation already processing with “Installing and granting access to admins
Only...”; a later read confirmed **Installation Complete!** on Salesforce's
`ipSuccess.app` page. The confirmation was saved to
`/private/tmp/ahuja-salesforce-package-installed-2026-10-24.png`.

The Vercel team inventory was then checked again and returned `connectors: []`.
The Salesforce package is installed, but the managed connector has not been
created or authorized. No project link, token request, lead write or deployment
was performed. Runtime Salesforce dispatch remains off. Installation access for
admins is not evidence of a read-only OAuth scope or a Lead-only API boundary.
Review the actual OAuth permissions and identity before any grant; approval of
the package alone does not authorize that next step or live test leads.

## October 24 permission review checkpoint

Akshay requested checking Salesforce permissions to finish the connection while
keeping the website in staging and sending no leads. Read-only inspection of
External Client App Manager located the installed **Vercel Connect** app,
`0xIOW0000000WG1` (`Vercel_Connect`). Its publisher description identifies a
packaged public PKCE OAuth client linked to the publisher's consumer key. The
manager reports the app enabled with **All users can self-authorize**; the
package's Admins Only installation choice does not itself establish a restricted
OAuth authorizing identity or a read-only API scope.

Displayed OAuth policies:

- Refresh token expires after **365 days**.
- IP policy: **Enforce IP restrictions**.
- High Assurance Session Required and Single Logout are unchecked.
- No OAuth Custom Scopes are defined.
- The installed app's OAuth Settings says **“These Settings are hidden for
  Installed Apps”**. Its standard requested scope list is therefore unverified.

No policies were edited. The existing website code was inspected and still sets
`routing.salesforce` to `null`; no CRM delivery was enabled. Current Vercel docs
and the installed CLI help confirm project links can restrict token access to
Preview, and that omitting the environment flag would instead include Production,
Preview and Development. Any eventual link must explicitly name only Preview for
`ahuja-residences-website`; it does not make provider permissions read-only.

The Vercel form is still at **Authorize Salesforce**, with no project ID,
`autoinstall=false` and triggers off. That button also accepts the displayed
[Vercel Connect terms](https://vercel.com/docs/connect/legal). Akshay was asked
for the specific agreement acceptance and opening the live-org permission
review, stopping before Salesforce's final Allow button or project access grant.
Approval is pending at this checkpoint. No OAuth grant, connector, token request,
project link, lead submission or deployment was performed during this review.

Sources: installed Salesforce app settings and policies;
[Vercel project links](https://vercel.com/docs/connect/concepts/project-links);
`vercel connect attach --help`. The prepared consent-review step was captured in
`/private/tmp/ahuja-salesforce-authorization-review-step-2026-10-24.png`.

## October 24 Salesforce consent review

Akshay explicitly approved accepting the displayed Vercel Connect terms and
opening the live-org permission review, stopping before Salesforce's final Allow
button or a project access grant. The flow reached Salesforce's **Allow Access?**
page in `app-connect-2215` for **sohan.sharma@ahujaresidency.com**. The page names
**Vercel Connect** and requests exactly:

- **Access the identity URL service** (`id`).
- **Manage user data via APIs** (`api`).
- **Perform requests at any time** (`refresh_token` / `offline_access`).

The scope names in parentheses are mapped from Salesforce's
[OAuth scope documentation](https://help.salesforce.com/s/articleView?id=remoteaccess_oauth_tokens_scopes.htm&language=en_US).
API access follows the authorizing user's existing permissions; this consent
does not establish a read-only or Lead-only boundary. Offline access lets the
provider issue a renewable grant under the existing 365-day refresh-token policy.
The permission page was captured in
`/private/tmp/ahuja-salesforce-permissions-review-2026-10-24.png`; transient OAuth
source parameters and authorization codes were not copied into project files.

**Allow was not clicked.** A specific approval request now covers these three
permissions as Sohan in the live org, completion of `ahuja-website-staging`, and
access for only `ahuja-residences-website` **Preview**, with Production and
Development links and triggers off. It explicitly states that the API grant can
read or modify data Sohan can access, while runtime lead delivery remains disabled
and no leads will be sent. The alternative is a dedicated Salesforce integration
account with narrower permissions. This grant/link decision remains pending.

No Salesforce data was queried or changed, no OAuth grant was completed, no
provider token was requested, and no website project link or deployment was
created during this consent review. The installed app's policies were unchanged.

## October 24 approved Preview connection completed

Akshay explicitly answered **“Approve this grant and Preview-only connection”**
to the request covering the reviewed identity, API data-management and offline
permissions as Sohan, creation of the staging connector and access only from the
website's Preview environment. It also named the live org, existing 365-day
refresh-token policy, write-capable scope and continued prohibition on sending
leads. The manager-authorization popup had already closed when work resumed;
Vercel showed the authorized live org as available for connector creation.

The generated connector was created with only `api` selected in its optional
scope list; `full`, web, analytics, Data Cloud and other additional scopes were
not selected. The resulting configuration is:

| Item | Verified value |
| --- | --- |
| Team | `akshaypatelys-projects` |
| Connector UID | `salesforce/ahuja-website-staging` |
| Connector ID | `scl_zCUWsxh3bx1C3teaPD0QA` |
| Vercel display name | `ahuja-website-staging-salesforce` |
| Salesforce instance | `app-connect-2215.my.salesforce.com` |
| Org / installation ID | `00Df6000009BydCEAS` |
| Salesforce app name | `ahuja-website-staging` |
| Salesforce app ID / API name | `0xIOW0000000WHd` / `ahuja_website_staging_kxfe2h8t` |
| Authorizing account | `sohan.sharma@ahujaresidency.com` |
| Website project | `ahuja-residences-website`, `prj_dipBp6ca5io9uyoUsXosZ8mKfvkN` |
| Enabled project environments | **Preview only** |

The explicit project-attach request returned `environments: ["preview"]`, and the
dashboard independently displayed that one project with **Preview**. Production
and Development were not attached, and triggers were not enabled. Creation and
project attachment preceded installation authorization; neither operation alone
was treated as proof that a provider token could be issued.

The new app's installation consent then displayed the same identity, API
data-management and offline-access permissions for Sohan as the reviewed manager
app. The approved grant was applied. Vercel's completion callback identified
external subject `005OW00000CzPYrYAN` in the expected org, and its installation
table subsequently listed that org.

Verification:

- Vercel dashboard **Test App Token** succeeded, showing a masked token value,
  expiry, that same external subject and tenant, and **Refresh Token Available**.
  The token value was not revealed, copied or added to source/environment files.
- Read-only Salesforce inspection of the newly generated app confirmed refresh
  expiry after **365 days** and **Enforce IP restrictions**, matching the approved
  policy. No app policies were edited.
- Local CLI token requests for both app and user subjects returned **“Token
  subject is not accessible to this requester”**. They were captured in process
  memory and sanitized before output. No token was returned and the conditional
  Lead describe request was therefore not executed. Dashboard token issuance is
  verified; local CLI token access, a hosted Preview OIDC request and provider
  Lead metadata access are not verified by this setup.
- The existing website code still sets `routing.salesforce` to `null`. No SDK
  wiring, CRM task activation, lead/data query, record write or deployment was
  performed. The connector grant is write-capable; disabled website dispatch is
  an application control, not a read-only provider credential.

Current proof captures:

- `/private/tmp/ahuja-salesforce-preview-connected-2026-10-24.png`
- `/private/tmp/ahuja-salesforce-token-test-2026-10-24.png`
- `/private/tmp/ahuja-salesforce-staging-policy-2026-10-24.png`

The authorization and Preview project link are complete. Before any lead delivery
is enabled, verify the actual hosted token/API path, field/record-type mappings,
reference reconciliation and downstream automation/mail effects from the
[October 18 findings](salesforce-readonly-inspection-2026-10-18.md). No live test
lead, Production connection or alteration of existing WordPress/CRM flows is
authorized by this connection setup.

## October 24 hosted read-only verification

Akshay's subsequent **“go on”** continued the approved Preview-only connection
work while retaining **no lead submissions**. The website now has an operator-only
`GET /api/internal/enquiries/salesforce/` probe using pinned `@vercel/connect`
2.5.5 and the actual request's Vercel OIDC identity. It exchanges credentials only
for the approved connector/org/account, then makes four fixed Salesforce GETs:
asserted user identity, API versions, standard `Lead` describe and custom `Lead__c`
describe. It never queries Lead records, writes CRM data, accepts an enquiry or
dispatches Sheets/mail. Provider credentials remain in process memory; responses
contain only the selected metadata and safe status summaries.

### Final hosted result

| Item | Observed result |
| --- | --- |
| Deployment | `dpl_2eaGSdk4L4oHHVkmH33QPJDDoayG`, Ready, Preview, Mumbai `bom1` |
| Protected URL | [Salesforce verification Preview](https://ahuja-residences-website-4azbfnt5q-akshaypatelys-projects.vercel.app) |
| Authenticated probe | HTTP 200, `ready: true`, asserted Sohan identity in the approved org, API v68.0 |
| Standard record types | Apartment `012OW000002LIGvYAO` and Hotel `012OW000002LIIXYA4`, both active and available |
| No probe key / wrong probe key | HTTP 401 / 401 |
| POST to probe | HTTP 405; no Lead payload supplied |
| Preview enquiry capabilities GET | HTTP 200, enabled, synthetic-only, `synthetic-test-only-v1`, recovery ready |
| Public Production probe URL | HTTP 404 |
| Development token exchange | Actual Development project OIDC token denied by Connect with HTTP 403; no Salesforce provider request made |
| Production baseline | Same 20 listed deployment URLs before and after the Preview work |
| Cloud build | 262 passing tests, four explicit PostgreSQL integration skips, zero failures; locale/route audit, TypeScript and 329 static pages passed |

The successful probe exposed these selected field definitions, all createable
under the authorized identity (capability metadata, not a write test):

| Object | API field | Type / length |
| --- | --- | --- |
| Lead | `LastName` | String 80; required |
| Lead | `Company` | String 255; required |
| Lead | `Email` | Email 80 |
| Lead | `Phone` | Phone 40 |
| Lead | `Duration__c` | Picklist 255 |
| Lead | `Event_Date__c`, `Check_in_Date__c`, `Check_out_Date__c` | Date |
| Lead__c | `Full_Name__c` | String 40 |
| Lead__c | `Name` | String 80 |
| Lead__c | `Company__c` | String 50 |

Two earlier protected verification builds failed safely on incorrect probe field
expectations: standard Lead did not expose `Full_Name__c` to this identity, and
custom Lead Name uses `Name`, not `Lead_Name__c`. The probe was corrected against
the inspected redirect and field definitions; Salesforce fields, permissions and
automation were not changed. Standard `LastName` is the evidenced ingress for the
downstream full-name assignment. This is not a claim that standard Full Name is
globally absent or that its permissions should be expanded.

### Boundaries and remaining work

The high-entropy probe key is separate from `CRON_SECRET`, supplied only to these
working-tree verification deployments through a private process environment.
It was never printed or passed in process arguments, and the mode-0600 setup
file is outside the repository. No permanent Salesforce token was placed in an
environment file or source. The upload dry run contained the intended source,
tests and lockfile and excluded local credentials/environment files. No global
environment value, Supabase recovery URL/job, worker key, Production deployment,
billing, DNS, WordPress configuration or Salesforce policy/automation changed.
No commit or push was made.

Nine retained unit regressions cover fixed GET-only provider paths, environment
and identity bindings, mismatched/expired credentials, metadata readiness and
sanitized errors. Local lint and typechecking passed; the final hosted build
also ran the whole normal suite and TypeScript. The four database integration
checks were not configured for this cloud build and were skipped; this slice
does not change database behavior. Protected requests used `vercel curl`, with
the private bearer supplied through configuration on standard input.

The earlier local CLI-session token denial is distinct from hosted Preview OIDC;
the actual application token/API path is now verified. This establishes access
and selected schema metadata, **not end-to-end lead delivery**. Runtime
`routing.salesforce` remains `null`, no guest Lead records were read, and no
Salesforce leads, Sheet rows or emails were sent during these checks. Production
and Development project links and triggers remain off. The granted provider
credential is write-capable within Sohan's live-org permissions; disabled dispatch
and this fixed read-only probe are application controls.

Before any CRM submission, retain the ROADMAP gates for all form mappings,
record-type-specific picklists, expanded Housing details, long-name/company
handling, apartment Event Date meaning, a stable reconciliation reference and
the redirect/ownership/mail effects. A controlled synthetic Lead test still
requires separate approval and an agreed isolation/cleanup outcome. No such
write test or Production enablement is implied by this successful read-only
check.

## October 24 local code verification

Akshay then requested local code testing. On the pinned Node 24.18.0 runtime,
the normal suite passed 262 tests, including all nine Salesforce connection
regressions, with four database tests initially skipped. Local lint, TypeScript,
locale and route audits passed, as did `git diff --check`.

The four skipped regressions were then run separately against a fresh disposable
database on the project's loopback-only Docker PostgreSQL. All four passed with
zero skips: real role/environment isolation, journal restart/duplicate/claim
safety, immediate dispatch idempotency, and the SQL staging monitor/alert path
with mocked HTTP transport. Thus all 266 tests passed across the two local runs.
The disposable database and test-created databases/roles were removed, and the
previously stopped Docker service was stopped again afterward. No application
code change, hosted database call, deployment, Salesforce/Sheets write or real
email send was needed. This verifies local logic and database behavior; the
separate controlled Salesforce Lead submission gate remains open.

## October 24 mapping and duplicate safeguards

Akshay explicitly requested finishing Salesforce mappings and duplicate handling
while keeping the website in staging and **sending no leads**. The changes are
uncommitted application preparation, not CRM activation or a Salesforce schema,
flow, owner, permission or email-policy change.

### New read-only evidence

The protected metadata Preview `dpl_DjvQpy5fRfbTuvZnAvrAkQbinwAb` used the approved
actual Preview OIDC → Connect → Sohan identity. Detailed probe GET returned HTTP
200 and read standard/custom describe data plus the two standard record types'
[UI API picklist collections](https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-picklist-values-record.html).
No guest Lead records or WordPress entries were queried. Relevant discoveries:

- Apartment source is **Website inquiries**; Hotel source is **Website**. Both
  types allow Status **New**. Choice API values are used, not translated labels.
- Apartment duration values are `1 month` through `12 month`, plus `12+ month`.
  The website's `2-month` therefore maps to `2 month`; unsupported Housing ranges
  retain their exact meaning in the summary rather than being guessed.
- Type choices include Hotel, Suites and Apartment; Contact query choices include
  Hotels, Service Apartments, Banquets, Meeting Rooms and Others. Event/location
  restricted choices also differ from arbitrary website free text. Unsupported
  optional choices stay in the summary with a mapping note.
- Standard `Queries__c` is not exposed for this identity and is not used. Standard
  `Hotels__c` is long text while custom `Hotels__c` is a reference/lookup. That
  existing resolution contract remains unverified, so the new draft omits the
  field and preserves property identity/name/URL in Description instead.
- Custom Location is 80 characters, Comments 100000 and Mobile 40. These supplement
  the earlier verified custom Full Name 40, Lead Name 80 and Company 50 limits.

The selected non-secret field definitions and record-type values are retained as
`src/enquiries/salesforce-schema.json`; the full inspection result is private
temporary metadata, not a guest-data export. New required fields, permission/type
or lower-bound drift, removed choices and dependent picklists must fail the
mapping preflight. The pinned create API is v68.0 even when a newer API is listed.

### Prepared form mappings

The canonical runtime, safety and release contract is in
[DEPLOYMENT](../DEPLOYMENT.md#prepared-salesforce-mapping-and-duplicate-contract).
The draft adds the normalized full enquiry and source context to Description,
including its reference and source fingerprint; the inspected redirect copies
Description into custom Comments. Common structured fields include bounded
name/company labels, verified email/phone, Status and record-type-specific source.
Five UTM values use the observed plural API field names when they fit. GCLID,
FBCLID, locale, consent evidence and property/venue identity remain in the summary.

| Form | Preserved standard record type | Additional structured mapping / preserved summary |
| --- | --- | --- |
| Hotel | Hotel Sales | Check-in/out, adult/child counts; complete message/context in summary |
| Apartment | Apartment Sales | Check-in and exact month choice; complete message/context in summary |
| Contact | Apartment Sales | Exact query-service choice; full query/context in summary |
| Managed Housing, legacy | Hotel Sales | Exact Hotel/Suites/Apartment service choice; full message/context in summary |
| Company Housing v1 | Hotel Sales, preserving legacy routing | Actual company and start/city where supported; full company, area, duration range, residents, units, optional phone and message in summary |
| Partner | Apartment Sales | Exact service choice; full message/context in summary |
| Restaurant | Hotel Sales | Booking date; full query/context in summary |
| Banquet | Hotel Sales | Event date/type text, attendees and supported exact location/type choices; full details in summary |
| Banquets landing | Hotel Sales | Event date/type text and supported exact location/type choices; full details in summary |

Long names/companies receive an explicit `… [full in comments]` display suffix,
respecting the narrower downstream limits and Unicode graphemes. The full values
remain in the summary and original Sheet/journal input. Oversized optional email,
URL or UTM values are not shortened into a false structured value. The draft
validator reconstructs the allowed mapping from its saved source and rejects
changed fields, destinations, references, fingerprints or summaries before HTTP.
The previous generic arbitrary field mapping has been removed.

### Duplicate and notification handling

The standard Lead create transport honors duplicate rules with `allowSave=false`,
returns no matching-record fields, respects the current user's sharing and treats
duplicate rejection as non-retryable. It accepts only HTTP 201 with a successful
standard Lead ID. Existing durable claims block concurrent/restarted attempts
after accepted, unknown or interrupted results; only confirmed quota rejection
can back off. No PATCH/upsert or direct custom-object create is implemented.

The new read-only reconciliation helper narrows candidates by record type,
original submission time and email (or bounded display name when email did not
fit), then requires the full saved reference/fingerprint/summary. Its limit of
201 detects an incomplete candidate set. Deleted/converted records are considered;
missing, ambiguous, changed, deleted, paginated or unavailable results remain
held, and no result enables another create. Same email alone never merges two
independent enquiries. This helper was tested with mocked responses and was
**not called against Salesforce records**. Description supplies evidence, not an
externally unique key; no package-owned field was repurposed.

The plan builder rejects combining a CRM task with either app staff or guest mail
until the native Salesforce notification behavior has an approved policy. This
does not disable or change any current Salesforce flow. Current Sheets/Microsoft
staging routing still has `salesforce: null`, and the queue still rejects every
CRM task. No runtime enable flag, token acquisition for a sender, new public
delivery route, Supabase job/URL change or Production/Development grant was added.

### Local verification and remaining gate

The normal suite passed 274 tests with five explicit database skips. All five
database tests then passed on a fresh disposable local PostgreSQL database,
including a new Salesforce regression covering concurrent delivery, success,
timeout, duplicate rejection and a receipt-storage outage. Every scenario made
only one mocked provider POST per saved reference after retry/restart. Thus all
279 tests passed across local runs. Lint, TypeScript and `git diff --check` passed.
Temporary test databases/roles were removed and the local Docker service stopped.

Before any controlled Lead submission, review the preserved legacy date meanings
(Apartment check-in → custom Event Date; Restaurant booking → Follow-up Date),
expanded Housing's existing Hotel Sales route, effective owners and native email
actions. A controlled test must verify complete propagation into the operational
custom object and notification behavior. No new login is needed for the completed
code preparation; lead-test approval and any later Production access remain
separate. Existing WordPress and Salesforce configurations were left unchanged.

### Final protected Preview verification

The final working-tree deployment is **`dpl_44fJu5HZx7vyGsqJjUKHiUkEaMvX`**,
Ready in Preview/Mumbai, at
[the protected staging URL](https://ahuja-residences-website-3rxt2ed72-akshaypatelys-projects.vercel.app).
The hosted build passed TypeScript, locale/route audits and all 329 static pages,
with zero test failures and five explicit local-database skips. The five database
tests were separately verified locally as described above. No commit or push was made.

| Hosted check | Result |
| --- | --- |
| No / wrong probe credential | HTTP 401 / 401 before Salesforce access |
| POST to the private probe | HTTP 405, no Lead payload supplied |
| Authenticated `GET ?details=mappings` | HTTP 200; `ready`, `mappingVerified` and `identityVerified` true |
| Contract API / record types | v68.0; Apartment and Hotel both available |
| Required fields from full Lead describe | LastName and Company only |
| Selected mapping metadata | 31 inspected field definitions; snapshot, bounds and record-type choices matched |
| Lead delivery | `leadDeliveryEnabled: false`, probe mode `read-only`; runtime CRM route null and queue gate unchanged |
| Preview enquiry capabilities | HTTP 200, synthetic-only, `synthetic-test-only-v1`, recovery ready |
| Public Production probe | HTTP 404 |
| Production baseline | Same 20 deployment URLs as before the Preview work |

No actual standard/custom Lead records were queried or created, no Sheet row or
mail was sent, and no provider write was invoked during hosted checks. Only
describe/picklist/identity/version GETs reached Salesforce. The read-only
reconciliation helper and all create/error scenarios used local mocked responses.
Existing Supabase recovery/alert jobs, Vault URLs, worker credentials, project
environment configuration and Salesforce/WordPress automation were unchanged.
The probe key stayed deployment-only and outside Git/process arguments; upload
review covered 547 source files and excluded local credentials/environment files.

## October 25 independent review and local integration

Akshay authorized a subagent code review followed by integration into main, while
retaining the staging-only boundary and withholding approval for any Salesforce
test submissions. An independent reviewer inspected the pending mapping,
metadata, duplicate-handling and reconciliation changes in an isolated worktree,
tracing the surrounding delivery journal, worker and runtime. It reported no
actionable findings. The review was static: no external calls, credentials or
Salesforce records were used.

Local verification used Node 24.18.0 and a disposable localhost PostgreSQL 17.10
container, with hosted credentials and delivery settings blanked:

- Lint, TypeScript and whitespace checks passed.
- All **279 Node tests passed with zero skips**, including real local database
  claim, permission-isolation and interrupted-delivery regressions. Provider
  requests remained mocked.
- Locale and route audits passed; the optimized Next build compiled and generated
  all **329 static pages**. The first build reached the disposable database's
  default 100-client limit during prerendering; increasing only that container's
  limit to 300 allowed a build-only retry to pass. No application change was needed.
- The pending slice's credential-signature check found no matches. Environment
  files, local verification tooling and credentials are excluded from the commit.

Integration is limited to **local main**. Pushing remote main is held because it
automatically triggers Production deployment. No deployment, live CRM test,
Salesforce/WordPress configuration change or lead email is authorized by this
review. The [notification review](salesforce-test-notification-review-2026-10-25.md)
records the remaining sandbox, native-automation and recipient gates.
