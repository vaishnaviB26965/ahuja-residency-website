# Enquiry verification checkpoints — October 27–28, 2026

Consolidated from setup/rehearsal records. These are completed, separately approved
checks, not permission to repeat writes or evidence that every form/automation was
exercised. [DEPLOYMENT.md](../DEPLOYMENT.md#enquiry-delivery-boundary) owns current
activation, immutable recovery targets and operational safeguards.

## Production Sheet and Microsoft inbox — October 27

One browser Contact submission to protected Production candidate
`dpl_8RxDq8GBzvmXB8egN27tav2E9aqk` produced reference
`enq-ba1a5f33-2c38-41ba-92ee-76b63c45ec09` at
`2026-10-28T05:59:42.937Z` (10:59 p.m. PDT October 27).

The clearly marked synthetic enquiry matched one Production Contact row (row 4)
and a Reservations **Inbox** message with the same reference/time. From/To were
Reservations; Namrata and SEO were CC, SEM absent. Their separate inboxes were not
read. Notice fields were blank. No guest auto-reply or Salesforce task was created.
Private health returned ready with no pending/unknown/interrupted/rejected/overdue
or maintenance work. This test did not enable general acceptance.

## Direct Salesforce UI rehearsal — October 27

One approved direct standard Lead creation retained reference
`sf-test-f53e2381-f436-45f1-a29a-f48a2ad6582e`, synthetic TEST/no-action description,
Apartment Sales, status New and owner Sandeep Kumar. The
[standard Lead](https://app-connect-2215.lightning.force.com/lightning/r/Lead/00QOW00000zcJHp2AM/view)
and [native custom tracker copy](https://app-connect-2215.lightning.force.com/lightning/r/Lead__c/a08OW000016pGA1YAM/view)
remain for review. No configuration changed. This UI test did not exercise the
website transport, journal or replay handling.

## Website → Salesforce rehearsal — October 27

The subsequent, separately approved actual website Contact submission used
protected Preview `dpl_5t3uHwuAUr1NPU94Youf6Yxxkpuj`. One Submit returned
`enq-f8eef867-a6c9-4a62-8d85-e253d776faf4` at
`2026-10-28T06:36:50.664Z` (11:36 p.m. PDT October 27).

Acceptance API → TEST journal → immediate worker → approved OIDC/Connect connection
created one [standard Lead](https://app-connect-2215.lightning.force.com/lightning/r/Lead/00QOW00000zcXfl2AE/view)
and its [native custom tracker copy](https://app-connect-2215.lightning.force.com/lightning/r/Lead__c/a08OW000016pNGNYA2/view).
Both retained the exact reference, source summary/fingerprint, TEST/no-action query,
Apartment Sales, status New and Sandeep ownership. The matching TEST Sheet row was
`'Contact Us Enquiries'!A12:AF12`. No Production row or app staff/guest mail was part
of this test. The marked CRM records remain; no update/delete/retry was performed.

The deployment-only scope fixed one reference/input and expired within an hour.
Existing CRM flows/permissions/schema, schedules and recovery pointers were
unchanged. Health was ready with zero unresolved tasks. Native Salesforce emails
were authorized, but Sandeep's inbox was not accessed: receipt/count remains
unverified. Contact/Others does not prove other form mappings or scheduled flows.

## Main-site activation — October 28

Akshay separately approved real enquiries, Salesforce and existing staff mail.
Production trust was extended only to this website; Development/triggers stayed
off. Latest verified deployment is
`dpl_BMxWpVX2adALmNoZoLfyJhLr7oE6`, with its compatible Production recovery pointer.
Capabilities were enabled/non-synthetic/recovery-ready; the Contact Submit control
was enabled with no TEST, acknowledgement or unavailable banner. Private health,
next recovery and error-log checks passed. This activation made **no new test
submission/email**; provider-write evidence is the separate checks above.

The build passed 321 tests with five explicit database-dependent skips (326 total),
locale/route audits, TypeScript and optimized Next compilation. Focused Production
identity/mapping/worker checks passed 35 regressions; changed-file lint and whitespace
checks passed. Database checks skipped at this checkpoint are not claimed as passing.
The broader all-form business-routing and native-inbox proof remains open.

## Retained setup evidence

The [provisioning manifest](lead-tracker-provisioning-2026-10-17.json) retains native
file/tab/table IDs, environment grants and dated receipts. Earlier hosted tests
verified TEST/Production database and Google identity isolation, immediate delivery,
minute recovery, synthetic Microsoft inbox delivery/renewal, transition alerts and
consistent journal restore. Accepted references/claims must never be reset or replayed
just to reproduce those checks. Guest acknowledgement copy is prepared in source,
but guest sending remains off. Current policies/remaining work live in the roadmap,
not in historical staging states from that manifest.
