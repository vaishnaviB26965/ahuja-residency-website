# Repository instructions

Build a fast, accessible, secure hospitality website that increases qualified
direct bookings and leaves Ahuja Residences in control.

## Scope and completion

Use the task and relevant code to establish the requested outcome. Search for
existing behavior before adding code; trace callers and data flow when behavior
changes. Read supporting documentation as needed: `README.md` for project context,
`ROADMAP.md` for delivery scope, `URL_MIGRATION.md` for public routes, and
`DEPLOYMENT.md` before deployment or shared-CMS work. A small edit does not require
a full repository or documentation review.

Carry authorized work through implementation, relevant verification, fixing failures
caused by the change, and cleanup. A first implementation is not the completion
boundary. Make routine reversible implementation choices without asking; preserve
explicit review gates and continue independent work while a decision is pending.
When blocked, identify the affected action, missing decision or access, and any
instruction requiring the pause. End with the outcome, verification, and remaining
limitations; keep changes uncommitted for review unless the user authorizes a commit.

## Commands

```bash
nvm use
corepack enable
pnpm install
docker compose up -d --wait postgres
docker compose ps
docker compose stop postgres
pnpm payload migrate
pnpm payload migrate:status
pnpm payload generate:types
pnpm payload generate:importmap
pnpm dev
pnpm lint
pnpm typecheck
pnpm test
pnpm locale:audit
pnpm route:audit
pnpm route:manifest
pnpm build
pnpm start
git diff --check
git status --short --branch
```

Run `pnpm build` before `pnpm start`. Add only commands that have actually been
verified. These are available commands, not a checklist for every change.

Choose checks for the changed behavior and its risk. Documentation-only changes
need link/content review and `git diff --check`, not an application build. For
non-trivial logic, retain a runnable regression check. `pnpm build` already runs
the Node tests and locale audit through `prebuild`; the locale audit also runs the
route audit. Avoid repeating passing checks unless the code or evidence changes.
Review correctness, security, accessibility, and data-loss risk separately from
complexity. Report checks that could not run and why.

## Engineering

Apply the [Ponytail](third_party/ponytail/README.md) principles adapted here: reuse
existing code, standard-library or platform features, then installed dependencies
before writing the smallest implementation that meets the requirement. Consult its
review or audit skill only for the corresponding complexity-review task; pinned
upstream material is reference, not an additional always-on workflow.

Choose the simplest implementation that fully meets current requirements. Do not
preserve obsolete internal APIs, component contracts, schemas, or compatibility
layers unless a current consumer or approved migration requires them. Public URLs,
persisted content and data, booking or vendor contracts, and staged migrations remain
compatibility requirements until they have an explicit outcome.

Prefer deletion over addition. Add dependencies or abstractions only for a current
need; prefer established, maintained dependencies over custom infrastructure.
Never simplify away security, validation, accessibility, data-loss prevention, or
SEO migration safeguards.

Keep modules cohesive; split by responsibility or reviewability, not a line limit.
Colocate implementation, tests, and types. Extract shared code for a real second
use or stable cross-system contract.

## Reconstruction workflow

- The current public website is the baseline for content, information architecture,
  visual identity, responsive behavior, and interactions. Recreate it faithfully
  in maintainable code before proposing a redesign.
- Improve performance, accessibility, security, and maintainability without
  casually changing recognizable behavior. Call out intentional deviations before
  implementing them.
- Before building a visible component, inspect the production version at comparable
  desktop and mobile viewports. Check complete interactive and timed states—such as
  dropdowns, drawers, hover behavior, and slideshows—not only static screenshots.
- Build one reviewable visual slice at a time and keep the local preview available
  when practical. Do not substitute generic placeholder designs for existing
  production content.
- Consult the repository's current-state research before assuming where pages,
  properties, media, or integrations live.

## Approved design and source references

- Treat supplied design HTML as the source for the approved design,
  including its intended page composition and editorial copy. Implement the parts
  that can be supported by verified local routes, CMS data, and current product
  capabilities; do not copy placeholder facts, prices, or unsupported behavior.
- The new design was approved November 7, 2026 and is the only public experience.
  Keep clean URLs on that composition; do not reintroduce comparison flags or old
  layout fallbacks. Preserve shared verified data, authenticated CMS previews and
  existing public URL outcomes.
- Keep fixed design artwork in optimized local assets. Keep repeatable editorial
  records and their media in the CMS, and do not create frontend fallback records
  merely to make an empty local database look populated.
- If a design introduces an action without a current implemented equivalent, do
  not invent its behavior. Check existing decisions first. If unresolved, give
  the user the comparable production URL and exact design HTML path, explain the
  difference, and ask whether to omit, relabel, or implement that action. Hold only
  the dependent work; complete and verify the supported portion of the slice.
- Track outstanding editorial/capability work and any retained persisted-schema
  retirement in `ROADMAP.md`; release and migration boundaries belong in
  `DEPLOYMENT.md`.

## Review and commit cadence

- Close every reviewable slice with a cleanup audit. Record unresolved hardcoded
  content, temporary assets, missing local routes, incomplete integrations, known
  mismatches, and other follow-up work in its canonical owner; do not leave it only
  in chat, scattered TODO comments, or agent-specific notes.
- Do not stage, commit, amend, squash, push, or open a pull request without an
  explicit instruction.
- When a commit is approved, create one coherent commit for the reviewed slice.
  Exclude local tooling, credentials, access configuration, and unrelated files
  unless explicitly requested.
- Keep pull requests brief: one coherent outcome, relevant verification and risks.
- For independent parallel work, use separate Git worktrees with distinct branches
  and non-overlapping ownership; integrate and verify centrally.

## Product constraints

- The primary outcome is completed direct bookings, not visual novelty.
- Mobile experience is the default.
- Keep rebuilt journeys inside this application. Do not use production WordPress
  pages or endpoints as fallbacks for unfinished routes or actions; make missing
  local flows explicit so they remain visible migration work.
- Property content must be structured and reusable.
- Keep CMS schemas minimal and editor-readable: add fields only for a current
  public or editorial need, use plain labels, and avoid speculative page-builder
  controls.
- Prepare for agentic commerce: expose trustworthy, machine-readable property,
  availability, price, policy, and booking data from the same sources used by guests.
- Integrate a certified booking engine; do not recreate inventory, rates, payments,
  or channel parity.
- Any agent-initiated booking action must be authenticated, consented, auditable,
  reversible where policy allows, and protected against stale prices or availability.
- Existing indexed URLs must have an explicit migration or redirect outcome.
- Editors must be able to make routine content changes without engineering help.
- Minimize personal data and third parties; inventory every cookie and tag, and gate
  non-essential tracking behind valid, reversible consent wherever required.
- No dark patterns, review gating, misleading urgency, or inaccessible interactions.

Never commit secrets, credentials, guest data, or production exports. Local
rendering can read shared media; do not assume a preview or test environment is
isolated. Follow `DEPLOYMENT.md` for shared-data writes and release boundaries.

## Documentation ownership

- `README.md` owns the stable project overview and navigation.
- `ROADMAP.md` owns delivery phases and exit criteria.
- `URL_MIGRATION.md` owns the current production-to-local public URL map and each
  route's keep, redirect, replace, or retirement outcome.
- `AGENTS.md` owns working rules and verified commands.
- `DEPLOYMENT.md` owns environment topology, release, verification, and rollback.
- `decisions/` owns expensive-to-reverse choices and their rationale, not routine
  implementation decisions.
- `research/` contains dated evidence still needed for unresolved decisions or
  external contracts, not current product instructions. Remove superseded plans
  and completed implementation/verification diaries after moving durable outcomes
  to their canonical owner; use Git history for completed work.
- `third_party/` contains pinned upstream material only.

Update the canonical owner and remove resolved follow-ups; link instead of copying.
Document non-obvious decisions, invariants, and external contracts rather than
restating code. Keep guidance tool-neutral and avoid agent-specific copies unless
a tool requires one. Add local guidance or skills only for a recurring need not
covered here; use concise, specific skill triggers and load workflow references on
demand. Keep pinned `third_party/` sources unchanged unless updating their pin.
