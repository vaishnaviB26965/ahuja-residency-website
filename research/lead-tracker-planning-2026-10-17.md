# Lead tracker planning evidence — October 17, 2026

Read-only discovery for the replacement website enquiry tracker. No guest rows,
credentials or exports were opened; no workbook, permission, WordPress setting,
cloud resource or enquiry delivery was changed. The implementation plan belongs
to [ROADMAP.md](../ROADMAP.md#enquiry-activation-checklist), not this dated record.

## Business direction

The October 8 **Call with Diya** report shared by Priya Mehra through Read AI
explicitly assigns creation of a new Google Sheet for the new website to Diya.
It describes the existing manual tracker as temporary, Salesforce as the intended
system of record, required Salesforce/Microsoft 365 access from Sohan, restricted
access to the automated lead tracker, and continued agency copies on enquiry mail.
[Email source](https://mail.google.com/mail/u/0/#all/1a11a0588ff47d96).
An October 9 Read AI email is a reminder to view that same report, not a newly
created tracker or an integration credential delivery.

Available Granola meeting notes also describe a new backend-writable tracker and
eventual Salesforce-only lead handling:
[integration meeting](https://notes.granola.ai/d/f2401d9f-a4f0-48da-b0be-5a79664a4acd),
[October 13 review](https://notes.granola.ai/d/0749425f-d503-4e82-96ef-bb1eb4f2184b).
The first note is titled October 7 by Granola, while the emailed report labels the
call October 8. Full transcripts were unavailable under the connected Granola
plan; do not present these summaries as verbatim transcript verification.
The user-pasted September 29 **Pipeline development update** is unrelated AI/ML
work and supplies no Ahuja enquiry requirements.

On October 17 Akshay confirmed that a new tracker should replace the dependence
on access to legacy worksheets and assigned responsibility for its creation,
sharing, permissions and application integration. The requested deliverable in
this pass is a thorough plan; no live activation is implied by this evidence.
Akshay subsequently confirmed that WordPress must remain read-only and that the
work concerns the new website. Legacy findings inform the replacement; they do
not authorize fixes, saves, test submissions or permission changes in WordPress.

## Live Google metadata and headers

The connected Drive account is Akshay's personal Google account. `list_drives`
returned no accessible Shared Drives. This establishes this connection's current
view, not that Ahuja has no Google Workspace or Shared Drive.

The existing [AR - Automated Lead Tracker](https://docs.google.com/spreadsheets/d/1ZHefee_9ggyOffpnSe_kYLhdNIrBmbGcmf1XyDzarC8/edit)
has **26 tabs**, locale `en_GB`, time zone `Asia/Calcutta`. Metadata and row 1 of
the nine documented WordPress-targeted tabs were read. No guest row was read.
File metadata did not expose a permission roster/verified visibility and reported
`current_user_can_share: false`; no current owner or public/private state can be
inferred from that partial response.

| Documented website destination | Tab ID | Additional manual columns visible in row 1 |
| --- | ---: | --- |
| Hotels Enquiries | 651715201 | Remarks - Status; Booking Value; Remarks/Source |
| Service Apartments Enquiries | 386089327 | Status; Booking Value; Remarks/Source |
| Banquet Enquiries | 816057040 | Status; Booking Value |
| Restaurant Enquiries | 234681113 | 1st Attempt; 2nd Attempt; 3rd attempt; STATUS |
| Contact Us Enquiries | 659348363 | Status |
| Partner With Us Enquiries | 12253718 | Status |
| Managed Housing Enquiries | 146539346 | Status |
| Banquets and Lawns Page | 931153094 | Status; 2nd Attempt; unlabeled column; Final status |
| Copy of Contact Us Enquiries (hidden) | 180584958 | Status; automated source/campaign columns also present |

Hotels and Apartments now show `Date` in column A, unlike the September 27
observations; Banquet column A remains blank. The old workbook also contains a
Summary, Meta/manual lead tabs, F&B mail queries, campaign/event tabs and
property-specific forms. These are not established consumers of the rebuilt
website and must not be silently migrated, replaced or disabled.

## Code and WordPress inspection boundary

- The [September 26 routing audit](wordpress-enquiry-routing-2026-09-26.md) and
  [functionality audit](wordpress-functionality-audit-2026-09-26.md) document eight
  main forms, nine Sheets rules, eight Salesforce rules, staff/guest mail and entry
  storage. The extra Contact worksheet is a second destination for the same form.
- `src/enquiries/observed-sheet-rows.ts` still embeds legacy tab IDs/titles and
  column order. `delivery-plan.ts` selects those rows by ID, although the target
  spreadsheet ID itself is supplied by routing. This needs replacement for fresh
  tabs, not just a different spreadsheet ID.
- The existing clients/processor have no public submission caller, credential
  acquisition, production journal or retry scheduler. `vercel.json` contains only
  the function region; there is no configured scheduled worker.
- The apartment UI submits `moveIn`, while its validator expects `checkIn`.
  Contact UI uses `queryType`, while its validator expects `service`.
- New Managed Housing uses eleven fields, hyphenated name/email identifiers,
  optional phone and different duration values; current validation assumes the
  old name/email/required-phone/service/message shape. These are integration
  mismatches, not business approval to change the visible requirements.
- Local dining/events flows currently use telephone/Contact handoffs rather than
  implemented restaurant, banquet and campaign forms. `/banquets-and-lawns/`
  redirects to `/banquets/`; its distinct legacy form cannot be assumed migrated.
- A fresh browser visit to `https://ahujaresidences.com/wp-admin/` returned the
  site's `/404/` page initially. Akshay then opened an authenticated session;
  the read-only follow-up below supersedes that access limitation.

## Authenticated WordPress follow-up

The supplied admin session was used only to view configuration. No settings,
forms, rules, permissions or content were saved, and no enquiry was submitted.
All eight main forms' Form, Mail and Additional Settings panels, all 17 AFI rules,
the two extra form definitions, SMTP connection status and the restaurant/banquet
popup bindings were inspected. Guest records were not opened or exported.

- The ten CF7 definitions comprise the eight main contracts plus Book a table
  `24390` and Contact Us Form_copy `27639`. All nine Sheets rules and eight
  Salesforce rules are enabled. The nine Sheets destinations still point to the
  existing automated tracker and the tab IDs listed above.
- AFI rule `11`, despite its copy-related title, uses the main Contact form
  `26668` and writes its second row to hidden tab `180584958`. It also maps two
  campaign-tracker values to source/campaign. Neither extra CF7 definition has
  an AFI rule. The replacement can store attribution in the single Contact row.
- The eight main form fields still match the September baseline and include five
  hidden UTM fields. No main form contains an acceptance checkbox. Both housing
  forms require name, email, phone and service, with optional message; the new
  website's redesigned housing fields still require their own explicit mapping.
- All eight main guest acknowledgement emails are enabled. Their Additional
  Settings panels are empty. The banquet campaign's staff email still references
  absent `location`, `no-of-attendees` and `type-of-event` tags, while the actual
  campaign fields use `banquets-location` and `types-of-events`. Correct the new
  app's email template; no WordPress edit is part of this work.

The current staff routing is:

| Form(s) | To | CC |
| --- | --- | --- |
| Hotel; Contact | reservations@ahujaresidency.com | namrata.bhujel@ahujaresidency.com; sem@digitactix.com; seo@digitactix.com |
| Apartments | sandeep@ahujaresidency.com; namrata.bhujel@ahujaresidency.com | reservations@ahujaresidency.com; sem@digitactix.com; seo@digitactix.com |
| Managed Housing | sandeep@ahujaresidency.com; namrata.bhujel@ahujaresidency.com | sem@digitactix.com; seo@digitactix.com |
| Partner | medha.tiwari@ahujaresidency.com | namrata.bhujel@ahujaresidency.com; sem@digitactix.com; seo@digitactix.com |
| Restaurant | jai.nautiyal@ahujaresidency.com | namrata.bhujel@ahujaresidency.com; sem@digitactix.com; seo@digitactix.com |
| Both Banquet forms | jai.nautiyal@ahujaresidency.com | rudra.singh@ahujaresidency.com; namrata.bhujel@ahujaresidency.com; sem@digitactix.com; seo@digitactix.com |

Medha replaces Jaideep as the observed partnership mail recipient; the new
Partnerships workbook's proposed operational access now includes her. Staff mail
uses the guest as Reply-To. Legacy guest acknowledgement Reply-To/CC varies by
form and includes operational and some agency addresses; the proposed new-site
guest-only acknowledgement is a deliberate change requiring operations agreement.

Salesforce rules `13`–`20` map the eight main forms. Current owners are Shelly
Bhutani for Banquet, Hotel and Managed Housing; Sandeep Kumar for Contact, Partner
and Apartments; Jai Nautiyal for the campaign; Restaurant has no selected owner.
Contact, Partner and Apartments use record type `012OW000002LIGvYAO`; the others
use `012OW000002LIIXYA4`. Last name maps from `full-name`, and Company from the site
title. Apartment Duration has no mapping. Email/Phone values were redacted by the
browser tool, so this inspection cannot validate them. An existing custom field
labeled External Record ID is visible but does not establish unique/upsert
semantics; those need Salesforce administrator confirmation for the new app.

WP Mail SMTP shows a connected Microsoft 365 account for
reservations@ahujaresidency.com, forced From Email enabled and no backup provider.
This does not grant the new application any Microsoft 365 authorization. No
credential values were extracted.

The published Restaurant Booking popup `28355` references the main Restaurant
Form `26585`; Banquet Booking popup `28337` references main Banquet form `23418`.
Book a table has an optional email, required guest count and two reported
configuration errors; its mail routes to a personal address and has no guest
acknowledgement. Contact Us Form_copy has a guest acknowledgement and different
staff routing. Neither is presumed a required new-site journey. Built-in Pages
searches for their shortcode hashes returned no pages, but do not search every
Elementor/template reference and cannot prove they are unused. Dashboard aggregate
entry counts were zero for both; no entry was opened, and zero is not proof of
non-use.

Success actions were rechecked for Banquet, campaign, Contact, Hotel and the extra
Contact copy: each selects ThankYou page `19485`, with external URL, new tab and
form-field query forwarding disabled. Other forms' success actions and storage,
custom scripts and all public consumers were not re-audited in this follow-up.
Those legacy checks do not block planning the new site's server-confirmed receipt.

## Provider constraints checked

- [Google sheet/range protection](https://support.google.com/docs/answer/1218656?hl=en)
  protects editing, not confidential visibility; hidden tabs are not an access boundary.
- [Google ownership transfers](https://support.google.com/drive/answer/2494892?hl=en)
  cannot transfer a personally owned file directly to a work/school account.
  [Service accounts](https://developers.google.com/workspace/drive/api/guides/handle-errors#storagequotaexceeded)
  cannot own files; provision in company-controlled storage using an authorized owner.
- [Vercel Google federation](https://vercel.com/docs/oidc/gcp) supports exchanging
  Vercel identity for short-lived Google credentials. Actual Sheets-scoped service
  account impersonation and the file ACL must be tested, not inferred from a
  successful Google Cloud example.
- [Sheets scopes](https://developers.google.com/workspace/sheets/api/scopes)
  apply to a spreadsheet, not a tab; file sharing is a separate authorization control.
  [Sheets quotas](https://developers.google.com/workspace/sheets/api/limits)
  require bounded requests and backoff for confirmed quota rejection.
- [Vercel scheduled execution](https://vercel.com/docs/cron-jobs/usage-and-pricing)
  has plan-dependent frequency: daily on Hobby, minute-level on Pro/Enterprise.
  The project's actual plan was not verified in this pass.

## Authorized provisioning after the read-only discovery

Akshay then authorized starting the setup and explicitly chose
akshaypatel.y@gmail.com for the production files as well as TEST. That direction
supersedes the earlier proposed company-owned storage prerequisite; it does not
establish that this Gmail address belongs to an Ahuja Workspace domain. The
[provisioning manifest](lead-tracker-provisioning-2026-10-17.json) records the five
created native Google Sheets files and all 21 tabs. WordPress remained untouched.

Local workbook templates were authored with the bundled spreadsheet tooling and
imported as native Sheets. The new src/enquiries/tracker-schema.ts contract owns
the ordered headers, groups and follow-up options. Native readback verified all
production headers and empty tables; TEST contains nine clearly synthetic rows,
including both Housing versions. Native column types/dropdowns and whole-sheet
protections preserve the eight editable follow-up columns. The app has no runtime
identity or connection to these files yet.

Actual grants: Akshay owns all files; Jaideep is Viewer on Reservations, Corporate
Housing and Dining and Events, and Editor on Partnerships. The other requested
company addresses lack associated Google accounts. Google's alternative invitation
flow states that anyone holding the invitation can access without signing in;
the pending invitations were cancelled without completing that grant. Google-enabled
identities are required for the planned named-person access. The attempted TEST
Editor grant to diyais@stanford.edu was rejected by automatic approval review for
missing explicit authorization of that specific external recipient/scope. It was
not bypassed, and confirmation was requested. Akshay subsequently explicitly
approved diyais@stanford.edu as TEST Editor. The grant succeeded and Drive
readback verified that exact address with the writer role. TEST remains restricted
to Akshay and Diya; existing source protections and production grants are unchanged.

Native verification confirmed live summary updates after status changes, staff
notes surviving a synthetic append, leading-zero phone preservation and literal
handling of formula-looking text. Temporary test changes were restored to the
original nine fixtures. appendCells did not automatically expand the native table;
an explicit updateTable range extension was tested successfully. Runtime integration
must maintain coverage without repeating an accepted append, and must still test
the actual values.append transport with its own identity. These checks establish
workbook behavior, not end-to-end website, CRM or email delivery.

Machine dates/timestamps use explicit ISO string cells and TEXT table columns,
preserving the planned RAW append representation without automatic locale
conversion. Editable staff contact dates remain native DATE_TIME columns. All
21 tabs were reviewed in Google Sheets, including a native follow-up dropdown;
headers, fixture values and summary totals were read back. Editor resharing was
disabled on all five files. No second-user login/denial test was possible in this
owner session. The header contract passes targeted lint and full TypeScript checks;
the public submission/delivery flow remains disabled and untested with real providers.

## Google Cloud and connection-code follow-up

Akshay explicitly authorized proceeding with Cloud setup in the selected Google
account. Created the dedicated **Ahuja Website Leads** project,
`ahuja-website-leads` / `235288499709`, under the visibly verified
akshaypatel.y@gmail.com session. Sheets, IAM Service Account Credentials and
Security Token Service APIs were enabled and their Enabled state verified. No billing activation or
permanent credential was created. Existing unrelated Cloud projects were not changed.
The IAM service page and dashboard returned a console loading error. The
notifications panel subsequently confirmed successful green-check enable-service
receipts for IAM, STS, IAM Credentials and Sheets, plus successful project creation.
The IAM API enable operation is therefore verified from its receipt, despite the
dashboard rendering issue. The success receipts were captured together.

Vercel project metadata confirms team issuer mode. The official Vercel OIDC SDK
successfully acquired an actual Development token with the expected issuer,
provider-specific audience, immutable team/project IDs and Development subject.
Only those non-secret claims were retained; token contents were neither printed
nor saved. This verifies the Vercel half, not Google's exchange or file permissions.

Automatic approval review rejected submission of the prepared TEST service account
because creating a persistent service identity needs specific action-time
confirmation. The form was left prepared, and a single confirmation request
specified both service accounts, exact Vercel project/environment trust and
TEST-only/four-production-only Editor grants including protected source columns.
No workaround was used. Google identity creation, trust and file access remain
pending that answer, with exact planned coordinates recorded in the manifest.

Implemented federation token acquisition, new file/tab/table routing and all eight
current validated row mappings. Removed the old runtime tab mappings and replaced
their tests with the new schema coverage. Layout preflight refuses drift before
append; reference lookup exposes reconciliation evidence; table-range maintenance
can recover without resending an accepted row. The future durable worker must
serialize writes/maintenance per workbook and retain maintenance-pending state.
The redesigned eleven-field Housing variant still needs validator/UI work before
activation. No public endpoint, journal, scheduler, mail or CRM activation was added.

Added a TEST-only live check in `scripts/verify-google-trackers.ts`: schema checks
for all eight tabs, denial of all production files, and an optional synthetic RAW
append/readback/table update. It has not run against Google because the website
identity and ACL do not yet exist. Local checks are recorded in the final handoff;
they do not establish an end-to-end Google connection.

Verification after this connection-code slice: all 214 Node tests passed,
full TypeScript checking passed, targeted enquiry/live-check ESLint passed, and
`git diff --check` passed. No build, deployment, live provider write, commit or
WordPress mutation occurred. Existing unrelated worktree edits were preserved.

## Approved Cloud execution and live TEST result

Akshay answered the exact access request with **“Approve this exact setup”**.
Created `ahuja-sheets-test@ahuja-website-leads.iam.gserviceaccount.com` and
`ahuja-sheets-prod@ahuja-website-leads.iam.gserviceaccount.com`, both Enabled with
no permanent keys and no project-wide Editor/Owner role. The configured
`vercel-ahuja` pool / `vercel` OIDC provider checks the immutable Vercel team and
project IDs plus the explicit environment allowlist. Service-account IAM readback
verified exact Development/Preview subjects on TEST and the exact Production
subject on production, all using `roles/iam.workloadIdentityUser`.

Drive readback verified TEST Writer on TEST only and production Writer on the
four production files only. All sixteen enquiry-sheet source protections now
allow the corresponding app identity; eight staff columns remain unprotected,
Overview stays owner-only, and editor resharing remains disabled. Updating the
whole `editors` field worked; a narrower `editors.users` field mask had returned
success without persisting the new member, so effective protection readback was
required. Human grants remain as recorded above; missing Google-enabled staff
identities are still pending.

The Console intermittently showed missing pool/provider listings even after
creation. Actual Google STS exchange and service-account impersonation establish
the working connection. The live check exposed a token-format correction:
Google's [STS audience](https://docs.cloud.google.com/iam/docs/reference/sts/rest/v1/TopLevel/token)
uses the `//iam.googleapis.com/…` full resource name, while the Vercel OIDC token
uses the provider's accepted `https://iam.googleapis.com/…` audience. The code and
regression check now distinguish these values.

Ran the authorized Node 24 application check with `--append-test` once. It passed:

- Real Vercel Development OIDC → STS → TEST service-account impersonation with
  the Sheets scope; all eight TEST header/table contracts matched.
- TEST identity denied all four production files (403/404), and Development
  denied impersonation of the production identity (Google IAM 403).
- Exactly one synthetic Contact row accepted at `'Contact Us Enquiries'!A3:AF3`,
  reference `test-app-4d6d2e61-afe4-4f93-8795-5ef773885f7a`.
- Exact values read back, including phone `00123456789`, ISO timestamps and
  `=SYNTHETIC APP VERIFICATION` stored as a string rather than a formula.
- Native Contact table expanded to A1:AF3. A separate application reference lookup
  found the receipt exactly once at row 3. Owner readback confirmed the Overview
  total increased from nine fixtures to ten synthetic rows.

The synthetic row is retained as a receipt; no further write is needed to repeat
the verification. Native Overview connection labels now distinguish the passed
TEST check / configured production access from inactive public forms. There were
no production lead writes, mail/CRM sends, guest submissions, deployments or
WordPress changes. Production runtime execution and complete public submission /
journal / worker delivery remain activation work in the canonical roadmap. No
additional Google secret or environment variable is needed for the fixed trust
coordinates; the future server must select its verified deployment environment.

Akshay then directed using available staff identities and recording missing ones
as a todo. Targeted Google Contacts searches for Sohan Sharma, Namrata Bhujel,
Sandeep Kumar, Jai Nautiyal and Medha Tiwari returned no saved contacts. Recent
website correspondence confirmed the already recorded company addresses without
establishing a new Google-enabled login for those recipients. Existing verified
grants stay in place; the remaining named roles are an explicit open sharing todo
in ROADMAP.md, without blocking completed Google connection work.

Final verification after live corrections: all 214 Node tests, full TypeScript
checking and targeted enquiry/live-check ESLint passed. Native status-cell
readback passed for all five files. No app build or deployment was needed for
this inactive server integration slice.

## Website wiring and Salesforce clarification

Akshay requested connecting the website and asked whether Salesforce belongs in
the flow. The meeting direction above and eight enabled legacy rules establish
that it does. Akshay confirmed Salesforce access is still pending and expected
soon. The live plan retains Salesforce; the synthetic rehearsal does not send
CRM records or mail while those authorizations are missing.

Connected the existing Contact, hotel, apartment, Partner and both Housing forms
to the website API with localized receipt/error states, stable attempt keys and
disabled controls during/after accepted submission. Normalized moveIn/queryType
and the redesigned name/email/start/units fields. The expanded Housing variant
has independent city/duration validation and preserves optional phone/area/note.
No new dining, banquet or campaign UI was invented.

Implemented durable acceptance and worker claims in a separate local PostgreSQL
database, without Payload migrations or CMS writes. The journal retains exact
immutable plan fingerprints, rejects changed idempotency payloads, commits claims
before provider I/O, blocks interrupted/unknown writes and maintains accepted
Sheet tables separately. PostgreSQL JSON (rather than JSONB) preserves object
order required by the existing plan fingerprint. Transaction-scoped worker locks
serialize batches while claims and receipts commit on separate connections.
The explicit local database regression passed duplicate races, restart behavior,
worker overlap denial, interrupted claims, maintenance recovery and expiry:
expired unresolved records remain; completed expired payloads are removed.

Current runtime activation is deliberately **local synthetic TEST only**. The
two operation flags default off and remain independent. Hosted environments,
Production and non-local/non-rehearsal databases cannot activate it. Only TEST
names, example.invalid addresses and synthetic acknowledgements are accepted;
there is no attribution collection by default. The worker bearer secret is only
in private temporary configuration. No scheduled job or monitoring was enabled.

Six actual browser submissions completed API → local journal → authenticated
manual worker → Google TEST → exact readback. Their receipts are in the manifest:

| Form | TEST accepted range |
| --- | --- |
| Contact, new design | Contact Us Enquiries!A4:AF4 |
| Hotel, new design | Hotels Enquiries!A3:AI3 |
| Apartment, current design | Service Apartments Enquiries!A3:AG3 |
| Housing, Japanese new design with blank phone | Managed Housing Enquiries!A4:AM4 |
| Partner, current design | Partner With Us Enquiries!A3:AF3 |
| Housing, current design with blank optional message | Managed Housing Enquiries!A5:AM5 |

Every reference appeared exactly once. Verified trusted published property IDs /
names, canonical source URLs, dates/counts/duration, service selections, leading
zeros, Japanese characters and all expanded Housing fields. Repeating the worker
with completed tasks processed zero records. Owner readback confirmed sixteen
synthetic rows in TEST; the four production files remain empty. The local CMS
target was verified as 127.0.0.1:5433 with no Blob write token or local publication
flag. WordPress and hosted environments remained unchanged.

The production build required the existing local CMS configuration explicitly;
default Production configuration omitted DATABASE_URL. Thirteen prerender workers
then exhausted local PostgreSQL capacity. Using the installed Next.js worker
setting `CIRCLE_NODE_TOTAL=2` completed the build with local read-only CMS access;
no application change to unrelated CMS pooling was needed. Hosted database roles,
Salesforce/Microsoft 365 auth/mappings, notice/retention, scheduling, alerting and
the complete live acceptance/release matrix remain in ROADMAP.md / DEPLOYMENT.md.

Final website-wiring checks: 220 regular Node tests passed; the one database test
was skipped in the default suite and passed separately against the explicit local
rehearsal database. Production build, TypeScript, targeted ESLint, locale/route
audits and `git diff --check` passed. Final worker checks rejected missing bearer
auth and processed zero already-completed records. All changes remain uncommitted.

## October 18 Salesforce follow-up

The authenticated desktop Salesforce session is now available. Akshay explicitly
restricted it to read-only; browser access does not authorize website OAuth setup
or CRM tests. The [separate October 18 metadata inspection](salesforce-readonly-inspection-2026-10-18.md)
records the standard/custom Lead bridge, active owner/redirect/notification flows,
verified record types and field constraints, and duplicate/date/length risks.
Current implementation follow-ups are in the ROADMAP enquiry checklist; no
Salesforce, WordPress or hosted configuration was changed by that inspection.

## October 18 website connection follow-up

Akshay then authorized finishing the website/Sheets connection while keeping
Salesforce read-only. This supersedes the earlier combined-flow activation scope
for the current slice: runtime delivery is explicitly Sheets only, with mail/CRM
disconnected. [October 18 connection evidence](website-sheets-connection-2026-10-18.md)
records hosted preparation, existing-account access and database isolation audit,
two additional exact browser-to-TEST receipts and final checks. It does not
activate hosted acceptance or authorize new billing. Current procedures and
remaining gates remain in DEPLOYMENT.md / ROADMAP.md.


The [October 18 hosted hookup](website-sheets-connection-2026-10-18.md#hosted-supabase-hookup-and-recovery)
records the later completed Supabase Free provisioning, environment isolation,
protected TEST/staged Production delivery and automatic recovery. Its current
operational contract belongs to [DEPLOYMENT.md](../DEPLOYMENT.md#enquiry-delivery-boundary).
## Existing sharing and Google identity follow-up

On October 18 Akshay asked to inspect the existing Sheets for alternate staff
Google accounts and noted that staff use Outlook and already accessed the old
files. This follow-up supersedes the earlier inference that a rejected grant to
a company address establishes that the person has no Google account.

Read-only Drive metadata/search and the Google Drive sharing panel established:

- **AR - Automated Lead Tracker**
  (`1ZHefee_9ggyOffpnSe_kYLhdNIrBmbGcmf1XyDzarC8`): Drive's owner display is
  `vaishnavi@digitactix.com`. Its sharing panel says **Anyone on the internet
  with the link can view**. Akshay cannot manage sharing and the viewer-facing
  panel does not expose the individual permission roster. Thus link-based viewing
  does not establish a named Google identity for any staff member or editing rights.
- **Ahuja Residences Demo Website Feedback**
  (`1xkNLxPJpgDc476qDUIRtj90cWPHbTr-F3qXCybirASI`): Drive metadata exposes an
  `anyone` / `writer` grant. Its owner is `residencesahuja@gmail.com`; named
  editors include `arplggn112@gmail.com`, `diyaahuja21@gmail.com` and Akshay's
  Gmail. This is the website-feedback workbook, not a new lead tracker.
- The Google sharing-invitation email `1a13894f4883be82` identifies
  **diya ahuja (diyaahuja21@gmail.com)** as the feedback Sheet's inviter.
  Existing approved Diya TEST access via Stanford remains unchanged.
- Available feedback revision attribution contains `residencesahuja@gmail.com`
  and Akshay; available comment metadata produced no additional author identity.
  Targeted correspondence and Contacts searches did not associate
  `residencesahuja@gmail.com` or `arplggn112@gmail.com` with Sohan, Namrata,
  Sandeep, Jai, Medha or a verified reservations group. These remain observed
  company-account candidates, not approved named staff identities.
- No separate Ahuja manual tracker was identified in the accessible Drive results.
  This is not evidence that one does not exist elsewhere or under another name.

No guest rows, exported snapshots, credentials or WordPress/Salesforce data were
opened for this check. No permission, invitation or sharing state was changed.
The new five lead files remain Restricted. Do not copy legacy link-wide sharing
onto new lead trackers merely because staff could previously open the old files.

Google documents that [non-Gmail addresses can be Google accounts](https://support.google.com/accounts/answer/27441).
Its separate [verified visitor sharing](https://support.google.com/drive/answer/9195194)
requires an enabled organization policy and email/PIN verification; it must not
be confused with an unsigned invitation link or assumed available from the
personal account that currently owns the new lead files.


A final fresh permissions-metadata read of all five new lead workbooks found no anyone or whole-domain grant. Restricted sharing remains intact; no access was broadened during the discovery. Documentation content/link review and git diff checks passed.

### Company-address invitation follow-up

Akshay subsequently asked to add the known company addresses and provide a
copyable access summary asking whether anyone was missed. On October 18, Drive
permissions readback verified Corporate Housing Editor grants for
`sandeep@ahujaresidency.com`, `sohan.sharma@ahujaresidency.com` and
`namrata.bhujel@ahujaresidency.com`. The file still has Restricted general access;
this readback establishes saved grants, not successful recipient sign-in or a
Google account associated with each address. Existing source protections remain
unchanged; Sohan has not been added to their editor allowlists.

The connector's non-notifying grant still fails for Namrata on Reservations with
Google's explicit requirement to check **Notify people**. The browser can prepare
the notified invitations, but its final **Share to non-Google account?** dialog
warns that anyone holding those invitations can access without signing in. This
is distinct from making the file public and from email/PIN-verified visitor
sharing. A single batched action-time confirmation is pending for the nine
remaining Editor grants: Sohan and Namrata on Reservations, Dining and Events and
Partnerships; the reservations mailbox on Reservations; Jai on Dining and Events;
and Medha on Partnerships. Do not treat prepared invitations as saved grants.

Akshay then explicitly answered **Approve these invitations despite the
forwarding risk**. The remaining nine invitations were completed with **Notify
people** enabled and Google's **Share anyway** confirmation accepted. Fresh Drive
metadata readback verified all twelve staff Editor grants, the preserved
Jaideep/Diya/service-account roles and owner, and no `anyone` or `domain` grants
on any of the five files. The earlier pending sharing status is resolved; this
does not verify recipient acceptance or actual access from their mailboxes.
No source protection allowlist, WordPress, Salesforce, application runtime,
public release flag or email transport was changed. The requested access-summary
message is prepared for Akshay to copy; it is not sent to staff by this workflow.
