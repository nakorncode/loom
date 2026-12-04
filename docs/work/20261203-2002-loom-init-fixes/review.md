---
work_item: 20261203-2002-loom-init-fixes
created: 2026-12-04T16:25:14+07:00
base: 69a778e
verdict: changes-required
---

# Review: Make setup clearer, add Kiro and loom-review, and offer four finish modes

## Checked

- Spec: every acceptance item, by targeted checks or by reading. The full suite passed 146 of 146 at d9d38d1. The items
  about loom-implement's four modes and its review step do not hold (F1, F2, F4).
- Standards: AGENTS.md (English artifacts, attribution line, skill sources and copies).

## Findings

| # | Finding | Severity | Resolution |
|---|---|---|---|
| F1 | A do-nothing run cannot work: section 3 commits every task, and loom-review reads only committed changes | blocking | fix task 12 |
| F2 | loom-review commits the review file, then loom-implement commits the status, which trips the stop for commits after the verdict | blocking | fix task 12 |
| F3 | Setup fails and leaves a partial state when a path it wrote is ignored by Git | blocking | fix task 13 |
| F4 | The rebase rule breaks the reading order of the merge steps and does not say which lock file is meant | minor | fix task 12 |
| F5 | The text about the review sub-agent contradicts itself: nested sub-agent, who commits, read-only reviewer profiles | minor | fix task 12 |
| F6 | A direct loom-review run can commit in the wrong checkout and leaves the spec ticks uncommitted | minor | fix task 12 |
| F7 | commit-branch-merge-push can publish unpushed commits of the default branch that the work item did not make | minor | fix task 12 |
| F8 | The setup commit takes whole files, so an owner's earlier unstaged edits in a file setup changes go into it | minor | accepted debt |
| F9 | After a run that committed nothing, a rerun can commit the untracked hook alone | minor | fix task 13 |
| F10 | The README still says setup asks three questions, asks the user to commit, and denies any push without asking | minor | fix task 12 |
| F11 | loom-spec-and-implement lists stops that contradict the push mode and omits two stops | minor | fix task 12 |
| F12 | loom-autopilot cites a base check that the merge rules no longer have | minor | fix task 12 |
| F13 | Setup does not report personal Kiro skills; loom-equip and the sync script ignore Kiro | minor | fix task 13 for the report; the rest is accepted debt |
| F14 | The review template and loom-review name different resolutions | minor | fix task 12 |
| F15 | The interview record quotes two labels in Thai | minor | reworded in the commit that records this review |

## Accepted debt

- F8: staging parts of a file would need a patch tool, and the setup commit is easy to inspect.
- F13, the rest: Kiro support in loom-equip and the repository's sync script is outside this spec, which only names the
  Kiro agent flag there.
