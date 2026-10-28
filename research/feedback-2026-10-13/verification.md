# October feedback — verified publication and remaining inputs

Latest publication audit: October 17, 2026. This is dated evidence, not a fresh
shared-CMS or tracker read.

Source: [owner feedback spreadsheet](https://docs.google.com/spreadsheets/d/1xkNLxPJpgDc476qDUIRtj90cWPHbTr-F3qXCybirASI/edit).
Its **Implementation status** column owns row-level outcomes: **128 Done,
36 waiting for access/input, 1 Superseded**, with no Pending publication rows.
The original human Status column and all 705 populated source cells were preserved.

## Published outcome

All 15 original tab PRs were merged. Reviewed Property, Venue and Overall content
was published October 17 through an explicitly approved one-time backend maintenance
release. Normal publication still requires authenticated Production Payload; the
checked-in editorial runners remain Docker-only.

The release updated 16 Properties, added eight FAQs, six amenities and five Venues,
corrected existing relationships/copy, unpublished the nonexistent Warm Welcome
Café, applied hotel ordering and published three localized Coming Soon entries.
Existing versions were retained; Users, Media, Posts, Pages, Testimonials and the
migration ledger were unchanged. [DEPLOYMENT.md](../../DEPLOYMENT.md#rollback-and-recovery)
owns the private backup checkpoint and rollback boundary.

After a Production Data-cache purge, 104 EN/JA current/new page checks and 184 content
assertions passed. Eighteen 390px mobile checks found no overflow, broken visible
images or browser errors. FAQ keyboard toggling, mobile-menu Escape/focus return,
seven Café locations, Coming Soon and the 16-hotel order passed. Sitemap excluded
review URLs; Admin/access/GraphQL boundaries passed. Careers reached PeopleStrong.
The final Asagao wine/beer label correction merged in
[PR #26](https://github.com/akshay-patel-y/ahuja-residency-website/pull/26) and passed
follow-up EN/JA checks. These are scoped historical checks, not exhaustive device
coverage or approval of every business fact.

## Remaining inputs

- Approved photos/logos and access to the [reference folder](https://drive.google.com/drive/folders/1zlTOj0pDOULKSi0QMxZLkDO_nzrWX0jh)
  and screenshot links in the Sheet. Viewer requests were sent; access was still
  unavailable at the audit. Do not substitute unrelated or invented images.
- Exact Aura/Sky Pavilion/KLJ lawn figures, outlet phones, HAYs/Sohna room details,
  genuine reviews, SAGE distances and confirmed opening dates.
- Offers terms/destination, vertical-specific hero copy/imagery and approved
  Medha/Namrata/Jai/Sohan biographies, roles and portraits.
- Final design acceptance and booking-provider integration. The long homepage
  remains; broader Japanese editorial review was deferred. Translated reviewed
  additions/rendering were checked without claiming that broader review.

The current roadmap carries release work. Update the source Sheet rather than
recreating per-tab Markdown status ledgers.
