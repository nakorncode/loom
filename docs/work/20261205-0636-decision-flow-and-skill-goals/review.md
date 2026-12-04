---
work_item: 20261205-0636-decision-flow-and-skill-goals
created: 2026-12-05T06:56:00+07:00
base: 29b8fa2
verdict: pass
---

# Review: Ask during the work, review in one summary, and match each skill to its goal

## Checked

- Spec: every acceptance item by reading in the first pass; the second pass read the fix commit for
  F1 to F6. The full suite passed 176 of 176 on that commit.
- Standards: AGENTS.md and the decision records in force.
- Not covered by a test: a single document folder path that is a file while `docs` is a folder, which
  was checked by reading.

## Findings

| # | Finding | Severity | Resolution |
|---|---|---|---|
| F1 | The managed block that setup ships still says autopilot decides open questions as proposed | blocking | fixed in commit af40744 |
| F2 | This repository's copy of the managed block says the same | minor | fixed in commit af40744 |
| F3 | The README says documents appear only when work needs them, while setup now creates four folders | minor | fixed in commit af40744 |
| F4 | Autopilot delegates every task, against the rule that tiny tasks are done directly | minor | fixed in commit af40744 |
| F5 | The review of proposed decisions does not say how a keep and a revert of one item interact | minor | fixed in commit af40744 |
| F6 | A file where a document folder belongs stops setup halfway or is skipped silently | minor | fixed in commit af40744 |
| F7 | One review commit can hold rows of several work items, and the offer to revert it does not say that the other keeps are undone too | minor | accepted debt |
| F8 | The edited README line is not wrapped like the text around it | minor | accepted debt |

## Accepted debt

- F7: it matters only when a revert hits a conflict; the conflict itself is reported and nothing is
  forced.
- F8: layout only.
