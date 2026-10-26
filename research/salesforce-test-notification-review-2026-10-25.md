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
