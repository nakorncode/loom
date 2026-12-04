---
work_item: 20261203-2047-roadmap-autopilot
created: 2026-12-04T14:09:26+07:00
base: 3460b92
verdict: pass
---

# Review: Add loom-autopilot and loom-review-proposed

## Checked

- Spec: every acceptance item was checked by reading the files, not only the task evidence.
  - Both skill sources exist with the required frontmatter, and each description has `Use when` and no colon followed by a space.
  - `loom-review-proposed` lists `proposed` rows from every work item and reverts only after a yes in the same turn (its revert section).
  - `loom-autopilot` states the hard stops (D10), the other stops (D11), the per-item merge (D4), the no-nesting rule (D6), and the status line with its `stop` field (D5).
  - The installed copies under the two agent folders equal their sources (`diff -r`), and `skills-lock.json` gained only the two entries.
  - The managed table in the template and in the repository's agent instructions is identical, and both new skills are listed.
  - `node .loom/validate.mjs check` prints `documents ok`.
- Standards: AGENTS.md rules. One commit per task; sources edited under `skills/`, never the copies; documents in English; no push and no pull request; the two new skills carry no adapted-material line, so no attribution line is needed.
- Tests: the full suite (`node --test`) ran after the last fix: 126 tests, 126 pass, 0 fail, exit 0. A DeprecationWarning (DEP0190) appeared in the run. It was not investigated and is not changed by this work item.

## Findings

| # | Finding | Severity | Resolution |
|---|---|---|---|
| F1 | The init script's installed skill list lacked the two new names, so the init test failed and loom-init users would not receive the skills. | blocking | Fixed in task 03 (commit `a8bb89f`). The user agreed to widen that task's owned paths to the init script. |
| F2 | The autopilot status line had no field for a stop, so the goal judge could not see that a run ended on a hard stop. | blocking | Fixed in task 05 (commit `a45f53c`): the line gained `stop <reason or none>`, and `next` is `none` when a stop is set. |
| F3 | The autopilot status line restated the three rules, which contradicted the one-line shape. | minor | Fixed in task 05 (commit `a45f53c`). |
| F4 | The review skill's Next step always recommended `/loom-implement <id>`, and the autopilot Next step named Claude Code only. | minor | Fixed in task 05 (commit `a45f53c`). |
| F5 | The spec was still `active` and no review existed. | minor | Resolved by this review: the spec is `done`. |

## Accepted debt

- Task 02's acceptance item says "The run sets the finish value to `merge` for this run only". The skill is stricter: it stops and asks when `.loom/config.json` says anything else. The skill's behaviour is kept, and the task text was not reworded because closed tasks stay as they were.
- A blocked task that ends the run is listed under `blocked`, and the skill does not say whether the `stop` field is also set. Either reading ends the run on the status line, so the goal judge still sees the end. A one-sentence addition to section 7 of the autopilot skill would make it explicit; it is not required for the merge.
- The first trial run on two small roadmap rows has not been made. It is a separate step after this work item. It will also settle whether the validator accepts `questions.md` inside a work item folder, which was unverified when the spec was written.
- Decisions D8, D11 and D13 in the spec are `proposed` by the assistant and await the user's confirmation.
