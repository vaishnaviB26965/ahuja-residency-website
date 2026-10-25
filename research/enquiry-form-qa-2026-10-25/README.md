# Form checks and guest acknowledgement — October 25, 2026

## Scope and no-send boundary

Akshay authorized the remaining form checks and guest acknowledgement wording,
with everything kept in staging and **no leads or emails sent**. No hosted form
POST, Google Sheet append, Salesforce record write or email delivery was performed.
WordPress was consulted read-only for the Contact layout; no settings/content
were changed. The initial form/copy preparation made no commit. The subsequent
authorized local-main integration is recorded below; no push, production promotion
or recovery-target change was performed.

The protected QA deployment is
[`dpl_A6qJTboZR9HfJAyNqEkJVaFumhDm`](https://ahuja-residences-website-qkv63ijrk-akshaypatelys-projects.vercel.app),
Ready in Preview. Its deployment-only acceptance, dispatch and staff-mail modes
are explicitly `off`; the existing project settings and cloud recovery targets
were not changed. A read-only GET to `/api/enquiries/` returned HTTP 200 with
`enabled:false`, `syntheticOnly:true`, `recoveryReady:false`. The latter is
intentional for this disabled QA deployment, not a failed existing recovery job.
The public alias remained on `dpl_33NmTWjNNvmdtFoqur9SACGcxgGh`, commit `cba11e7`.

## Browser method and coverage

A temporary localhost-only review harness fetched the protected Preview pages,
scripts and styles using authenticated **GETs only**. Every enquiry POST was
intercepted locally, processed by the real `acceptEnquiryRequest` handler and kept
in an in-memory synthetic journal. Scheduling was a no-op and there was no
provider dispatcher. Known fixture properties supplied local context. This
exercised the deployed client, validation, receipt and retry behavior without
claiming hosted database or provider delivery. The harness was outside the repo.

The [browser evidence](browser-checks.json) records:

- **40 form layouts**: English/Japanese × 1440/390 px × ten route/design views.
  Hotel, Apartment, Contact and Partner each have current/new design views;
  Managed Housing has the current legacy form and new expanded form. Widths were
  checked against the actual page viewport. Labels, required fields, enabled
  controls, description targets and horizontal overflow passed.
- An additional **320 px Contact check** passed, for **41 layouts** total.
- **12 local-only successful submissions**: all six existing form placements in
  both languages. Japanese names/messages and formula-looking text were used;
  expanded Housing left its optional phone, area and note empty. Each case
  produced one in-memory saved reference and a correctly localized receipt, with
  the submit control disabled afterward.
- Required-field focus, invalid phone pattern, mandatory notice, keyboard order,
  busy/double-click handling, disabled capabilities with telephone fallback,
  non-synthetic identity rejection, stale notice, malformed success, changed
  payload after a failed response and same-key retry were checked. The lost-receipt
  rehearsal produced two requests with the same key and **one** local record.
  No false success appeared for a malformed reference.
- No local-page uncaught/hydration/type errors were observed. Expected simulated
  request failures were not treated as application crashes.

One issue was fixed: the longer Reservations address overflowed the Contact hero
at mobile widths. Both design variants now allow the address to wrap inside its
flex item. The address, destination, desktop layout and form behavior are retained.
The [mobile image](contact-mobile-wrap.jpg) shows the corrected layout.

Dedicated Restaurant, Banquet and campaign forms remain deferred. Their existing
phone/Contact journeys are not represented as implemented direct-submission forms.
Offline schema/copy coverage for their future kinds does not change that scope.

## Guest acknowledgement copy

`src/enquiries/guest-acknowledgement.ts` prepares plain-text English/Japanese
envelopes, now used by the inactive guest-plan branch. Runtime guest routing is
still null and the worker still rejects guest-mail tasks. No activation flag or
sender credential was added. The sender remains separately configured for a
future approved release.

The proposed envelope has one guest To address, no staff/agency CC, and Reply-To
from the approved operational To route: Reservations for Hotel/Contact; Sandeep
and Namrata for Apartment/Housing; Medha for Partner; Jai for Dining/Events.
This is a deliberate replacement of the legacy guest-email CCs and historical
personal Reply-To values. Keep delivery/inbox approval separate from copy readiness.

The subject and body include the saved enquiry reference, acknowledge receipt
without confirming a booking/availability/price, and invite replies to the team.
The guest's original request, phone, company and tracking data are not repeated.
The old thank-you intent is retained without promising a specific response time.

### English

Subject: **Thank You For Your Enquiry - Ahuja Residences — {reference}**

> Dear {name},
>
> Thank you for your enquiry! Our team will review your request and get back to you.
>
> Reference: {reference}
>
> This email acknowledges receipt only. It does not confirm a booking, availability or pricing.
>
> You can reply to this email to contact our team.
>
> Best regards,
>
> Ahuja Residences

### Japanese

Subject: **お問い合わせありがとうございます - Ahuja Residences — {reference}**

> {name} 様
>
> このたびはお問い合わせいただき、ありがとうございます。内容を確認のうえ、担当者よりご連絡いたします。
>
> 受付番号：{reference}
>
> このメールはお問い合わせの受付をお知らせするものです。ご予約、空室状況、料金を確定するものではありません。
>
> ご質問がございましたら、このメールにご返信ください。
>
> Ahuja Residences

[Unsent copy preview](guest-copy-preview.jpg).

## Regression and deployment evidence

- New adapter → validation → acceptance → exact row-plan checks cover all six
  existing placements in both languages, with invalid requests blocked before
  local save and same-key duplicates reusing one reference.
- Offline guest-copy checks cover all eight kinds plus expanded Housing, in
  both languages, with guest-only recipients, correct team replies, safe
  references, no promise of a booking and no network access.
- Lint, type checks and whitespace checks passed. The staging build ran **310
  tests: 305 passed, five explicit local-database skips, zero failures**, plus
  locale/route audits and a successful optimized build. The unchanged database
  regressions had all passed during the preceding October 25 local-main review.
- Upload review covered 549 files; environment files, credentials, local media,
  dependencies, build output and the temporary review harness were excluded.

Remaining release gates stay in [ROADMAP](../../ROADMAP.md#enquiry-activation-checklist):
controlled Salesforce and real provider/mail/inbox tests require separate approval;
privacy/retention, operations acceptance and production release remain independent.

## Independent review and local-main integration

Akshay subsequently authorized an independent agent review and integration into
main, retaining staging and the no-leads/no-emails boundary. A separate worktree
received a hash-verified copy of all twelve changed/new files against `314450d`.
The reviewer found no actionable issues after tracing copy, recipient routing,
form acceptance, current runtime/worker restrictions, Contact wrapping and the
documentation. Guest and Salesforce runtime routes remain null; the worker's
separate restrictions remain intact.

The independent review checked diff whitespace, local evidence links, both
screenshots and evidence assertions: 41 layouts, twelve unique one-record local
submissions and ten behavior checks. The existing passing build was not repeated
because application source was unchanged. The primary candidate was hash-checked
again before integration; only this review record and Markdown formatting were
then updated.

Integration is local only. Remote `main` remains unpushed because its Git
integration triggers Production. The existing protected QA deployment was read
back as Ready, and the public alias remained on the same production deployment.
No new deployment, lead submission, Sheet append or email test was performed
during review or integration. Controlled provider/inbox tests remain unapproved.
