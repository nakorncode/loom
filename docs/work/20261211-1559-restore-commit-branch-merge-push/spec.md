---
id: 20261211-1559-restore-commit-branch-merge-push
status: active
created: 2026-12-11T15:59:00+07:00
kind: feature
---

# Restore the finish mode commit-branch-merge-push, which pushes only after the owner says yes

## Problem

The finish mode `commit-branch-merge-push` was retired, so `loom-implement` now stops on it and loom-init
no longer offers it. The owner wants it back: a run that merges the finished work into the default branch
and then pushes it, but only after the owner has agreed to the push in chat.

## Decisions

| # | Decision | Why | Source |
|---|---|---|---|
| D1 | Restore `commit-branch-merge-push` as a fourth finish value. loom-init Q1 offers it as option D, and every skill that lists the finish modes names all four. | The owner asked for the value to return. | the user's words, 2026-12-11 |
| D2 | Under this value a run does what `commit-branch-merge` does: fast-forward merge, the same stops, the same safety checks. Then it asks the owner in chat before any push, and pushes the default branch only on a yes given in that run. | Keeps the rule that a push always waits for the owner, from `20261208-0926-loom-installs-only-markdown`. | assistant, consistent with the push rule of `20261208-0926-loom-installs-only-markdown` |
| D3 | `loom-autopilot` treats this value as `commit-branch-merge`: it merges and prints the push command with the commits it would publish, and never pushes, because no one is there to answer. | An unattended run cannot get the owner's yes. | assistant, consistent with the unattended rule of `loom-autopilot` |
| D4 | The recommended option in loom-init Q1 stays B, `commit-branch`. | The owner keeps the default. | assistant, unchanged from the current menu |
| D5 | The change is recorded as a new decision that amends the finish-mode list of `20261208-0926-loom-installs-only-markdown`. The old record keeps its other parts and stays `in-force`. | A finish mode is a decision; the old list must not go on contradicting the new one. | assistant |

Withdrawn: none.

## Acceptance

- [ ] loom-init Q1 in `skills/loom-init/SKILL.md` lists option D `commit-branch-merge-push`, and the line `Finish mode:` choices name four values. Check: `grep -n "commit-branch-merge-push" skills/loom-init/SKILL.md`.
- [ ] `skills/loom-implement/SKILL.md` names four finish modes and no longer calls the value retired. Check: `grep -n "retired" skills/loom-implement/SKILL.md` prints nothing.
- [ ] The finish-mode lists in `skills/loom-review/SKILL.md`, `skills/loom-release/SKILL.md`, `skills/loom-guide/SKILL.md` and `skills/loom-autopilot/SKILL.md` name the fourth value. Check: `grep -c "commit-branch-merge-push" <each file>` is at least 1 in each.
- [ ] `skills/loom-autopilot/SKILL.md` says that the value never pushes unattended. Check: `grep -n "never push" skills/loom-autopilot/SKILL.md`.
- [ ] `README.md` describes the fourth value in its finish-mode section. Check: `grep -n "commit-branch-merge-push" README.md`.
- [ ] A decision record `docs/decisions/20261211-1559-restore-commit-branch-merge-push.md` exists with `status: in-force` and `work_item` set to this id.
- [ ] The copies in `.claude/skills/` and `.agents/skills/` match the sources after `node scripts/sync-skills.mjs`. Check: the sync runs without error and `git status` shows only the copies it wrote.
- [ ] `node --test tests/*.test.mjs` passes. Check: the run's totals show no failing test.

## Out of scope

- Changing the default finish mode, which stays `commit-branch` in the template.
- Adding any push to a script, hook or CI file. loom installs only Markdown.
- Editing the global copy of loom-init under the user's home folder. That is a separate step after the merge.

## Technical shape

Markdown only. Each skill file names the finish modes in its own words, so the change touches the same
lines in several skills and the README. No code, no script and no generated file except the copies that
`scripts/sync-skills.mjs` writes.

## Registration points

- `skills/loom-init/SKILL.md`: Q1 options and the line about the finish mode in the instruction file. Task 01.
- `skills/loom-implement/SKILL.md`: section 5 finish-mode list and the retired-value sentence. Task 02.
- `skills/loom-review/SKILL.md`, `skills/loom-release/SKILL.md`, `skills/loom-guide/SKILL.md`: finish-mode lists. Task 03.
- `skills/loom-autopilot/SKILL.md`: finish-mode handling and the unattended rule. Task 04.
- `README.md`: finish-mode section. Task 05.
- `docs/decisions/`: new decision record. Task 05.
- `.claude/skills/` and `.agents/skills/`, written by the sync. Task 06.
- `tests/skills.test.mjs`: names skills and compares copies; not touched, the sync and the test run cover it. Task 06.
- `skills/loom-init/templates/agents-block.md` and the loom block of `AGENTS.md`: not touched, they name only the default value.

## Risks and unverified facts

- The retirement record of `commit-branch-merge-push` is not in `docs/`; its removal may have been a single
  commit. Checked: `docs/decisions/20261210-0735-lettered-next-actions-menu.md` still mentions the value,
  and no decision retires it. Nothing in the change depends on that record.
- The checkout has a remote `origin`, but the push path of this value must not run here, because a push waits
  for the owner. The check is the text and the stop rules, read in the skill files.

## Provenance

- The user's words, 2026-12-11: restore `commit-branch-merge-push`.
- `docs/decisions/20261208-0926-loom-installs-only-markdown.md`: the three-mode list and the push rule this work amends.
- `docs/decisions/20261210-0735-lettered-next-actions-menu.md`: mentions the value in its push exception.
