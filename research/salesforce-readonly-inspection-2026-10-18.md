# Salesforce inspection — October 18, 2026

## Authority and evidence boundary

Akshay opened the authenticated Salesforce session in desktop Chrome and then
explicitly restricted Salesforce to **read-only**. This restriction supersedes
the earlier general integration request: no Salesforce records, settings, flows,
apps, credentials, grants or test submissions may be created or changed under
this inspection. WordPress also remains read-only. Local planning can continue;
the website's current synthetic Sheets rehearsal remains separate.

Evidence below comes from visible Salesforce Setup metadata and active Flow
Builder configuration in `app-connect-2215`, not an authenticated REST API test.
No guest record was deliberately opened, queried or exported. No flow was run,
debugged, saved, activated or deactivated. Existing OAuth secrets/session cookies
were not retrieved. A browser login does not authorize the deployed application.

## Lead ingress and operational tracker

The Ahuja Service Apartment app's Leads navigation opens `Lead__c`, a custom
object. Object Manager contains both that object (`01IOW000001J4XE`) and the
standard `Lead` object. Do not switch the website transport to `Lead__c` merely
because the sales app displays it.

The standard object's two active record types match the previously inspected
WordPress AFI rules exactly:

| Standard Lead record type | ID | Legacy forms selecting it |
| --- | --- | --- |
| Apartment Sales | `012OW000002LIGvYAO` | Contact, Partner, Apartments |
| Hotel Sales | `012OW000002LIIXYA4` | Hotel, Managed Housing, Restaurant, Banquet, campaign |

This verifies record-type identity, not current business approval of every legacy
form/category choice. In particular, expanded Company Housing deserves a fresh
business routing decision.

Standard Lead Flow Triggers shows these active flows:

| Flow | Version / visible last save | Behavior inspected |
| --- | --- | --- |
| Lead Auto Owner Assignment | V1, October 15, 2026; `301OW000013WPtuYAG` | Before-save, creation only; decision labels Apartment Sales / Hotel Sales and assignments labeled Sandeep / Shelly. Exact assignment expressions and entry conditions were not fully available in the detail view. |
| Redirect Lead To Custom | V29, October 9, 2026; `301OW0000132Vn6YAE` | After-save, creation **or update**, entry-condition requirements **None**; Hotel and Apartment branches each create a custom Lead and then invoke an email action. |

Read-only source views:
[record types](https://app-connect-2215.my.salesforce-setup.com/lightning/setup/ObjectManager/Lead/RecordTypes/012OW000002LIGvYAO/view),
[owner flow](https://app-connect-2215.lightning.force.com/builder_platform_interaction/flowBuilder.app?flowId=301OW000013WPtuYAG),
[redirect flow](https://app-connect-2215.lightning.force.com/builder_platform_interaction/flowBuilder.app?flowId=301OW0000132Vn6YAE).

The standard object's Apex Triggers list showed zero items. This is not an audit
of every possible org automation or managed package.

Custom Lead Flow Triggers additionally shows active **Lead Assignment
Notification** and **Lead Escalation Matrix**; Existing Account Auto populate on
Lead and Lead Convert Flow were inactive. Their complete conditions, recipients
and actions remain unverified. No live test is safe to infer from a TEST label.

## Redirect mappings actually visible

Both Create Records elements have **Check for Matching Records disabled**. The
following are configured mappings, not proof of historical delivery:

| Standard Lead source | Hotel custom Lead destination | Apartment custom Lead destination |
| --- | --- | --- |
| Description | Comments | Comments |
| Company | Company | Company |
| Email | Email | Email |
| Phone | Mobile | Mobile |
| Last Name | Last Name and Lead Name | Full Name, Last Name and Lead Name |
| Owner ID | Owner ID | Owner ID |
| Check-in Date | Check-in Date | **Event Date** |
| Check-out Date | Check-Out Date | No corresponding assignment visible |
| Hotel URL | Hotel | Apartment |
| Hotels text | Hotels | No corresponding assignment visible |
| Booking Date | Follow up Date | No corresponding assignment visible |
| Duration | No corresponding assignment visible | Duration |
| Type | No corresponding assignment visible | Property Type |
| No of Adult / No of Child / Number of Attendees | Corresponding fields | No corresponding assignments visible |
| Five UTM fields | Corresponding UTM fields | Corresponding UTM fields |

Both branches set Lead Source to **Website** and Lead Status to **New**. The
Hotel branch assigns custom record type `012OW000002Tzv0YAC`. Do not confuse it
with standard Hotel Sales `012OW000002LIIXYA4`. The Apartment custom record-type
literal was not captured; it must not be guessed.

The inspected field assignments do not carry a stable new-website reference,
form/version, locale or notice acknowledgement as dedicated custom fields.
Preserve the complete enquiry and reference in the journal and Sheet. A proposed
Description summary can carry the full request through the existing Comments
mapping, subject to approval and validation; it does not establish a unique key
or replace structured reporting fields.

## Verified field metadata and constraints

| Object | Label / API name | Visible definition |
| --- | --- | --- |
| Lead | Email / `Email` | Email |
| Lead | Last Name / `LastName` | Text(80) |
| Lead | Phone / `Phone`, Mobile / `MobilePhone` | Phone; the redirect reads Phone |
| Lead | Company / `Company` | Text(255) |
| Lead | Description / `Description` | Long Text Area(32000) |
| Lead | Check-in / `Check_in_Date__c` | Date |
| Lead | Check-out / `Check_out_Date__c` | Date |
| Lead | Booking Date / `Booking_Date__c` | Date |
| Lead | Duration / `Duration__c` | Picklist; actual allowed values/record-type restrictions still need verification |
| Lead | Banquets Location / `Banquets_Location__c` | Picklist |
| Lead | Event Date / `Event_Date__c` | Date |
| Lead | Event Type / `Event_Type__c` | Text Area(255) |
| Lead | Event Type / `Event_Type_Banquet__c` | Picklist; distinct from the text field |
| Lead | Full Name / `Full_Name__c` | Text(40) in the browser inventory; not exposed by the October 24 Sohan API describe, so not an approved ingress field |
| Lead | Hotel / `Hotel__c` | URL(255) |
| Lead | Hotels / `Hotels__c` | Long Text Area(32768) |
| Lead | Location / `Location__c` | Text(255) |
| Lead | No of Adult / `No_of_Adult__c`, No of Child / `No_of_Child__c`, Number of Attendees / `Number_of_Attendees__c` | Number(18, 0) |
| Lead | Queries / `Queries__c` | Long Text Area(32768); not the Description copied to custom Comments |
| Lead | Type / `Type__c`, Type of Event / `Type_of_Event__c`, What is Your Query About? / `What_is_Your_Query_About__c` | Picklists; values and record-type restrictions not verified |
| Lead | UTM / `utm_sources__c`, `utm_mediums__c`, `utm_campaigns__c`, `utm_terms__c`, `utm_contents__c` | Text(100) each; plural API names |
| Lead | External Lead ID / `sfleadcaphfprod__External_Lead_ID__c` | Text(255), **External ID, Unique Case Insensitive** |
| Lead | External Record ID / `sfleadcaphfprod__ExternalRecordId__c` | Text(255), **not** marked unique or External ID |
| Lead | External Source ID / `sfleadcaphfprod__ExternalSourceId__c` | Text(100), not marked unique or External ID |
| Lead__c | Company / `Company__c` | Text(50) |
| Lead__c | Full Name / `Full_Name__c` | Text(40) |
| Lead__c | Last Name / `Last_Name__c` | Text(100) |
| Lead__c | Lead Name / `Name` | Text(80) |
| Lead__c | Email / `Email__c` | Email |
| Lead__c | Mobile / `Mobile__c`, Phone / `Phone__c` | Phone; separate fields, and the redirect uses Mobile |
| Lead__c | Comments / `Comments__c` | Long Text Area(100000) |

The namespace indicates a package-owned external-ID field. Its presence does not
approve repurposing it or prove it is writable by a future app identity. Inspect
package ownership, create/read access and downstream copying before choosing a
reference field. Do not use External Record ID as an upsert key on this evidence.

## Integration access inspected

External Client App Manager listed enabled local apps **Claude_MCP_Client_App**
(Sohan's contact) and **AHUJA SYNC** (Infrabyte's contact), both showing All users
can self-authorize. These are inventory only; neither is authorization for the
new website, and neither app's credentials or policy were changed/reused.

Read-only Vercel CLI inspection found no connectors for the linked website project
or team. No Salesforce connector was created or attached. Vercel currently lists
a [Salesforce connector](https://vercel.com/connect/salesforce) and documents
[server-side token exchange and project/environment links](https://vercel.com/docs/connect/ts-sdk-reference).
Salesforce recommends [External Client Apps for REST OAuth](https://developer.salesforce.com/docs/platform/api-rest/guide/intro-oauth-and-connected-apps.html);
new Connected App creation is restricted as of Spring '26. Provider availability
does not settle exact scopes, installation, runtime identity or permission limits.
API-enabled license availability and the website integration user's permissions
were not established. No new access is requested under the current read-only scope.

## October 24 API cross-check

The approved hosted Preview identity independently read standard `Lead` and
custom `Lead__c` describe metadata through API v68.0. It confirmed standard
`LastName` 80 and `Company` 255, plus custom `Full_Name__c` 40, `Name` 80 and
`Company__c` 50. `Full_Name__c` was not exposed by standard Lead describe for this
identity; that does not establish global absence or justify changing field
permissions. The evidenced ingress uses standard `LastName`, which the existing
redirect copies into the custom object's name fields. The custom Lead Name API
field is `Name`, not `Lead_Name__c`. No records were queried or written. See the
[hosted verification](salesforce-connection-preflight-2026-10-22.md#october-24-hosted-read-only-verification).

## Implications for the new website

1. **Preserve standard Lead as the evidenced ingress candidate.** The existing
   transport's standard-Lead endpoint is consistent with the legacy record types
   and inspected redirect. Do not additionally create a custom Lead, which would
   duplicate the existing automation. Final runtime permission/mapping validation
   is still pending; current runtime has `salesforce: null`.
2. **Do not use blind upsert/replay.** The redirect runs on updates as well as
   creates, without entry conditions or matching-record protection. An update
   replay can create another custom lead and invoke another email action. This
   is a configuration-based risk, not a claim about existing duplicate records.
   Keep unknown outcomes blocked; reconcile by an approved stable reference with
   read-only lookup. Do not turn PATCH/upsert into a generic retry mechanism.
3. **Check the narrowest downstream field bounds.** The website accepts 100-char
   names and 150-char Company Housing company names. The custom tracker accepts
   80-char Lead Name, 40-char apartment Full Name and 50-char Company. A standard
   Lead LastName is itself limited to 80; a value that satisfies that limit can
   still exceed the apartment Full Name limit. Standard Company permits 255,
   exceeding the custom Company's 50. Do not
   silently truncate guest input. Resolve the mapping/long-name handling before
   production CRM dispatch; the Sheet/journal already preserve full input.
4. **Resolve the apartment date meaning.** Check-in is explicitly copied to Event
   Date. Document an approved interpretation or have the Salesforce administrator
   change it under separate authorization. Do not fix the production flow here.
5. **Avoid lost expanded Housing details.** Company, city/area, start/duration,
   residents/units, optional phone, source context and reference need an approved
   complete mapping/summary. Existing legacy service/category choices do not
   establish the new eleven-field form's CRM contract.
6. **Reconcile ownership and mail before launch.** The newer owner flow labels
   indicate category-based Sandeep/Shelly assignment; WordPress's selected owners
   alone no longer establish effective ownership. Redirect email actions and
   custom-lead notifications/escalation can overlap the planned M365 staff email.
   Both redirect emails are configured to the triggering Lead owner's Email,
   with Sender Type **CurrentUser**; this is not proof of inbox delivery. Verify
   all recipients/templates and the future integration user's sender behavior,
   then decide the intended notification set. Do not disable either channel or
   send a production test to discover it.
7. **Keep TEST/live isolation.** No CRM write, OAuth setup, access expansion or
   production test is permitted by the current read-only instruction. A future
   approved sandbox or explicitly scoped synthetic route must cover both the
   standard and custom objects and their mail/automation effects before testing.

Implementation and launch follow-ups belong to the
[ROADMAP enquiry checklist](../ROADMAP.md#enquiry-activation-checklist); runtime
access/release rules belong to [DEPLOYMENT](../DEPLOYMENT.md#enquiry-delivery-boundary).


October 18 follow-up: Akshay asked whether Salesforce had been checked while
requesting failure alerts and a retention recommendation. The inspection above
covered routing, mappings and notifications; it did not establish a Salesforce
retention/deletion policy. No existing Salesforce data or configuration was changed,
and no CRM deletion period may be inferred from a website/Sheets proposal.
