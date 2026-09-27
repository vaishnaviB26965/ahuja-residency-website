# Enquiry integration preparation — 2026-09-27

Read-only follow-up to [the WordPress routing inspection](wordpress-enquiry-routing-2026-09-26.md).
Only spreadsheet metadata and row 1 of the nine WordPress-targeted worksheets
were read. No guest rows were opened, no sheet was changed, and no test enquiry
was submitted. The connected Google Drive account used for this inspection is
not an authorization for the new website.

| Form | Worksheet | Observed columns populated by the existing rule |
| --- | --- | --- |
| Hotel | Hotels Enquiries | Date, Name, Email, Phone, Check-In date, Check-Out date, No of Adult, No of Child, Message, Property URL |
| Apartments | Service Apartments Enquiries | Date, Name, Email, Phone, Duration, Check-In date, Message, Property URL |
| Banquet booking | Banquet Enquiries | Date, Name, Email, Phone, Location, No Of Attendees, Event Date, Type Of Event, Other Details, Property URL |
| Restaurant | Restaurant Enquiries | Date, Name, Email, Phone, Booking Date, Query, Property URL |
| Contact Us | Contact Us Enquiries | Date, Name, Email, Phone, Services, Query, Property URL |
| Partner | Partner With Us Enquiries | Date, Name, Email, Phone, Services, Message, Property URL |
| Managed housing | Managed Housing Enquiries | Date, Name, Email, Phone, Services, Message, Property URL |
| Banquets landing page | Banquets and Lawns Page | Date, Name, **Phone, Email**, Event Date, Type Of Event, Locations, Other Details, Property URL |
| Contact Us second rule | Copy of Contact Us Enquiries | Date, Name, Email, Phone, Services, Query, Property URL, UTM Source, UTM Campaign |

The second Contact Us worksheet is marked **hidden** in the spreadsheet metadata.
It is still targeted by an enabled WordPress rule. Its future use needs an owner
decision. The first header cell in Hotels is a backtick, Apartments shows `k`,
and Banquet is blank, despite the WordPress rules mapping the submission date
to column A. Verify the live row placement and date format with approved
synthetic tests before any new-site write. Follow-up/status/value columns are
outside the current automated mappings and must not be overwritten.

Official provider contracts checked:

- [Google Sheets `values.append`](https://developers.google.com/workspace/sheets/api/reference/rest/v4/spreadsheets.values/append) accepts an explicit spreadsheet ID, range and `valueInputOption`. `RAW` prevents value parsing; `INSERT_ROWS` adds rows. The append operation itself does not provide our cross-system duplicate prevention.
- [Salesforce REST Lead create](https://developer.salesforce.com/docs/platform/api-rest/guide/resources-sobject-basic-info-post.html) uses a bearer token and `POST /services/data/vXX.X/sobjects/Lead/`. [External Client Apps](https://developer.salesforce.com/docs/platform/api-rest/guide/intro-oauth-and-connected-apps.html) are the current recommended way to authorize a new integration; the existing WordPress connection is separate.
- [Microsoft Graph `sendMail` v1.0](https://learn.microsoft.com/en-us/graph/api/user-sendmail?view=graph-rest-1.0) supports `POST /users/{id}/sendMail` with `Mail.Send`. Its `202 Accepted` response does not prove inbox delivery. The Microsoft 365 administrator must authorize and scope the new site's sending identity.

Local code now validates and normalizes the eight observed form shapes,
prepares their observed worksheet rows, and provides low-level Sheets, Salesforce
and Graph request clients. They are deliberately not called by a public route or
form. Provider authentication, approved routing/copy, durable acceptance,
deduplication, retry/alert handling, consent/retention and synthetic end-to-end
tests still belong to the [enquiry activation checklist](../ROADMAP.md#enquiry-activation-checklist).
