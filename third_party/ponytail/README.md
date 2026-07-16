# Ponytail reference

This directory contains a minimal, pinned subset of
[DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail), vendored
under the MIT License.

Included:

- `AGENTS.md` — exact upstream instruction-only rules
- `skills/ponytail-review/SKILL.md` — diff review for over-engineering
- `skills/ponytail-audit/SKILL.md` — repository-wide complexity audit

Excluded intentionally:

- runtime hooks and mode tracking
- host-specific plugin manifests and adapters
- debt tracking before the codebase contains deliberate shortcuts
- benchmarks, examples, tests, images, and publishing scripts

The root repository [`AGENTS.md`](../../AGENTS.md) adapts Ponytail to this
project and takes precedence. `UPSTREAM.md` records the pinned source revision.
