---
work_item: 20261203-2002-loom-init-fixes
created: 2026-12-04T16:39:13+07:00
base: 69a778e
verdict: pass
---

# Review: Make setup clearer, add Kiro and loom-review, and offer four finish modes

## Checked

- Spec: every acceptance item, by targeted checks or by reading, in two review passes. The full suite passed 153 of 153
  at 6758b2b, and a setup run with Kiro in a new scratch repository exited 0 with a `chore: set up loom` commit and a
  clean status.
- Standards: AGENTS.md (English artifacts, attribution line, skill sources and copies).
- The first pass at d9d38d1 returned changes-required (F1 to F15). The second pass checked the fixes and each finish
  mode, found no blocking finding, and added F16 to F20.

## Findings

| # | Finding | Severity | Resolution |
|---|---|---|---|
| F1 | A do-nothing run cannot work: section 3 commits every task, and loom-review reads only committed changes | blocking | fixed in commit a6e703a |
| F2 | loom-review commits the review file, then loom-implement commits the status, which trips the stop for commits after the verdict | blocking | fixed in commit a6e703a |
| F3 | Setup fails and leaves a partial state when a path it wrote is ignored by Git | blocking | fixed in commit 6758b2b |
| F4 | The rebase rule breaks the reading order of the merge steps and does not say which lock file is meant | minor | fixed in commit a6e703a |
| F5 | The text about the review sub-agent contradicts itself: nested sub-agent, who commits, read-only reviewer profiles | minor | fixed in commit a6e703a |
| F6 | A direct loom-review run can commit in the wrong checkout and leaves the spec ticks uncommitted | minor | fixed in commit a6e703a |
| F7 | commit-branch-merge-push can publish unpushed commits of the default branch that the work item did not make | minor | fixed in commit a6e703a |
| F8 | The setup commit takes whole files, so an owner's earlier unstaged edits in a file setup changes go into it | minor | accepted debt |
| F9 | After a run that committed nothing, a rerun can commit the untracked hook alone | minor | fixed in commit 6758b2b |
| F10 | The README still says setup asks three questions, asks the user to commit, and denies any push without asking | minor | fixed in commit a6e703a |
| F11 | loom-spec-and-implement lists stops that contradict the push mode and omits two stops | minor | fixed in commit a6e703a |
| F12 | loom-autopilot cites a base check that the merge rules no longer have | minor | fixed in commit a6e703a |
| F13 | Setup does not report personal Kiro skills; loom-equip and the sync script ignore Kiro | minor | report fixed in commit 6758b2b; the rest is accepted debt |
| F14 | The review template and loom-review name different resolutions | minor | fixed in commit a6e703a |
| F15 | The interview record quotes two labels in Thai | minor | fixed in commit 0d5697b |
| F16 | After a failed check, the note leaves ignored folders out of the list to commit and names a skill folder even when another path is ignored | minor | accepted debt |
| F17 | A tracked file inside an ignored folder still makes the setup commit fail partway | minor | accepted debt |
| F18 | The stop list of loom-spec-and-implement omits a stale merge lock and an unclean worktree | minor | accepted debt |
| F19 | A do-nothing choice made for one run is not seen by a later direct review | minor | accepted debt |
| F20 | loom-review does not say what follows a failing direct review, or a refused worktree add | minor | accepted debt |

## Accepted debt

- F8: staging parts of a file would need a patch tool, and the setup commit is easy to inspect.
- F13, the rest: Kiro support in loom-equip and the repository's sync script is outside this spec, which only names the
  Kiro agent flag there.
- F16 to F20: none gives a wrong result in a common case, and a further fix round would need another review.
