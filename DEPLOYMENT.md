# Deployment operations

Current operating contract, last reconciled October 28, 2026. Dated verification
is evidence of its checkpoint, not a fresh provider audit. Never put credentials,
connection strings, guest data or database exports in this repository.

## Current topology

| Environment | Application | CMS data plane |
| --- | --- | --- |
| Local | Developer machine | Docker PostgreSQL at `127.0.0.1:5433`; ignored local media |
| Preview | Protected, trusted Vercel branch deployment | Shared durable PostgreSQL and public Blob |
| Production | [ahuja-residences-website.vercel.app](https://ahuja-residences-website.vercel.app/) from `main` or an approved source snapshot | Same CMS database, users, versions and Blob as Preview |

GitHub: `akshay-patel-y/ahuja-residency-website`. Vercel:
`akshaypatelys-projects/ahuja-residences-website`; Functions run in Mumbai (`bom1`)
through [vercel.json](vercel.json). The legacy `ahujaresidences.com` domain is not
cut over. Enquiries use a separate Supabase resource, described below.

## Operator access

Last verified October 27: Diya (`diyaahuja21`) has GitHub write access. Supabase's
Administrator invitation to `diyais@stanford.edu` and Vercel's Developer invitation
to `diyaahuja21@gmail.com` await acceptance. Vercel invitations expire after one
week. These are separate accounts; do not recreate or redirect invitations without
checking current state. Supabase organization access includes the production,
staging and enquiry projects and does not create a Payload login.

Akshay's personal CMS administrator is the recovery owner; its migration credential
was rotated and its login identity replaced October 28. Native CMS password-reset
email delivery is not configured.

The shared onboarding administrator `newwebsiteadmin@ahujaresidences.com` is a CMS
login identifier with no mailbox. Retain the personal owner administrator for its
recovery.

Akshay approved Vercel Pro and Diya's additional deploying seat: recorded base
$40/month before usage/taxes. This records that approval, not a fresh price check
or permission for further billing changes. Collaborators use their own accounts.

## Shared-CMS publication boundary

[Decision 0004](decisions/0004-shared-cms-publication-boundary.md) governs shared
content. Payload `_status` and versions are the release boundary; records are not
copied between Preview and Production.

- Anonymous reads return published content. Draft Mode requires an authenticated
  Payload user and an allowlisted local preview path, including in Production.
  A preview cookie without a valid user never exposes a draft.
- Editors create/update drafts. Only an administrator in the Production runtime
  may publish, unpublish, restore public versions, manage users/roles, delete shared
  content or edit existing unversioned Media metadata. Global version restores are
  Production-only even when restored as draft because they rewrite the live row.
- Trusted Preview may edit drafts and upload new non-sensitive Media. Blob URLs
  are public even when selected by a draft. Never upload confidential material.
- Local publication requires the explicit fixture flag and exact Docker identity.
  A localhost connection to shared data must omit `CMS_ALLOW_LOCAL_RELEASES` and
  Blob write credentials. Production caches alone use cross-request tags; verify
  detail, aggregates and sitemap immediately after editorial release.
- Hosted Media file replacement/deletion remains blocked until independent object
  backup/restore is proven. Upload a new Media item rather than overwriting one.

## Environment contract

Hosted CMS requires server-only `DATABASE_URL`, `PAYLOAD_SECRET` and
`BLOB_READ_WRITE_TOKEN`. Preview/Production data targets match; application secrets
remain environment-scoped. Only trusted protected Preview code receives shared
credentials. Development schema push is disabled.

Use the **transaction pooler** for runtime `DATABASE_URL`; session pooling exhausted
its client limit during parallel prerendering. Migrations/backups/restores require
a stable **direct/session** connection. The provider-managed Production non-pooling
reference points to the retired tenant; the last verified working shared reference
is in Preview. Verify the actual resource/database before using either. Do not
rotate working connections or create replacement resources to clear a paused tenant.

Local development uses `.env.example`, `CMS_ALLOW_LOCAL_RELEASES=1` and ignored
`media/`. Read-only local rendering of shared public images needs only
`BLOB_PUBLIC_HOSTNAME`. Local upload records have an empty prefix; do not copy them
into shared CMS data. Approved shared originals use the existing Media/Blob flow.

Hosted uploads are server-mediated, capped at 4 MB, with unique object names.
Direct-upload tokens, remote-URL paste, no-file creation and forged stored file,
focal or derived-image metadata are rejected. Generated upload sizes remain disabled
because the pinned adapter does not persist their randomized filenames. Larger
masters require the reviewed import path with rights, host, file and size checks.

Inspect environment names/scopes without printing values:

```bash
vercel env ls preview
vercel env ls production
```

## Enquiry delivery boundary

### Current activation — October 28, 2026

Akshay approved real Hotel, Apartment, Contact, Managed Housing and Partnership
enquiries on the main Vercel site. Each accepted immutable plan contains one
Production Sheet row, one create-only standard Salesforce Lead and one approved
Microsoft staff notification. Native Salesforce automation may also notify staff.
Guest acknowledgement email and the separate campaign form remain off.

The November 3 review also authorizes restaurant/event enquiries on Café Breeze
and Asagao, and banquet proposals on Banquets. The server checks the selected
venue against the published page references and published parent property; names
and CRM location values are resolved on the server. The immutable tracker/CRM/mail
plan format and existing recovery worker remain compatible. Successful forms show
the saved receipt in an accessible dialog and inline; a receipt confirms an
enquiry, not a reservation. No provider settings or guest mail policy changed.

`node scripts/check-enquiry-ui.mjs http://localhost:3100 3101` provides a loopback
browser rehearsal against an already compiled app. It accepts only synthetic TEST
names and `@example.invalid` addresses, saves plans in memory and never dispatches
them. It forwards GETs only; POSTs cannot reach the upstream app. Its private local
`/__fixture` summary verifies counts and existing CRM/mail plan guards; posting to
`/__fixture/fail-next` rehearses a failed response and retry. This verifies UI,
validation, receipt and plan compatibility without new live leads or emails.

Contact Us now provides direct phone and email contacts; its public enquiry form
was removed at Akshay's request. This does not change the approved Contact backend
or delivery of already accepted requests.

| Production setting | Active value |
| --- | --- |
| `ENQUIRY_ACCEPT_ENABLED` | `sheets-only` |
| `ENQUIRY_DISPATCH_ENABLED` | `sheets-only` |
| `ENQUIRY_SALESFORCE_ENABLED` | `production` |
| `ENQUIRY_STAFF_MAIL_MODE` | `microsoft-production` |

The historical `sheets-only` flag name does not enable CRM by itself. The separate
CRM flag, matching Production environment, identity and source-row validation are
required. The existing `salesforce/ahuja-website-staging` UID now permits this
project's Preview and Production; Development and triggers remain off. Its name
does not imply an isolated Salesforce org. Existing CRM configuration was unchanged.

The owner-only Vault entry `ahuja_enquiry_production_url` is authoritative for the
immutable Production recovery target; inspect its URL and the latest successful
minute job before a worker release. Stage a compatible Production deployment with
`--skip-domain`, verify its private worker health, then update only that Vault URL
and verify a successful scheduled run before releasing new task formats publicly.
Preserve the worker bearer, protection credential, job and accepted task claims.

New staff subjects are `Ahuja Residences — <enquiry type>`, selected from fixed
server copy. The full reference remains first in the message body. The worker
accepts either the exact subject for the saved source-row kind or the legacy
`New website enquiry — <reference>` subject. Existing immutable plans retain their
original subject/fingerprint and are not rewritten or replayed. The November 3
worker accepts only the legacy subject and cannot recover new-format plans;
rollback must retain a worker that accepts both formats.

The backend now acknowledges permitted Salesforce duplicate warnings. One previously
rejected Housing CRM task was recovered through an audited operator retry; exact
reference, summary and fingerprint reconciliation matched its Lead. The original
tracker/mail receipts and claim times were preserved. Public capabilities are
enabled, non-synthetic and recovery-ready. English/Japanese Housing, Partner, Hotel
and Apartment forms were checked in both design variants without new submissions.
Salesforce configuration and visual styles were unchanged. The historical
[provider-write checks and limits](research/enquiry-verification-2026-10-28.md)
remain separate from this recovery.

The initial October 28 activation used reviewed working-tree changes over `7531841`.
The completed enquiry source was subsequently committed and pushed as `6f2b791` on
October 28. Normal Git deployments can now carry the same runtime with the approved
Production flags; inspect the public alias for the latest deployment. The compatible
fixed recovery target need not move for documentation-only or equivalent builds.
For an urgent public acceptance pause, the former main build
`dpl_HDqKy4bhJVrAnhDFrAvyfJSTV3GU` has submissions off. Keep the current recovery
worker available: that predecessor cannot process already accepted Production CRM
plans. Persist acceptance-off flags for future builds when intentionally pausing.

### Runtime and activation contract

[`configuration.ts`](src/enquiries/configuration.ts) owns independent acceptance/
dispatch switches and defaults them off. [`runtime.ts`](src/enquiries/runtime.ts)
selects server-verified environment/routing; requests never choose files, mailboxes,
provider identities or arbitrary destinations.

| Environment | Mode | Storage/destination |
| --- | --- | --- |
| Local | `test-only` | Loopback `*_enquiry_rehearsal`; TEST Sheets; synthetic input; one-day journal |
| Hosted Preview | `test-only` | TEST database/limited roles/Google identity; synthetic input; one-day journal |
| Hosted Production | `sheets-only` | Production database/roles/Google identity; explicit notice/version and journal retention binding |

Server-only settings are documented in [.env.example](.env.example): separate
accept/worker URLs, strict TLS CA when required, retention, notice version and
`CRON_SECRET` (at least 32 characters). Hosted URLs require `sslmode=verify-full`;
never disable certificate validation. Production journal retention is explicitly
1..365 days and the notice/version binding is `sheets-enquiry-v1`; the version is
an internal configuration contract, not proof of guest acknowledgement.

Production acceptance requires a recovery heartbeat within five minutes, no
interrupted/permanently rejected work and no unresolved work older than five
minutes, with one narrow exception: an unknown `staff-email` send does not block
new enquiries when its immutable three-task plan and task fingerprints match and
both its Sheet and Salesforce tasks have accepted receipts without pending
maintenance. The uncertain send stays held, cannot replay and cannot expire as
completed work. Unknown tracker/CRM work, unconfirmed receipts and other backlog
still block acceptance. Recovery verifies all eight bound Sheet layouts, including
with an empty queue. TEST retains the stricter unresolved-delivery gate and permits
supervised recovery without a recent heartbeat.

Acceptance and complete delivery recovery are separate signals. While only that
staff-mail exception remains, public capabilities can report `enabled: true` and
`recoveryReady: false`. Private health and worker readiness remain strict (503),
so monitoring continues to report the unresolved delivery; a fresh heartbeat
confirms the scheduled worker is running. This acceptance-only change preserves
the existing task format, claims and compatible immutable recovery target.

`POST /api/enquiries/` validates origin, bounded input, abuse controls, idempotency,
version and server-resolved published context. Attribution is empty by default.
After durable acceptance it schedules only that saved reference through Next.js
`after`; scheduled recovery handles interruptions. The receipt confirms saved
acceptance, never a booking or completed provider delivery. Immediate sends do not
refresh the scheduler heartbeat. Changed payloads conflict; successful forms prevent
another submit on that instance. There is no public guest-record lookup.

The shared guest UI enables only explicit non-synthetic capabilities. Its temporary
TEST/idle banners and acknowledgement checkbox are retired. Live reserved Sheet
notice fields stay blank, including for forged client acknowledgement; do not add
that checkbox back from old plans. Synthetic backend restrictions remain, but the
historical Preview is not a reusable test entry point in the cleaned-up UI.

### Google ownership and application identity

Reuse the five existing Restricted workbooks: four operational files and TEST.
Akshay explicitly selected his connected Google account as Owner and controls
sharing/recovery. Staff access was confirmed October 26; Google's saved non-Google
invitations were explicitly approved despite forwarding risk. Do not resend them
or infer authenticated identity from an invitation. Sohan monitors Reservations
and alerts; his protected-source custodian grant remains separate.

The [provisioning manifest](research/lead-tracker-provisioning-2026-10-17.json)
contains file/tab/table IDs, saved roles and dated receipts. Its old disabled-state
fields are historical, **not current activation configuration**. Current contracts:
[`tracker-destinations.ts`](src/enquiries/tracker-destinations.ts),
[`tracker-schema.ts`](src/enquiries/tracker-schema.ts) and
[`google-identity.ts`](src/enquiries/google-identity.ts).

Google project `ahuja-website-leads` uses keyless Vercel OIDC federation and
short-lived Sheets-scoped service-account impersonation. TEST has access only to
TEST; Production only to four production files. Pin owner/project/environment
subjects. No personal OAuth refresh token, service-account key, broad Drive grant
or domain-wide delegation belongs in the runtime. Google IAM does not replace
file ACLs; Writer is broader than the application's restricted append operations.

One accepted enquiry produces one row. Store reference/phones as text, dates as ISO
and input through RAW append. Source columns are protected; staff edit follow-up
columns using filter views. Staff “Booked” is not provider booking confirmation.
Native table coverage is maintained separately: an accepted append must never be
repeated because table resizing failed. No bidirectional Sheet/Salesforce sync.

### Environment and data isolation

Dedicated Supabase resource: `ahuja-website-enquiries`, ref `oeomkitthcqjrhywpiay`,
Mumbai, using the existing Free allowance. It holds `ahuja_enquiries_test` and
`ahuja_enquiries_prod`, each with distinct limited accept/worker identities.
The accept role inserts requests/tasks; the worker updates claims/heartbeat and
purges completed expired requests. Both can read their journal. Neither owns
objects or has CREATE/TEMP/role/RLS-bypass powers. Cross-environment access and
runtime grants are checked. Both URLs remain secrets in the same application;
role separation is not process isolation.

Do not reuse the shared CMS administrator, expose enquiries through Payload, or
attach setup/owner/service-role credentials to Vercel. Provisioning is an explicit
owner operation, not a route or Payload migration. The existing
[`prepare-hosted-enquiries.ts`](scripts/prepare-hosted-enquiries.ts) refuses occupied
reserved databases/roles and writes a private 0600 recovery file before mutation.
Retain it after uncertain setup; verify instead of blindly recreating roles. Use
session access for setup and verified transaction-pooler routing for runtime.
Rehearse journal migrations/restore in isolation. Dumps omit role passwords,
Google grants and Vault secrets; recover those through their secret stores.

### Salesforce mapping and duplicate contract

[`salesforce-mapping.ts`](src/enquiries/salesforce-mapping.ts) and its pinned schema
own the eight prepared kinds plus expanded Housing. Apartment/Contact/Partner use
Apartment Sales; Hotel/Housing/Restaurant/Banquets use Hotel Sales. Names/company
respect narrower downstream limits with explicit abbreviation; complete input,
reference and fingerprint remain in Description → custom Comments. Preserve
legacy date mappings for business review. `Hotels__c` is omitted until the
text-to-lookup contract is resolved; property context remains in the summary.

- Create standard Lead only, honoring duplicate rules; never PATCH/upsert or also
  write custom Lead. Existing native redirect/owner/escalation automation remains
  authoritative and can create another custom record on updates.
- Separate enquiries from an existing contact may create separate Leads. The
  transport acknowledges Salesforce's permitted **Allow + Alert** duplicates with
  `allowSave=true`, while retaining current-user sharing and omitting duplicate
  record details. Salesforce **Block** rules still reject. The immutable website
  journal, rather than matching a guest's email, prevents repeating one submission.
  Provider rejections log only allowlisted error codes and task states, never raw
  messages, matching-record details or guest fields.
- Commit immutable task claims before external I/O. Accepted, unknown and interrupted
  attempts never replay automatically; only confirmed retryable rejection backs off.
  Reconcile ambiguity against the exact reference/fingerprint/source before an
  audited manual outcome. Never merge on email alone or reset claims to force resend.
- After a reviewed backend correction, a confirmed rejected task may receive one
  operator-approved retry. First reconcile the exact immutable source, preserve
  the prior task/plan hash in owner-only `enquiry_operations.task_recovery_audit`,
  and verify other provider receipts. Only that rejected task becomes retryable;
  the normal worker still claims it before I/O. Accepted, unknown and interrupted
  claims remain protected. Runtime roles have no access to this audit table, whose
  records expire with their parent enquiry. This is an owner operation, not a public
  retry endpoint or automatic replay policy.
- [`production-salesforce.ts`](src/enquiries/production-salesforce.ts) requires the
  CRM draft to match its saved Production Sheet source row exactly.
- The read-only reconciliation helper holds ambiguous, changed, deleted, paginated
  or missing results. Even an exact match does not authorize another create.

`GET /api/internal/enquiries/salesforce/?details=mappings` is a private identity/
metadata preflight for this approved Preview or explicitly enabled Production.
It uses `SALESFORCE_CHECK_SECRET`, falling back to `CRON_SECRET` when absent; use a
separate check secret for Preview verification. Wrong/missing bearer returns 401;
unapproved environment returns 404. It verifies OIDC/Connect identity, API version,
record types and selected field/picklist bounds without reading guest Leads or
sending anything. Keep credentials/provider responses out of logs.

`GET /api/internal/enquiries/salesforce/reconcile/?reference=...` is a separate
Production-only operator lookup authenticated with the worker bearer. It verifies
the saved plan hash and Production Sheet source, then uses the existing bounded
read-only reconciliation helper. Its response contains only reconciliation status
and, for a complete match, the Lead ID/conversion flag. It never returns guest
fields, changes journal outcomes or authorizes another create. Missing, ambiguous,
changed, removed and unavailable results remain held for operator review.

The expired one-enquiry Preview scope used `ENQUIRY_SALESFORCE_TEST_ID` and
`ENQUIRY_SALESFORCE_TEST_UNTIL`; it is historical evidence, not permission for
another test or general Preview CRM delivery. Further provider-write tests require
explicit scope and controlled synthetic details.

### Microsoft mail and monitoring

The working Reservations connection is **delegated** Graph send-only authorization,
encrypted in private Vault `ahuja_staging_microsoft` in the enquiry resource's
owner-only `postgres` database. It uses profile/openid/email/Mail.Send and renewable
offline authorization; no mailbox reading or permanent client secret. The narrow
broker grants TEST and explicitly approved Production workers token-read/renewal
functions, never direct Vault reads. HTTPS renewal uses digest compare-and-swap to
preserve newer rotated credentials. Revocation can require Reservations reconnect.

[`notification-routing.ts`](src/enquiries/notification-routing.ts) owns exact staff
To/CC: Reservations for Hotel/Contact, Sandeep/Namrata for Apartments/Housing,
Medha for Partner, Jai for Dining/Events, with approved copies. SEM is excluded;
SEO retained. Production requires its exact envelope and source row. Preview mail
is pinned to Akshay's Gmail with no real staff CC. Guest routing remains null.
Graph acceptance is not inbox proof; accepted/uncertain sends do not replay.

Five active owner-only Supabase jobs operate without a laptop or Vercel cron:

| Job | ID | Schedule / operation |
| --- | --- | --- |
| `ahuja-enquiry-test-recovery` | 1 | Every minute; `enquiry_recovery.run('preview')` |
| `ahuja-enquiry-prod-recovery` | 2 | Every minute; `enquiry_recovery.run('production')` |
| `ahuja-enquiry-history-retention` | 3 | 03:13 UTC; remove relevant job history older than seven days |
| `ahuja-staging-enquiry-health` | 4 | Every five minutes; `enquiry_recovery.check_staging()` |
| `ahuja-staging-enquiry-alerts` | 6 | Every minute; `enquiry_recovery.dispatch_microsoft_staging_alerts()` |

Recovery uses synchronous `http` with verified TLS, fixed immutable deployment
hosts/path, no redirects and no shared queued headers. Owner-only Vault contains
`ahuja_enquiry_vercel_protection`, each environment's `_worker` bearer and `_url`
under the `ahuja_enquiry_preview` / `ahuja_enquiry_production` prefixes. Website
SQL roles cannot read Vault or call the owner recovery wrapper. Outer deployment
protection never replaces the private worker bearer.

Worker `/api/internal/enquiries/process/` and count-only `/status/` require the
worker bearer. Recovery processes at most 20 records and stops starting batches
after 30 seconds, with provider timeouts and a 300-second function ceiling.
Health returns 503 for blocked delivery/stale Production recovery. No guest data
or credentials belong in statuses, logs or job history.

Monitor transitions alone create alerts to Reservations; unchanged results stay
quiet. Its historical `production-staged` label now observes live Production.
It does not refresh the heartbeat it observes. Sohan owns Reservations alerts;
a backup contact remains open. Same-project monitoring cannot detect a complete
Supabase outage/suspension/scheduler failure. Additional backup/outage services
were deferred October 26; retain existing recovery/alerts without new billing.

The separate app-only Microsoft registration/Preview federation is inactive and
needs scoped Exchange authorization if selected; it is not required by delegated
mail. Resend's domain setup and synthetic Preview mode are deferred alternatives;
recorded IDs/DNS inputs remain in the provisioning manifest. The old Resend alert
Vault/functions are inactive rollback resources. Retire their credential only
through an explicit reviewed action. The local alert automation stays paused.
Never reset accepted/held alert receipts or run duplicate senders.

### Production enquiry mail and record expiry

Main enquiry-record retention is approved as **12 months, internal policy only**.
The added automatic tracker-expiry job 7 is inactive; its route/implementation and
maintenance deployment were removed. Do not reactivate it from the earlier approval.
No automatic Sheet-cell deletion enforces that period, and it says nothing about
Google history/comments, exports, mail, backups or Salesforce retention.

TEST journal retention remains one day; Production's existing binding remains
seven days. This temporary delivery store is not the business master record.
Ordinary worker cleanup purges completed expired requests; unresolved requests stay
held. Separate retention schedules remain in [ROADMAP.md](ROADMAP.md#enquiry-activation-checklist).
Do not add retention-duration text or a privacy acknowledgement checkbox to the
frontend from superseded plans.

### Local synthetic website rehearsal

Node 24 and Docker can prepare an isolated journal without shared writes:

```bash
node --env-file=.env scripts/prepare-enquiry-rehearsal.ts /private/tmp/ahuja-enquiry-rehearsal.env
node --env-file=/private/tmp/ahuja-enquiry-rehearsal.env --test src/enquiries/journal.integration.test.ts src/enquiries/database-access.integration.test.ts
```

These database checks skip in the ordinary suite without explicit configuration.
Load the private rehearsal environment into a temporary Next launcher with
`process.loadEnvFile`; passing Node's `--env-file` directly to Next propagates an
unsupported child-process option. Never copy the local administrator identity to
hosting. Synthetic test writes still need their authorized scope; do not repeat
accepted test rows just to reproduce passing evidence.

## Homepage and CMS editing

The additive `20261103_062448_homepage` migration creates the new-design Homepage
global and its localized/version tables. It was rehearsed up/down/up against a
fresh isolated restore before shared application; existing Property, Media, User
and Team counts were preserved. Application rollback can retain these additive
tables. Do not drop them after editorial use without a reviewed content backup.

Homepage copy is localized at leaf fields; image relationships and ordered rows
are shared across languages. The fixed template has no raw HTML or layout editor.
Property cards remain Properties; FAQ answers remain Pages/FAQs. Site Settings
supplies shell logo/contact/social/footer/default-SEO overrides. Empty optional
overrides retain template defaults; integration destinations remain code-owned.

Authenticated Preview reads saved drafts in Production as well as trusted Preview
and local development. Entry/exit redirects stay relative to preserve browser
cookies across aliases and local hostnames. The localized draft notice identifies
this mode and exits it. Homepage and Site Settings stay private through REST;
their server reads require published status for ordinary visitors. Keep both
globals published for normal website operation.

The dashboard contains an editing guide. `scripts/check-cms-editing.ts` is a
loopback-only regression check for saves, draft isolation, preview, administrator
publication and restoration across all existing versioned collections plus the
new Homepage and Site Settings. It includes retained imported Story posters and
rejection of newly selected invalid posters. New poster requirements remain;
approved replacements for undersized originals remain editorial work.

## Page text and image editors

`20261103_090732_page_editors` adds 24 versioned fixed globals under **Page text
and images**. They own the remaining informational/policy pages, shared homepage/company content,
page-specific photographs and icons, city event pages, venue capacity facts,
listing/help/gallery introductions and labels, and confirmation copy. Existing
Properties, Team Members, Posts, Venues and resource Pages retain their records.
The Web Stories introduction is English-only, following its existing route policy.

Each editor uses native text, ordered rows and Media fields. Field definitions
and stable database names live in `src/cms/page-editor-definitions.json`; layout,
route identities, integration destinations and interface formatting stay in code.
English and Japanese text is separate; photographs and row order are shared.
New shared rows require complete translations before publication. The validation
runs inside the publication transaction; a missing translation preserves the
previous public version. Existing text can still be edited independently.
Shared contact photographs are in the Contact editor; resource-page contact
overrides remain in Site Settings. Keep the globals published during ordinary
editing: Save Draft keeps working copy private, while unpublishing can make the
page and other consumers of shared sections unavailable.

All globals use the existing administrator/Production publication guards and
authenticated Draft Mode. Anonymous REST cannot read them. Publishing or
unpublishing expires the relevant content cache and dependent layouts. Missing
published copy fails closed without a frontend snapshot.

Before applying this additive migration, take a fresh private backup and rehearse
restore plus up/down/up on an isolated database. Import both existing languages
with stable row IDs before publishing through authenticated Production. Reuse
verified shared Media IDs or upload retained originals; local fixture IDs are not
shared IDs. Verify all text/image relationships against the import source, then
remove the one-time source and session copies. Application rollback can retain
the additive tables; never run the down migration on editorial data without a
reviewed backup/recovery plan.

`scripts/check-page-cms-editing.ts` supplements the existing editing check with
HTTP Save Draft → private Preview → administrator Publish, guest text/image
rendering, English/Japanese independence, unpublish and restore for every fixed
page editor. It refuses hosted/shared targets. Run it only on a populated,
disposable loopback fixture with `CMS_ALLOW_LOCAL_RELEASES=1`:

```bash
pnpm payload run scripts/check-page-cms-editing.ts
```

Each application's database pool is capped at five connections so parallel build
workers stay within the database connection budget. Use `pnpm build` then
`pnpm start` for release verification. A local development request-context error
in Preview also reproduces on the released baseline when public pages initialize
Payload first; its separate development-runtime fix remains in the roadmap.

## Approved design consolidation

The November 7 design approval removes public comparison variants. Homepage and
page-editor previews use clean localized paths. Obsolete `design` parameters get a
308 to the same path with all other query parameters retained; preview cookies and
authentication remain unchanged. Team's independent noindex/sitemap policy remains
in [URL_MIGRATION.md](URL_MIGRATION.md#story-and-team).

Before releasing this source, back up the shared database and apply the reviewed
`20261107_120000_approved_homepage_images` migration once through the normal release
procedure. It copies each non-null approved `redesignHomepageImage` into
`homepageImage`, including saved drafts and historical Property versions. Blank
selections retain their existing image. No Media file or version is deleted.
Homepage cards use the permanent selection; Gurugram cards keep their listing-card
override, then the homepage selection, then the standard listing image.
The archived field is hidden from editors and no longer read by the frontend.
Its columns and the older page-editor/Help fields remain for recovery and require
separate reviewed retirement; migration history stays intact. Database rollback is
blocked: a no-op down would clear the ledger and allow stale selections to overwrite
later edits on the next migrate. Roll back application code while retaining this
migration and its data. Earlier selections require reviewed recovery from backup.
Do not re-run promotion after editors begin changing the permanent field. Local rehearsal is available with:

```bash
pnpm payload run scripts/check-approved-homepage-images.ts
```

The check uses temporary tables on one loopback transaction and refuses shared
hosts. It verifies populated/empty selections, saved versions and later-edit
preservation when rollback is rejected. Apply the shared migration only through
the backed-up release procedure above.

## Property photo titles

`20261105_013656_property_photo_titles` adds optional, localized photo-title rows
to Properties and their versions. Each row references an existing Media image;
the title belongs to the property and follows the image identity across banner,
gallery and room photos. Existing image relationships, ordering and Media files
remain intact. A blank locale does not borrow another language's title.

Titles use the existing editor draft/Preview and administrator Production publish
boundary. Duplicate photo rows and titles over 120 characters are rejected when
publishing. The
loopback-only `pnpm payload run scripts/check-property-photo-titles.ts` check
verifies HTTP saves, preview isolation, publication, translations and the public design against a populated disposable fixture. Application rollback can retain
the additive tables; do not run the down migration after editorial use without a
reviewed content backup/recovery plan.

## Team CMS rollout

Team profiles were released on November 1, 2026. The shared CMS owns 23 bilingual
published records and their original Media portraits. Team and Partner use the same records; no frontend roster fallback remains.
Routine changes use **Content → Team Members** through the existing
[publication boundary](#shared-cms-publication-boundary).

The additive `20261030_051449_team_members` migration was applied after a private
backup and an isolated restore/up/down/up rehearsal. Existing Property, Media and
User counts were preserved. The authenticated Production import staged both
languages before publication, retained full biography/list structure, and verified
both languages across all three consumers, public portrait delivery and the
publish → draft edit → unpublish → republish cache boundary. The one-time import
runner and source have been removed.

Medha’s portrait came from her LinkedIn profile at the owner’s request; Namrata’s
original was supplied by the owner. Medha follows Sidharth Talwar. Leadership cards
show identity, portrait and LinkedIn while biographies remain in the CMS. Jai’s
additional profile still needs approved copy and a portrait. Team remains noindex
and excluded from the sitemap pending its separate indexing approval.

Application rollback can retain the additive tables. Do not run the generated
down migration after editors begin using Team Members: it removes records and
versions. Use a backup/reviewed recovery plan for later schema or data recovery.

## Release

1. Review the intended source and `git status`; keep secrets/local tooling and
   unrelated changes out. Commit/push/deploy only within the user's authorized scope.
2. For application releases run `pnpm lint`, `pnpm typecheck`, `pnpm build` and
   `git diff --check`. Build already runs tests and locale/route audits. For docs,
   use content/link checks and whitespace review.
3. Verify a protected trusted Preview. Rehearse migrations on a fresh isolated
   restore, preserving old/new application compatibility; back up and apply the
   reviewed shared migration once. Run `pnpm payload migrate` and
   `pnpm payload migrate:status` with the verified session connection and ephemeral
   secret, never development schema push.
4. Push an approved commit to `main` for Git deployment, or use an explicitly
   approved source snapshot. For CLI uploads inspect
   `vercel deploy --dry --format=json`: `.gitignore` alone did not exclude local
   environment files; [.vercelignore](.vercelignore) is required.
5. Verify Ready status, aliases, intended source/schema and runtime checks below.
   Publish reviewed content through authenticated Production Payload Admin/API.
6. When enquiry worker code changes, wait for its replacement to be Ready; update
   only the reviewed immutable Vault URL via parameterized `vault.update_secret`.
   Run `SELECT enquiry_recovery.run('production')` (or `'preview'`), confirm the
   next automatic run and private health. A docs-only/equivalent app release does
   not require moving a compatible recovery target.

## Verification

Check the affected guest journeys and these release boundaries:

- Home/Admin 200; anonymous Users/Site Settings and unauthorized preview 403;
  GraphQL/playground 404. Preview redirects only to allowlisted local paths.
- Draft-only editors cannot release/manage users. Preview administrators cannot
  release/delete/restore public content or edit existing Media metadata. Production
  administrators can perform approved actions; local fixture privileges stay local.
- Approved uploads create unique working public Blob URLs; oversized files, forged
  metadata, direct-upload tokens, remote paste and hosted replacement/deletion fail.
- Desktop/mobile and both languages render without overflow, hydration/console
  errors or broken visible media. Verify detail/aggregate/sitemap after publication.
- Vercel shows the intended source, Production target, Ready aliases and `bom1`, with
  no unexpected runtime errors. Check enquiry capabilities, fresh private health,
  scheduled recovery and unchanged accepted claims when relevant.

Use `vercel ls` and `vercel inspect <deployment-url> --wait` for deployment state.
Never turn a read-only verification into a test enquiry or email implicitly.

## CMS bootstrap

Local Docker has a separate user set. Shared CMS logins do not authenticate
against it, and historical test administrators are not operator accounts. Before
handing over a local Admin preview, provision an owner-approved local account and
verify its sign-in. Keep its credentials local; do not copy shared password hashes
or point an editable fixture at the shared database to make an existing login work.
Use `http://localhost:3000/admin/` for the normal local handover; extra test ports
are temporary. The local account may use the same email, with the owner entering
their chosen password in Payload's native setup/reset screen.

The shared database owns one user set. Approved owners assign administrators and
draft-only editors through Production; credentials are not seeded or copied.
Editor/publisher ownership and recovery-email setup remain in the roadmap.

## Rollback and recovery

- Application rollback (`vercel rollback <deployment-url-or-id>`) requires schema
  compatibility and does not reverse database migrations or restore data. Use a
  reviewed corrective migration or restore plan for schema/data recovery.
- Pause new enquiries by disabling acceptance; retain safe dispatch for accepted
  work. Preserve journals, immutable plans, claims, external receipts and workbooks.
  Never replay acknowledged destinations or fall back to WordPress endpoints.
- Recover worker targets using the last compatible verified immutable URL. Pause
  jobs with `cron.alter_job(job_id, active := false)` when required; preserve Vault.
  Review pending/held mail before switching senders. Never move Production recovery
  to the acceptance-off predecessor that cannot process its CRM tasks.
- A database restore does not restore deleted Blob files. Same-project table copies
  are temporary rollback aids, not independent backups. A copied schema can retain
  dependencies on live sequences; rehearse the exact restore topology/command.
- The shared CMS has a large schema. A custom-format dump can spend several minutes
  assembling metadata before writing data. Keep a private progress log and check
  server activity before treating an initially empty archive as stalled.
- The October 17 CMS checkpoint has 19 applied migrations and retained versions:
  Properties 41, Media 1,079, Posts 62, Pages 3, FAQs 77, amenities 133, Venues 21,
  Site Settings 1. Private backup SHA-256:
  `0bebb8bc08323152062978507754b8d6ffd94bd26e3e0fa8e447e6589c7bbd4d`.
  Verify the actual current ledger/counts before a later change. Announcement-table
  rollback drops their content; preserve it first. The approved October 17 backend
  maintenance exception did not disable release guards or authorize routine direct
  shared publication. [Feedback evidence](research/feedback-2026-10-13/verification.md)
  records its scope.
- Earlier isolated database and independent Media archive restores proved their
  checkpoints, not an ongoing backup service. CMS backup/restore operations,
  automated migration gating, external error monitoring and domain cutover remain
  launch requirements. Enquiry-specific extra services remain explicitly deferred.
- WordPress, legacy rules and old lead workbooks remain unchanged. Retirement,
  historical exports/imports, permission cleanup and deletion require their own
  approved outcome after remaining consumers are inventoried.
