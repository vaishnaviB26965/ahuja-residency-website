# Repository instructions

Build a fast, accessible, secure hospitality website that increases qualified
direct bookings and leaves Ahuja Residences in control.

Read `README.md`, the task, and every affected file before changing anything.
Trace the real flow end to end and search before creating new code.

The application shell uses Next.js App Router, strict TypeScript, Tailwind CSS,
Node.js 24, pnpm, and Payload CMS. Local development PostgreSQL runs through
Docker Compose. The provider booking handoff and Node unit tests are present.
Property enquiry delivery and browser-test tooling have not been added.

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
verified.

## Engineering

Follow the pinned [Ponytail](third_party/ponytail/README.md) rules:

1. Do we need to build it?
2. Does it already exist here?
3. Does the standard library solve it?
4. Does the platform solve it natively?
5. Does an installed dependency solve it?
6. Can the solution be smaller?
7. Only then write the minimum code that works.

Choose the simplest implementation that fully meets current requirements. Do not
preserve obsolete internal APIs, component contracts, schemas, or compatibility
layers unless a current consumer or approved migration requires them. Public URLs,
persisted content and data, booking or vendor contracts, and staged migrations remain
compatibility requirements until they have an explicit outcome.

When the platform and standard library do not solve the problem, prefer an
established, well-maintained dependency that is already installed or currently
justified over a custom implementation.

Prefer deletion over addition and boring over clever. Do not add speculative
dependencies, abstractions, configuration, wrappers, or extension points. Never
simplify away security, validation, accessibility, data-loss prevention, SEO
migration safeguards, or checks for non-trivial logic.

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

## Preliminary design migration

- Treat supplied design HTML as the target direction for opt-in redesign variants,
  including its intended page composition and editorial copy. Implement the parts
  that can be supported by verified local routes, CMS data, and current product
  capabilities; do not copy placeholder facts, prices, or unsupported behavior.
- Adopt redesigns as small, reviewable `?design=new` slices while clean URLs keep
  the current experience. Share verified data and behavior between variants;
  separate React components when the target composition genuinely differs.
- Keep fixed design artwork in optimized local assets. Keep repeatable editorial
  records and their media in the CMS, and do not create frontend fallback records
  merely to make an empty local database look populated.
- If a design introduces an action without a current implemented equivalent, do
  not invent its behavior. Give the user the comparable production URL and exact
  design HTML path, explain the difference, and ask whether to omit, relabel, or
  implement it before proceeding.
- Track the final consolidation in `ROADMAP.md`. Once the new design is approved,
  remove the review flag, superseded variant, and any resulting stale code.

## Review and commit cadence

- Keep implementation changes uncommitted while the user is visually reviewing
  them.
- Close every reviewable slice with a cleanup audit. Record unresolved hardcoded
  content, temporary assets, missing local routes, incomplete integrations, known
  mismatches, and other follow-up work in its canonical owner; do not leave it only
  in chat, scattered TODO comments, or agent-specific notes.
- Put actionable remaining work and exit criteria in `ROADMAP.md`, dated supporting
  evidence in `research/`, and expensive-to-reverse choices in `decisions/`. Remove
  or update each record when the work is resolved so the repository remains the
  auditable source of truth.
- Do not stage, commit, amend, squash, push, or open a pull request without an
  explicit instruction.
- When a commit is approved, create one coherent commit for the reviewed slice.
  Exclude local tooling, credentials, access configuration, and unrelated files
  unless explicitly requested.

## Code shape and architecture context

Keep modules cohesive and easy to review. File size is a signal, not a rule:
split when a file owns multiple responsibilities, changes for unrelated reasons,
or becomes difficult to test and understand. Do not split solely to satisfy a
line-count limit.

Prefer colocating implementation, tests, types, and route-specific components.
Extract shared code only after a real second use or when required by a stable
cross-system contract.

Do not create companion documentation for every folder, file, or function.
Comments and documentation should explain non-obvious decisions, invariants,
failure modes, security boundaries, or external-system contracts—not restate code.

Record expensive-to-reverse decisions, such as CMS selection, booking ownership,
canonical data sources, and URL migration strategy, in a short decision record.
Do not create decision records for routine implementation choices.

Add directory-level guidance only when a subsystem has durable rules not covered
here. Keep it local, short, linked from the repository navigation, and delete it
when it stops adding information.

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

Keep changes focused. Never commit secrets, credentials, guest data, or production
exports. Run relevant checks before claiming completion; say why if a check cannot
run. Review correctness and risk separately from Ponytail's complexity review.

Keep pull requests brief, focused, and easy to review: one coherent outcome, a
concise description, and only relevant verification and risks.

Run independent parallel work in separate Git worktrees. Give each worktree a
distinct branch and non-overlapping file or subsystem ownership; integrate and
verify centrally.

Keep repository guidance cross-agent and tool-neutral. `AGENTS.md` is the single
source of truth; do not duplicate it into agent-specific files, prompts, manifests,
hooks, or configuration unless a tool cannot use it and there is a current need.

## Documentation ownership

- `README.md` owns the stable project overview and navigation.
- `ROADMAP.md` owns delivery phases and exit criteria.
- `URL_MIGRATION.md` owns the current production-to-local public URL map and each
  route's keep, redirect, replace, or retirement outcome.
- `AGENTS.md` owns working rules and verified commands.
- `research/` contains dated evidence, not current product instructions.
- `third_party/` contains pinned upstream material only.

Before adding guidance, search for its canonical owner. Update that source and link
to it elsewhere; do not copy the text. Delete obsolete guidance instead of adding
exceptions. Avoid volatile task status, duplicated checklists, speculative documents,
and agent-specific copies that can drift.
