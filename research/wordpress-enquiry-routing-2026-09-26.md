# WordPress enquiry routing — 2026-09-26

Read-only inspection of the owner's authenticated WordPress admin session.
No settings were saved, forms submitted, test messages sent, or guest entries
opened/exported. This establishes configuration, not successful end-to-end delivery.
No credentials, connection secrets or guest submissions are recorded here.

Current application routing/activation is owned by
[DEPLOYMENT.md](../DEPLOYMENT.md#enquiry-delivery-boundary). Historical recipients
below include SEM and an older Partner recipient; the current approved policy
excludes SEM, retains SEO and routes Partner to Medha. Do not copy this baseline
as live configuration.

## Email routing

Observed in Contact Form 7 → each form → Mail. Business addresses below are
existing configuration, not approval to reuse every recipient in the rebuild.

| Form | ID | Primary To | CC on staff notification |
| --- | --- | --- | --- |
| Hotel Enquiry Form | 25070 | reservations@ahujaresidency.com | namrata.bhujel@ahujaresidency.com; sem@digitactix.com; seo@digitactix.com |
| Service Apartments Enquiry Form | 25185 | sandeep@ahujaresidency.com; namrata.bhujel@ahujaresidency.com | reservations@ahujaresidency.com; sem@digitactix.com; seo@digitactix.com |
| Contact Us Form | 26668 | reservations@ahujaresidency.com | namrata.bhujel@ahujaresidency.com; sem@digitactix.com; seo@digitactix.com |
| Managed Housing | 26687 | sandeep@ahujaresidency.com; namrata.bhujel@ahujaresidency.com | sem@digitactix.com; seo@digitactix.com |
| Partner With Us Form | 26660 | jaideep@ahujaresidency.com | namrata.bhujel@ahujaresidency.com; sem@digitactix.com; seo@digitactix.com |
| Restaurant Form | 26585 | jai.nautiyal@ahujaresidency.com | namrata.bhujel@ahujaresidency.com; sem@digitactix.com; seo@digitactix.com |
| Banquet Booking | 23418 | jai.nautiyal@ahujaresidency.com | rudra.singh@ahujaresidency.com; namrata.bhujel@ahujaresidency.com; sem@digitactix.com; seo@digitactix.com |
| Banquets Landing Page | 27342 | jai.nautiyal@ahujaresidency.com | rudra.singh@ahujaresidency.com; namrata.bhujel@ahujaresidency.com; sem@digitactix.com; seo@digitactix.com |

All eight inspected forms enable Mail (2) to the guest's `[email-id]`, with a
thank-you acknowledgement saying the team will respond shortly. Staff notifications
use the guest email as Reply-To. Hotel/apartment notification bodies include the
originating page URL, stay details and tracking information; the inspected templates
use fixed recipients rather than a per-property recipient expression.

Guest acknowledgement headers differ:

- Hotel: Reply-To disha.makkar@ahujaresidency.com; CC reservations@ahujaresidency.com.
- Apartments: Reply-To sandeep@ahujaresidency.com and aditya.kumar@ahujaresidency.com;
  CC reservations@ahujaresidency.com.
- Other six forms: Reply-To sandeep@ahujaresidency.com; CC
  reservations@ahujaresidency.com and seo@digitactix.com.

WP Mail SMTP selects Microsoft 365 / Outlook and shows the connected identity
`AhujaResidences Reservations <reservations@ahujaresidency.com>`.
Force From Email was **off** at the September 26 inspection; the September 30
recheck below found it **on**. Backup Connection is None. This is
the configured transport, not an inbox-delivery test. Form-level From templates
vary between WordPress and info addresses, and the connected Microsoft account
may have permitted aliases; the actual delivered sender was not tested.

## External integrations and storage

Advanced Form Integration (AFI) lists 17 enabled rules:

- Nine Google Sheets **Add New Row** rules: Hotel Leads (1), Service Apartment
  Leads (2), Banquet Leads (3), Restaurant Leads (4), Contact Us Leads (6),
  Partner Enquries (7), Managed Housing Enquiries (8), Banquets and Lawns LP
  Leads (9), and Copy of contact us form (11). The last rule also identifies
  Contact Us Form as its source; two enabled rules target that source and write
  to different worksheets in the same tracker, detailed below.
- Eight Salesforce **Add new lead** rules: Banquet Booking (13), Contact Us (14),
  Hotel Enquiry (15), Managed Housing (16), Partner With Us (17), Restaurant (18),
  Service Apartments Enquiry (19), and Banquets Landing Page (20).

Representative mappings inspected:

- Hotel Sheets rule 1 uses **Default Account (Legacy)**, spreadsheet
  **AR - Automated Lead Tracker**, worksheet **Hotels Enquiries**. It maps submission
  date, name, email, phone, check-in/out, adult/child counts, message and property URL.
  Remarks/status and booking-value columns are not populated by its mapping.
- Hotel Salesforce rule 15 maps the full name into Last Name, site title into
  Company, message into Description, dates, adult/child counts,
  five UTM fields and originating URL into the custom Hotels field. It specifies
  a Record Type ID. Lead Source and Status mappings are blank in this rule;
  downstream Salesforce defaults or automation were not inspected.

### Follow-up inspection of all eight main forms

Read-only inspection of the AFI rule editors and Contact Form 7 definitions on
September 26. The eight form definitions have required name, email and phone
fields, but none includes a Contact Form 7 acceptance/consent checkbox. This
does not establish what privacy text may appear elsewhere on each public page.

All nine Sheets rules select AFI's **Default Account (Legacy)**. The inspected
spreadsheet is **AR - Automated Lead Tracker**, ID
`1ZHefee_9ggyOffpnSe_kYLhdNIrBmbGcmf1XyDzarC8`. The account settings report
the connection as **Connected**; the OAuth client values are masked there. The
WordPress connection does not authorize a separate application to write.

| Form | Sheets rule | Selected worksheet | Worksheet ID |
| --- | ---: | --- | ---: |
| Hotel | 1 | Hotels Enquiries | 651715201 |
| Service apartments | 2 | Service Apartments Enquiries | 386089327 |
| Banquet booking | 3 | Banquet Enquiries | 816057040 |
| Restaurant | 4 | Restaurant Enquiries | 234681113 |
| Contact Us | 6 | Contact Us Enquiries | 659348363 |
| Partner | 7 | Partner With Us Enquiries | 12253718 |
| Managed housing | 8 | Managed Housing Enquiries | 146539346 |
| Banquets landing page | 9 | Banquets and Lawns Page | 931153094 |
| Contact Us (second enabled rule) | 11 | Copy of Contact Us Enquiries | 180584958 |

The two Contact Us rules therefore write to **different worksheets** in the
same tracker. Both map date, name, email, phone, service, query and page URL;
the copy worksheet additionally maps UTM source and campaign. Whether both
rows remain needed is still a business decision.

Sheet mappings by form, beyond date/name/email/phone/page URL:

- Hotel: check-in/out, adult/child counts and message. Status, booking value and
  remarks are left for later manual use.
- Apartments: duration, check-in and message. Status, booking value and remarks
  are unmapped.
- Banquet booking: location, attendee count, event date/type and details.
  Status and booking value are unmapped.
- Restaurant: booking date and query. Three follow-up attempt/status columns are
  unmapped.
- Partner and managed housing: selected service and message; status is unmapped.
- Banquets landing page: event date/type, banquet location and details. Follow-up
  attempt/status columns are unmapped.

Salesforce account settings report **Connected** within WordPress. Each of the
eight enabled Salesforce rules maps full name to Lead Last Name and the site
title to Company; the standard Lead **Email** and **Phone** mapping inputs are
blank in all eight rule editors despite those fields being present on the forms.
Lead Source and Status inputs were also blank in the inspected rules. A
Salesforce administrator must check whether downstream automation fills these
values before deciding how the rebuilt site should map them.

| Salesforce rule | Form | Selected Lead owner | Record type ID | Specific configured fields |
| ---: | --- | --- | --- | --- |
| 13 | Banquet booking | Shelly Bhutani | `012OW000002LIIXYA4` | Details, location, attendees, event date/type, UTM, page URL |
| 14 | Contact Us | Sandeep Kumar | `012OW000002LIGvYAO` | Query, service, UTM, page URL |
| 15 | Hotel | Shelly Bhutani | `012OW000002LIIXYA4` | Message, stay dates, adult/child counts, UTM, page URL |
| 16 | Managed housing | Shelly Bhutani | `012OW000002LIIXYA4` | Message, service, UTM, page URL |
| 17 | Partner | Sandeep Kumar | `012OW000002LIGvYAO` | Message, service, UTM, page URL |
| 18 | Restaurant | No owner selected | `012OW000002LIIXYA4` | Query, booking date, UTM, page URL |
| 19 | Apartments | Sandeep Kumar | `012OW000002LIGvYAO` | Message, check-in date, UTM, page URL |
| 20 | Banquets landing page | Jai Nautiyal | `012OW000002LIIXYA4` | Details, event date/type, banquet location, UTM, page URL |

The selected owner and record type are configuration, not proof that Salesforce
accepted a recent lead or that the assignment still matches the operations team.
The banquet landing page's Salesforce and Sheets rules use its actual
`banquets-location` and `types-of-events` fields; its staff email template uses
different absent field tags as noted below.

The WordPress dashboard's Contact Form Entries widget reports stored entries,
including 327 Hotel and 324 Service Apartment entries at inspection. No individual
guest record was opened. Counts and unread markers do not prove delivery or whether
staff have followed up through email or Salesforce. Storage retention/deletion
settings were not inspected in that initial audit; see the September 30 recheck.

## Managed Housing live recheck — September 30, 2026

Read-only reinspection in the owner's authenticated WordPress session confirmed
Managed Housing form `26687` and the five original visible fields: name, email,
phone, service and message, plus five hidden campaign fields. No settings were
saved, test enquiry sent, individual guest entry opened or export downloaded.

- **WordPress storage:** the active **Contact Form Entries** plugin by CRM Perks,
  version **1.4.5**, explicitly saves submissions to the WordPress database. Its
  menu is **CRM Entries**. **Entries Stats**, with All Forms / All Times selected,
  showed **7 Managed Housing entries and 7 unread**. This is a dated count and
  WordPress read status, not evidence that staff did not follow up elsewhere.
- **Storage settings:** Managed Housing is unchecked under **Do Not Track Forms**,
  so it is included in capture. **Disable Cookies**, **Disable User Details**
  (IP address/browser tracking), and **Remove all plugin data during plugin
  uninstall** are unchecked. The inspected General and GDPR Settings panel exposes
  no timed retention/deletion setting. No retention period or database table name
  was established by this UI inspection.
- **Staff/guest mail:** the Managed Housing To/CC/Reply-To recipients in the table
  above are unchanged. Mail (2) is enabled for the guest acknowledgement. WP Mail
  SMTP selects **365 / Outlook**, connected as the reservations mailbox; **Force
  From Email is ON** and Backup Connection is **None**. This supersedes the older
  Force From observation without changing settings.
- **Sheets:** AFI rule **8**, Managed Housing Enquiries, is enabled. It selects
  **AR - Automated Lead Tracker → Managed Housing Enquiries** (worksheet
  `146539346`) through Default Account (Legacy). The mappings remain submission
  date, name, email, phone, service, message and page URL; Status is blank.
- **Salesforce:** AFI rule **16**, Managed Housing SF Form, is enabled and selects
  **Add new lead**, owner **Shelly Bhutani**, record type `012OW000002LIIXYA4`.
  Name, site title as Company, message, service, campaign and page URL mappings
  remain visible. Standard Email and Phone values were masked during this recheck,
  so the earlier reported blank mappings were not revalidated; their correct
  delivery remains an open verification item.

The newly supplied eleven-field design has no established mapping for its extra
company, location, date, duration, resident and unit fields into these original
integrations. The rebuilt form remains disabled and stores/sends no enquiry.
Configuration and stored-entry counts do not prove recent Sheets/Salesforce writes
or inbox receipt. Activation still follows the canonical ROADMAP checklist.

## Redirects and observed inconsistencies

- Hotel Additional Settings is empty. Its Actions tab contains an action selecting
  the Thank You page. Earlier public-source evidence describes redirect after
  `mail_sent`; no live submission was performed in this inspection.
- **Book a table** (24390) has two Contact Form 7 validation errors: the form
  uses the unavailable field name `name`, and its Mail Reply-To has invalid
  mailbox syntax. Its staff notification targets a personal Gmail address,
  Mail (2) is off, and no AFI rule for this form appears among the 17 active
  rules. Whether a public page still uses it remains unverified; do not include
  it in the eight-form migration by assumption. **Contact Us Form_copy** (27639)
  was not opened and its usage remains unverified.
- Banquets Landing Page (27342) exposes `banquets-location` and `types-of-events`
  in its available mail tags, but its email body uses `location`,
  `no-of-attendees` and `type-of-event`, which are absent from that displayed tag
  list. This is a template mismatch to investigate, not proof of a failed delivery.

## Guest acknowledgement recheck — October 20, 2026

Read-only browser reinspection of Managed Housing `26687`, Hotel `25070` and
Contact `26668` confirmed **Use Mail (2)** enabled, recipient `[email-id]`, HTML
content enabled, no attachment and this subject:
**Thank You For Your Enquiry - Ahuja Residences**.

All three use this message (Hotel omits the final period after the brand):

> Dear [full-name],
>
> Thank you for your enquiry! Our team will get back to you shortly.
>
> Best Regards,
>
> Ahuja Residences.

Hotel still has Reply-To `disha.makkar@ahujaresidency.com` and CC Reservations.
Contact and Managed Housing still have Reply-To `sandeep@ahujaresidency.com`
and CC Reservations plus `seo@digitactix.com`. These are guest acknowledgement
headers, distinct from the approved new-site staff notification policy. The
earlier all-eight enablement inspection remains the evidence for the other five
forms; their exact bodies/headers were not freshly revalidated in this recheck.

This resolves whether the old site configures an automatic acknowledgement and
recovers its wording; it does not prove current WordPress inbox delivery or
approve changed new-site Reply-To/CC behavior. The proposed guest-only recipient
and appropriate team Reply-To remain a deliberate migration choice in ROADMAP.md.
No WordPress field was edited or saved, no enquiry submitted and no email sent.
New-site guest mail remains inactive.

## Limits and migration outcome

This supersedes the earlier uncertainty about whether Sheets and Salesforce rules
are configured: both are enabled for all eight main enquiry forms. It does not
establish successful recent writes, mailbox receipt, connector ownership, current
staff responsibility, all field mappings, retention, consent or failure handling.
No new submission route is authorized or enabled by this inspection.

[The enquiry activation checklist](../ROADMAP.md#enquiry-activation-checklist)
owns the operations/agency confirmation questions and remaining implementation steps.
Preserve or explicitly replace email, guest acknowledgement, Sheets, Salesforce,
entry storage, tracking and success/error behavior as part of the enquiry migration;
an email-only replacement would omit configured downstream consumers.
