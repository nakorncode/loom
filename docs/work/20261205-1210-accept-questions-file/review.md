---
work_item: 20261205-1210-accept-questions-file
created: 2026-12-05T12:17:00+07:00
base: ad5480ce692974408f8d4f8067a71d8b4ec301d1
verdict: pass
---

# Review: The check accepts the questions file that autopilot writes

## Checked

- Spec: all five acceptance items hold, checked after the F1 fix.
  - Fresh setup: `node --test tests/init.test.mjs`, 60 passed.
  - Working tree, staged and refusals: `node --test tests/validate.test.mjs`, 56 passed. Both new
    `questions.md` tests also failed in a scratch copy that carried the validator from the base commit.
  - Version: `node .loom/validate.mjs version` prints `0.3.1`.
  - Copy and instructions: `node --test tests/skills.test.mjs`, 35 passed, and
    `node scripts/sync-skills.mjs` left no change.
  - Pre-merge: `node scripts/check.mjs main`, full suite, 178 passed.
  - Decisions: D1 and D2 (accepted by name, directly in the work item folder, no frontmatter or
    content check), D3 (validator 0.3.1, package version unchanged) and D4 (layout list in
    `AGENTS.md` and the block template) match the diff.
  - Task verify command after the F1 fix: 153 passed.
- Standards: the rules in `AGENTS.md` (named by `CLAUDE.md`): English files and commit messages, the
  configured noreply `user.email`, one commit per task, edits in `skills/` followed by the sync
  command, no file beyond what the task needs, and only loom documents in the work item folder. No
  rule is broken. `node .loom/validate.mjs check` passes.

## Findings

| # | Finding | Severity | Resolution |
|---|---|---|---|
| F1 | Spec: no test in `tests/validate.test.mjs` covered the refusal of `questions.md` in a work item that holds only an interview, which the second acceptance item names; the validator already refused it | minor | fixed in commit d2897a4 |
| F2 | Spec: the layout tree in `README.md` lists the files of a work item without `questions.md` | minor | proposal |

Proposal for F2: add `questions.md` to the work item folder in the layout tree of `README.md`, marked
as written only after an autopilot run that leaves a proposed decision. It lies beyond the spec,
because D4 names only the agent instructions and their template, and no task owns `README.md`.

## Accepted debt

- none
