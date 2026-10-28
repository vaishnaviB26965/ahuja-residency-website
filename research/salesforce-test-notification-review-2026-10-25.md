# Salesforce controlled-test notification review — October 25, 2026

## Boundary

Akshay requested an explanation of the proposed controlled test and everyone it
could notify, with everything held in staging and **nothing sent until approval**.
Only visible Setup/Flow Builder metadata was inspected. No Lead record was
opened, queried, submitted, updated or deleted. No flow was run, debugged, saved,
activated or deactivated. The website's CRM delivery remains disabled.

The protected Vercel Preview connection targets the **live app-connect-2215
Salesforce org**. A staging connector name is not a Salesforce sandbox. The
existing [connection evidence](salesforce-connection-preflight-2026-10-22.md)
does not authorize a controlled write or its notifications.

## Owner and immediate notification evidence

The current Flows list still opens active **Lead Auto Owner Assignment V1**,
[`301OW000013WPtuYAG`](https://app-connect-2215.lightning.force.com/builder_platform_interaction/flowBuilder.app?flowId=301OW000013WPtuYAG).
Its decision compares the triggering standard Lead's RecordTypeId:

| Record type | Assignment label | Assigned OwnerId literal |
| --- | --- | --- |
| Apartment Sales `012OW000002LIGvYAO` | Assign Owner - Apartment (Sandeep) | `005OW00000CbwHRYAZ` |
| Hotel Sales `012OW000002LIIXYA4` | Assign Owner - Hotel (Shelly) | `005OW00000CYnHBYA1` |

The literal-to-user-email resolution was not independently inspected. The flow
labels identify Sandeep/Shelly; they are not proof of the effective owner after
every other automation. The earlier [redirect inspection](salesforce-readonly-inspection-2026-10-18.md)
establishes email to the triggering standard Lead owner's Email in each branch.

The current Flows list additionally contains active **Lead - Hotel Sales Record
Type by UTM Campaign** (before-save; last modified October 23) and **Lead -
One-time Hotel Sales Backfill by UTM Campaign** (scheduled; last modified October
21). Their conditions/actions were not inspected. Their presence is another
reason not to infer all live effects from the earlier two-flow inspection.

## Assignment and delayed escalation evidence

Active **Lead Assignment Notification V1**,
[`301OW00000pCG0dYAG`](https://app-connect-2215.lightning.force.com/builder_platform_interaction/flowBuilder.app?flowId=301OW00000pCG0dYAG),
shows an **update-only** trigger on the custom Lead, one entry condition, then
Owner is User? → Set Recipient → Get Notif Type → Notification. Its entry
condition and full recipient/action configuration were not resolved in this
inspection; do not describe it as a confirmed initial-create email.

Active **Lead Escalation Matrix V16**,
[`301OW000012mXWMYA2`](https://app-connect-2215.lightning.force.com/builder_platform_interaction/flowBuilder.app?flowId=301OW000012mXWMYA2),
shows a custom Lead create-or-update trigger. The canvas exposes paths labeled
4, 12 and 24 hours. For each branch inspected, user IDs are added to
`varRecipientids` before a custom notification action, and the same users' Email
fields are added to `varEmailAddresses` before a Send Email action.

| Path label | Hotel recipient collection | Apartment recipient collection |
| --- | --- | --- |
| 4 hours | Users looked up by Username `mamta.pratap@ahujaresidency.com` and `shelly.bhutani@ahujaresidency.com` | User whose ID equals the custom Lead owner's ManagerId |
| 12 hours | Users looked up by Username `rudra.singh@ahujaresidency.com`, `namrata.bhujel@ahujaresidency.com`, `medha.tiwari@ahujaresidency.com` | User looked up by Username `sandeep@ahujaresidency.com` |
| 24 hours | First User with ProfileId `00ef6000001A2JJAA0`, unsorted | First User with that same ProfileId, unsorted |

These are **User lookup criteria**, not verified actual User.Email values or
proof of delivery. In particular, the manager and the unsorted profile match
cannot yet be named reliably. Do not claim the 24-hour branch notifies all admins.

Hotel decisions at all three path labels require custom record type developer
name `Hotel_Sales` AND Lead Status `New`. The inspected four-hour Apartment
decision requires `Apartment_Sales` AND `Not Contacted`; this differs from the
earlier redirect's configured initial status `New`. The twelve-/twenty-four-hour
Apartment outcome conditions were not inspected. The four-hour Hotel email
action resolves Recipient Addresses to `varEmailAddresses`, has empty CC/BCC,
Sender Type `CurrentUser`, and subject `Level 1 Escalation – Lead Pending for 4
Hours`. Other Send Email/custom-notification actions' complete inputs remain
unverified.

The Start menu reports **four scheduled paths**, although only three labeled
paths were visible on the inspected canvas. Exact offsets, time source and the
fourth path were not resolved. These findings establish potential delayed
notifications, not a complete automation audit or a safe test-recipient allowlist.

## Proposed test, not approved or executed

The first CRM write rehearsal would use one plainly marked synthetic Hotel
request and one Apartment request, sequentially, each with a unique saved
reference and controlled contact details. Expected baseline: one standard Lead
per request and one operational custom Lead from the existing redirect, followed
by read-only field/owner verification. Replaying the **same saved submission**
would test the website journal's duplicate guard; it must not issue a new create
or PATCH/upsert. Live timeout/error injection is outside this proposal.

Website staff/guest mail would be excluded from this CRM-only rehearsal; the
plan guard already rejects combining those channels with CRM. Production Sheet
writes, ordinary staff mail, Production deployment and WordPress changes are
outside scope. Existing cloud failure alerts to Reservations are separate and
could still report an incident.

To satisfy full staging isolation, verify a Salesforce sandbox connection and
its email/automation isolation before requesting write approval. If a live-org
test is ever proposed instead, approval must explicitly identify the live org,
record effects, effective recipients including delayed actions, and disposition
of test records. A TEST label does not suppress native Salesforce automation.
Do not assume that editing/closing/deleting records is harmless cleanup: the
standard Lead redirect runs on updates too. Unknown outcomes remain held.

## Subsequent approval for one safe test

Akshay subsequently authorized **one safe Salesforce test**, retaining website
staging and the no-email boundary. This replaces the earlier no-test gate for
that single isolated test only; it does not approve the earlier two-record
proposal, live-org notifications, ongoing CRM delivery or a Production release.

The existing protected Preview's authenticated read-only mapping preflight was
repeated: `ready`, `identityVerified` and `mappingVerified` were true, both record
types were available, API v68.0 matched, and `leadDeliveryEnabled` remained false.
No Lead records were read or written by that check.

After Akshay restored the live browser session, the sandbox inventory still
listed Ahuja and Dev as completed Developer sandboxes. Dev's own Log In link
opened `app-connect-2215--dev.sandbox.my.salesforce.com`, for sandbox org
`00DC4000004sSZh` and username `sohan.sharma@ahujaresidency.com.dev`. Its separate
sign-in is required before inspecting deliverability, automation isolation and
metadata suitability. No sandbox was refreshed, created or reconfigured, and
no test Lead has been submitted at this checkpoint. The live connector and
website delivery gates are unchanged. Authorization for the one safe test remains
pending execution, not consumed by the read-only preflight.

Akshay then asked whether the sandbox was necessary. A fresh read-only inspection
of active Redirect Lead To Custom V29 confirmed creation-or-update triggering,
Condition Requirements `None`, and one record-type condition per branch
(`Hotel_Sales` / `Apartment_Sales`), with no TEST-name or reference exclusion in
those decisions. Each matching path goes directly from custom Lead creation to
its Send Email action. The Hotel action still targets the triggering owner's
Email, with subject `New Website Lead Received` and Sender Type `CurrentUser`.
No flow was run, debugged, saved or changed. No supported per-test no-email
bypass was established; website Preview alone does not isolate this live flow.
The approved single write test therefore remains held until a no-email test
boundary is verified or the notification constraint is explicitly revised and
the concrete live effects are reviewed.

Akshay then allowed one email, but immediately chose to wait for the sandbox
before any write test. No Lead create or email action was performed between
those messages. The authorized scope remains one safe test, with at most one
email; execution is held for verified sandbox access/isolation. Do not interpret
the email allowance as permission for uncontrolled live-org escalations or
ongoing Salesforce-origin notifications. A read-only escalation-flow tab opened for inspection
was closed without running, debugging, saving or changing the flow.

Akshay later separately approved [synthetic website staging email to his Gmail](enquiry-staging-mail-2026-10-25.md).
That website-only verification did not create a Salesforce Lead or execute this
held sandbox test.

## October 27 renewed test request and preflight

After the separate controlled Production Sheets/staff-mail test, Akshay asked
to test Salesforce too. The existing protected Preview's authenticated mapping
preflight passed again: `ready`, `identityVerified` and `mappingVerified` were
true, API v68.0 and both record types matched, and `leadDeliveryEnabled` stayed
false. The 35 targeted connection, mapping, reconciliation, delivery and worker
tests also passed locally. This verifies the live connection and prepared code;
it does not exercise a Lead create or its downstream flows.

Dev still requires its separate sandbox password. Its login was opened with
the existing `sohan.sharma@ahujaresidency.com.dev` username for user handoff.
No Salesforce Lead was created, no Salesforce-origin email was sent, and no
connector, automation, website submission gate or dispatch setting was changed.
Sandbox email isolation remains unverified. The prior sandbox choice is retained
pending sign-in or an explicit revision after reviewing live notification effects.

## October 27 live notification review after restored sign-in

Akshay chose the live org instead of Dev, subject to reviewing notification
effects first, and then explicitly required that existing configuration remain
unchanged. The resumed inspection is read-only. No Lead was created, no email
action was invoked, and no flow, connector, permission or website setting changed.

The active standard-Lead owner assignment still assigns Apartment Sales to
`005OW00000CbwHRYAZ`. Setup's matching User detail resolved that ID to **Sandeep
Kumar**, active, with Email and Username `sandeep@ahujaresidency.com`. His Manager
is Jaideep Ahuja. The active redirect still copies the standard Owner ID to the
custom Lead, assigns custom Apartment record type `012OW000002TzuzYAC` and Lead
Status **New**, then invokes **Send Apartment Lead Email** to the standard
owner's Email. Its CC/BCC are empty, Sender Type is `CurrentUser`, and subject is
`New Website Lead Received`.

A newer active custom-Lead flow, **Lead__c - Notify New Owner by Email V1**,
[`301OW000014Jv4f`](https://app-connect-2215.lightning.force.com/builder_platform_interaction/flowBuilder.app?flowId=301OW000014Jv4f),
was saved October 26. Its create-or-update entry formula is:

```text
AND(OR(ISNEW(), ISCHANGED({!$Record.OwnerId})), LEFT({!$Record.OwnerId}, 3) = "005", {!$Record.OwnerId} <> {!$User.Id})
```

Its immediate **Email New Lead Owner** action targets the custom owner's Email,
with empty CC/BCC and subject input `New Lead Assigned to You: {!$Record.Name}`.
The sender-type control displayed `Select sender type...`; the subject control
displayed resource input mode. These inputs have not been executed or validated
by an actual send. With the approved Sohan connection creating a Sandeep-owned
custom Lead, the visible entry formula is satisfied. There are therefore **two
configured email actions to Sandeep** for a Contact-path test, not evidence that
two emails have been delivered or a guarantee that both actions will succeed.

Flow Trigger Explorer was checked in its Created view for both objects. The
standard Lead has active owner assignment and redirect; its newer owner-email
flow is inactive. The custom Lead has active campaign record-type routing,
escalation and the newer owner-email flow. The older **Lead Assignment
Notification** is absent from Created and remains update-only in the inspected
Updated inventory.

The active UTM routing V6 is on **custom Lead__c**, not standard Lead. Its OR
entry conditions require one of three campaign values:
`Ahuja_Hotel_Ads_Leads_Sept_2026_Forms`, `AR_Banquets_Sept_2026_Lead_Gen`, or
`Karwa_Chauth_2026_Campaign_Lead_Gen`. A test with no UTM campaign does not match
those inspected conditions. The separate scheduled backfill has not been fully
audited; this review is not a claim about every org automation.

The escalation editor lists Run Immediately (End) plus **three** scheduled
paths, at 4, 12 and 24 hours after `Lead__c: Created Date`. This resolves the
earlier Start-summary count of four without establishing an unseen fourth
scheduled action. All three Apartment decision outcomes were inspected and
require `Apartment_Sales` AND Lead Status `Not Contacted`. A newly redirected
Contact test with status `New` does not match them. A later staff status change
could make escalation notifications applicable; a TEST label is not a bypass.

The concrete proposed live rehearsal is one synthetic Contact/Others enquiry,
name beginning `TEST`, a new immutable reference, owner-controlled Gmail and
dummy phone, with no campaign. It would create one standard Lead and the one
custom Lead produced by existing automation, then perform read-only verification.
No extra website email, Sheet write, guest acknowledgement, normal CRM dispatch
or public submission activation is included. No update/delete cleanup is assumed;
the marked records would remain for review. The previous one-email allowance
does not cover the newly discovered second email action, so the write remains
held for explicit approval of those live test effects.

## October 27 approved direct live test — completed

Akshay approved the one live Contact/Others test and up to two native emails to
Sandeep, then explicitly requested a **direct** test with a test description.
No existing configuration was changed. One Save action was performed in the
standard Salesforce Lead form as Sohan, using Apartment Sales, status New, source
Website inquiries, category Others, the owner's Gmail and an all-zero dummy
phone. Name: `TEST Website Enquiry 2026-10-27`.

The save attempt was recorded at `2026-10-28T06:19:05.338Z` (11:19 p.m. PDT,
October 27). Salesforce displayed a successful creation notification and opened
standard Lead [`00QOW00000zcJHp2AM`](https://app-connect-2215.lightning.force.com/lightning/r/Lead/00QOW00000zcJHp2AM/view).
Read-only inspection confirmed Apartment Sales, owner Sandeep Kumar, status New,
source data, category Others and description beginning
`TEST ENQUIRY — NO ACTION REQUIRED.` The description explicitly says this is
synthetic, with no real guest, booking or sales follow-up, and carries reference
`sf-test-f53e2381-f436-45f1-a29a-f48a2ad6582e`. The record page reported no potential
duplicates; no duplicate override, second Save, update, upsert or delete was used.

Global search for the exact synthetic name returned **one standard Lead and one
custom Lead**. The generated operational tracker record is
[`a08OW000016pGA1YAM`](https://app-connect-2215.lightning.force.com/lightning/r/Lead__c/a08OW000016pGA1YAM/view).
Its Details view confirmed Apartment Sales, Sandeep as owner, New status, Company,
dummy Mobile, controlled Email and the full test Description copied into Comments,
including the same reference. Both marked records remain for review. Existing
saved lists were only viewed/searched: All is filtered to Contact in Future,
Apartment Leads to Avinash, and All Leads to a specific account; none was edited
or used as evidence that the generated record was missing.

This passed the **direct Salesforce UI → standard Lead → native custom tracker**
rehearsal for one Contact enquiry. It did not exercise the website's Salesforce
POST transport, its durable delivery journal/replay handling, other form mappings,
or Salesforce notification inbox delivery. Native owner emails were authorized
but Sandeep's inbox was not accessed, so actual receipt/count is unverified.
A read-only CLI credential attempt for bounded custom-record verification was
denied without granting or changing access; verification used the authenticated
Salesforce browser instead.

Website runtime CRM remains null, public main-site submissions remain off, and
no app staff/guest mail or Sheet row was created for this direct test. No flow,
schema, permission, connector, credential policy, owner rule, environment variable
or deployment was changed. No further test is implied by this approval.

Akshay then clarified that he needed the test **through the website**, and
authorized enabling that connection for the test. That subsequent, separately
bounded [website rehearsal passed](salesforce-website-test-2026-10-27.md), with a
new `enq-` reference and one new standard/custom pair. Keep these two test
enquiries distinct when reconciling the live org.
