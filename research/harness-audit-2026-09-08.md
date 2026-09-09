# Repository harness audit — 2026-09-08

Scope: this website's root `AGENTS.md` and pinned Ponytail references. Personal
Codex configuration, installed plugins, other repositories, and existing worktree
copies were outside the applied changes.

## Sources

- Eric Provencher, [Rethinking skills and prompts for GPT-6 Astra](https://x.com/pvncher/status/2095991462416490862),
  September 4, 2026. Read the original article in the browser after the web fetch
  returned 403. It recommends task-specific reading, narrow skill triggers,
  progressive disclosure, explicit completion boundaries, and reconsidering
  approval wording inherited from older models.
- [OpenAI model guidance](https://developers.openai.com/api/docs/guides/latest-model#prompting-best-practices),
  checked September 8, 2026, supports auditing conflicting instructions and
  calibrating follow-through and verification to the task.

## Findings and applied changes

| Finding | Outcome |
| --- | --- |
| Every edit required the README and an end-to-end trace. | Reading now follows the task; behavioral changes still require caller and data-flow understanding. |
| Reviewable slices lacked a clear completion boundary. | Completion includes implementation, relevant verification, correction, and cleanup before handoff. |
| An unsupported design action could halt an entire slice or reopen an existing decision. | Check existing decisions; request only the unresolved product choice and continue independent supported work. |
| Available commands could be mistaken for a mandatory checklist. | Verification follows risk; document the existing build → tests/locale → route chain to avoid redundant runs. |
| Complexity and documentation guidance repeated itself. | Consolidated it in the root file and made upstream review skills task-specific references. |
| The article's disposable-test example does not establish this project's isolation. | Retained actual shared-CMS release boundaries by linking `DEPLOYMENT.md`; granted no blanket production-write permission. |

Product constraints, compatibility and indexed-URL protections, visual inspection,
design approval, commit authorization, and worktree isolation remain intact.
No application behavior, model selection, installed skill, or pinned upstream file
was changed. The root harness remains tool-neutral.

## Validation and limits

- Reviewed the changed guidance against the previous file, current package scripts,
  README, deployment boundaries, and pinned reference scope.
- Checked local document links and whitespace with `git diff --check`.
- No application tests or build: only Markdown guidance changed. This establishes
  instruction consistency, not measured improvement on future agent tasks.
- This harness pass introduced no delivery follow-up. The subsequent
  [documentation audit](documentation-audit-2026-09-08.md) reconciled the roadmap separately.
- Project-memory tools were unavailable in this session; no cloud check-in or
  durable-memory write was performed. This dated record preserves the audit result.
