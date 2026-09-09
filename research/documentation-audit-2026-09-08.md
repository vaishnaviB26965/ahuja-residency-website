# Repository documentation audit — 2026-09-08

Scope: all 39 project Markdown files present at the start of this audit: five root
documents, four decisions, 25 research documents, and five pinned Ponytail files.
Dependency/build output, other worktrees, and personal agent configuration were
excluded. Checked documentation structure and local links throughout; compared
operating instructions and selected implementation claims against source code,
package scripts, the route manifest, and later dated evidence. Historical deployment,
backup, rights, and credential claims were not independently reverified remotely.

The main problem is drift between plans, completed work, and historical evidence.
The domain safeguards are useful; the documents do not justify discarding the
architecture or weakening its release controls.

## Cleanup disposition — 2026-09-08

The subsequent cleanup reconciled the Markdown with the implementation. It did not
change application code, CMS data, accounts, deployments or pinned upstream files.
Remaining operational work is owned by [ROADMAP.md](../ROADMAP.md).

| Finding | Disposition |
| --- | --- |
| D1 — credential/account closure | Moved out of a completed migration item into explicit open operator verification. Closure remains unproven. |
| D2 — claimed controls | Corrected the decision and overview to distinguish delivered checks from launch requirements; CI, browser/accessibility automation and full headers remain implementation work. |
| D3 — route coverage | Added the four missing articles in both languages, 20 previously unmapped local Japanese canonical destinations, and recorded the Careers 307 Zoho handoff; launch approval for that board remains open. |
| D4 — slug editing | Corrected the contract to match persisted identity hooks and reviewed URL migrations. |
| D5 — environment drift | Updated current instructions to the activated shared topology; retained previous topology as dated history. |
| D6 — CMS/API scope | Reconciled Cities, Venues, fixed Pages, Web Stories, homepage composition and protected identities; marked minimum-stay data, enquiry delivery and versioned property API scope as deferred. |
| D7 — local setup | Added environment preparation, schema-only migration and approved dataset/fixture instructions; scoped release verification commands. |
| D8 — statistics | Removed the nonexistent constant/computed-total instruction. Business metric definitions and cross-page approval remain open; existing redesign approval is preserved. |
| D9 — content approval | Made current-record reconciliation explicit for historical source defects; technical activation does not establish rights or factual approval. |
| D10 — history/navigation | Shortened README and migration recaps, removed duplicate completed items, and added context/supersession notes to misleading historical instructions. |
| Table formatting | Escaped the data-dictionary pipe so its H1 description stays in one cell. |

## Original findings

The following describe the pre-cleanup files. Line numbers refer to that original
revision and are retained as audit context; consult the disposition above for status.

### D1 — High: credential and account follow-ups have no recorded closure

The staging record documents a password exposure, an initial rotation, then another
exposure with an explicit decision to rotate after the Property migration. It also
requires replacing the migration administrator. Those remaining actions are buried
inside a completed Property item in `ROADMAP.md`. The September 2 activation record
says no working shared credential was rotated and still leaves the authenticated
shared-CMS editorial lifecycle open.

Evidence: [staging record](staging-cms-verification-2026-08-22.md), lines 631–635,
698–721 and 3102–3106; [activation record](shared-cms-production-activation-2026-09-02.md),
lines 53–56 and 70–75; `ROADMAP.md`, original lines 394–396.

This does **not** establish that today's credential is exposed. It establishes that
the required closure cannot be found in the repository. Verify completion with the
operator, record safe evidence without secret values, and keep the item explicitly
open until resolved. No credential or account was changed during this audit.

### D2 — Medium: accepted quality requirements read like delivered controls

[Decision 0001](../decisions/0001-platform-stack.md), lines 93–105, says browser and
accessibility checks run in CI and an enforced CSP/security-header baseline exists.
There is no checked-in CI workflow, Playwright/axe setup, or sitewide CSP/header
configuration. `package.json` has Node tests and audits; `next.config.ts`,
`src/proxy.ts` and `vercel.json` do not implement that full header policy. A Web
Story response does set `nosniff`, which is narrower than the documented baseline.

These can remain accepted launch requirements, but must be labelled pending with
observable exit criteria. Historical manual browser checks are useful evidence,
not an automated CI suite. Provider-side configuration was not inspected, so this
is not a claim about every header on the current hosted site.

### D3 — Medium: the canonical URL document misses retained routes

[URL_MIGRATION.md](../URL_MIGRATION.md) lists 58 Blog/News details, while
`src/i18n/public-post-routes.ts` and `src/i18n/public-routes.txt` retain 62. The
August 30 staging entry explains the four additions, but they never reached the
canonical Markdown table:

- `/blogs/built-for-long-stays-best-serviced-apartments-in-delhi/`
- `/blogs/independence-day-staycations-book-the-best-hotels-in-gurgaon/`
- `/blogs/intimate-exclusive-discover-boutique-banquet-halls-in-gurgaon/`
- `/blogs/luxury-living-defined-explore-premier-apartment-rentals-ahmedabad/`

Record their English and Japanese outcomes. The `/careers/` row also says Built /
preserved locally, but `src/app/(frontend)/[locale]/careers/page.tsx` performs an
external temporary redirect; record that actual handoff and its approval boundary.
The existing route audit passes because it does not compare `URL_MIGRATION.md`.

### D4 — Medium: the documented slug-editing contract contradicts the code

[Decision 0002](../decisions/0002-cms-content-and-api-boundary.md), line 204, says
existing approved slugs can change without a code deployment. Persisted Property
and Post identity hooks reject slug/type edits, and their public identities are
code-owned. [Decision 0003](../decisions/0003-incremental-property-cutover.md)'s
final state already describes the permanent protection.

Update the operating contract to distinguish ordinary editorial updates from a
reviewed route migration. Do not weaken the identity hooks to satisfy the old prose.

### D5 — Medium: obsolete environment instructions remain in the live roadmap

`ROADMAP.md` still instructs separate storage provisioning near line 39 and says
“Until decision 0004 activates” near line 601, although
[Decision 0004](../decisions/0004-shared-cms-publication-boundary.md) records
activation on September 2. Older decision statuses also retain conditional
“on activation” wording. `DEPLOYMENT.md` retains “later matches” / “future shared”
language after documenting a shared data plane.

Make current instructions describe the activated topology and keep prior topology
inside clearly dated history. Distinguish the public WordPress site, the Vercel
Production runtime, and the future custom-domain launch whenever saying
“Production”; they have different release meanings in these documents.

### D6 — Medium: the CMS/API decision no longer matches its delivered scope

Decision 0002 mixes an intended launch model with a partly updated implementation:

- `/api/v1/properties` and its detail route are scheduled for the completed Property
  pilot, but no versioned property handlers exist. The generated Payload REST API
  exists and is explicitly not the same compatibility promise.
- Its model table says nine Cities; code and the latest data checkpoint have seven
  distinct cities and nine city/type listing combinations.
- It puts structured capacity facts in Venues; the implemented Venue collection
  owns reusable identities/media while capacities remain in paired frontend data.
- The implemented Web Stories collection is absent from the model table.
- It mentions a Homepage record despite the explicit frontend-owned Homepage decision.

Mark implemented, deferred, and superseded scope explicitly. Confirm an actual
external consumer before implementing the versioned API; do not add speculative
collections or move data merely to conform to an old plan.

### D7 — Medium: the fresh-checkout setup is incomplete

[README.md](../README.md)'s local-development sequence begins Docker and migrations
without explaining `.env.example` setup. `compose.yaml` requires three `POSTGRES_*`
values, and `src/payload.config.ts` requires `DATABASE_URL` and `PAYLOAD_SECRET`.
It also does not explain that migrations create schema, not the published content
needed for meaningful page review now that frontend snapshots have been deleted.

Document the local environment prerequisite, safe owner-provided review-data path,
and expected empty-database behavior. Do not add fake fallback records or a
production credential to make setup appear complete. `DEPLOYMENT.md`'s “run the
install and verification commands” should identify release checks instead of
suggesting the whole AGENTS command catalogue is a runnable sequence.

### D8 — Medium: portfolio-statistic instructions disagree

The roadmap still asks to replace `homeStatistics` inside `HomeStatistics.tsx` with
computed figures. That component already receives paired content; the named
constant is absent. Decision 0002 says computable figures are derived, while the
later design evidence explicitly approves static 500+ Properties / 2,500 Rooms /
8 Cities. Current Home and About content says 10 cities; the listed CMS inventory
covers seven, and Partner copy mentions 560+ properties.

Those may be different scopes, not necessarily false numbers. Define the metric,
scope, source, and approval once; distinguish the full business portfolio from
listed bookable properties and legacy versus approved redesign copy. Counting the
41 CMS Properties would not establish the size of the whole business.

### D9 — Medium: technical migration completion hides content-approval debt

The research explicitly records cross-property image alternatives, a testimonial
whose quote is only a person's name, third-party/watermarked floor plans, and a
five-star Google badge that was not the live rating. Many source defects were later
corrected, but the documents do not give a compact current disposition for every
remaining defect. “Before Production” approvals also coexist with the subsequent
public Vercel activation.

Examples: staging lines 1631–1641 and its Cybercity-2 approval paragraph; the
[property evidence](public-site/property-detail-content-2026-08-03.md)'s Google
badge section; the final-five Property approval and later activation records.
These are recorded concerns, not a new claim that each still appears in today's CMS.
Reconcile them against current records with explicit owner outcomes. A successful
import, paired translation, HTTP 200, or absence of missing alt attributes does not
prove factual correctness, rights, or truthful image attribution.

### D10 — Low: history and current instructions are too interleaved

The README is 324 lines, ROADMAP 666, design-system evidence 673, and the staging
record 3,357. Size alone is not a defect, but long slice recaps are repeated across
the overview, roadmap, and research. Several checked-off entries contain unfinished
work; historical files use imperatives and unqualified “current” language. The
staging introduction still says it covers the first eight Properties, despite later
entries covering all 41 plus Posts, Pages, Venues and Web Stories through September 1.

Keep the README an overview, roadmap items actionable, and dated research historical.
Add supersession/context links where old procedures are likely to be mistaken for
current rules. Preserve evidence rather than rewriting past counts to today's values.
The pinned Ponytail files should remain unchanged; their terse examples are
complexity-review aids, not replacements for correctness/security review. The
earlier harness update already scopes their use.

## Small formatting defect

`research/public-site/DATA_DICTIONARY.md`, line 35, contains an unescaped pipe inside
inline code in a table cell. Markdown still treats it as a column delimiter; escape
it so the H1 field description remains a two-column row.

## Verification and outcome

The original audit compared 346 migration rows with 176 retained route identities
and identified the four missing article identities. The cleanup adds their eight
English/Japanese rows and 20 additional local Japanese canonical destinations found
by the full coverage check, without changing route code or claiming a new live crawl.

Validation passed across all 40 Markdown files: 115 local links/anchors, 30 tables,
and 374 URL rows covering all 176 retained identities and their bilingual Japanese
equivalents. `pnpm route:audit` passed on Node 24.18.0 and `git diff --check` passed.
The application build is intentionally out of scope for this documentation-only
change. Credential closure, content approval and deployed security controls were
not inferred from historical deployment success.

Project-memory tools were unavailable; these records preserve the durable findings.
