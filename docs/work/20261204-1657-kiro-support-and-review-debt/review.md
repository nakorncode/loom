---
work_item: 20261204-1657-kiro-support-and-review-debt
created: 2026-12-04T17:32:00+07:00
base: feb53a9
verdict: pass
---

# Review: Finish Kiro support and close the debt left by the setup review

## Checked

- Spec: every acceptance item, by targeted checks, scratch reproductions or reading. The full suite passed 171 of 171 at
  e42b55a. The closing rules were read through for each of the four finish modes.
- Standards: AGENTS.md (English artifacts, one commit per task with a noreply address, skill sources and copies).

## Findings

| # | Finding | Severity | Resolution |
|---|---|---|---|
| F1 | In a repository without a commit, a hook that edits a file and fails makes setup's unstage fail silently, so every path stays staged while setup says it unstaged them | blocking | fixed in commit f1e4dcf |
| F2 | A direct review that read uncommitted work can pass and lead loom-implement to commit only the record and merge without that work | blocking | fixed in commit 287a3da |
| F3 | The setup script ignores the exit status of the Git calls that list and check its paths | minor | fixed in commit f1e4dcf |
| F4 | A new ignored file that setup writes into a partly tracked skill folder is left out of the commit without a note | minor | accepted debt |
| F5 | The skill helper compares copies as UTF-8 text, so two different binary files can compare equal | minor | fixed in commit f1e4dcf |
| F6 | The closing guard names no exception, so it stops every passing do-nothing run | blocking | fixed in commit e42b55a |
| F7 | The stop lists of loom-implement and loom-spec-and-implement omit the closing guard | minor | fixed in commit e42b55a |
| F8 | A skill folder that is a symbolic link would probably stop setup at the ignore check instead of at staging; not reproduced | minor | accepted debt |
| F9 | Task 09 repeats a note line after its evidence block | minor | fixed in commit bd01b35 |
| F10 | loom-autopilot does not say where its question index is written before the merge; written in the worktree, it stops an unattended run | minor | proposal |

## Proposals

- F10: have loom-autopilot create `questions.md` after the merge, on the default branch, in the commit that already
  records the item's commits. It is beyond the spec because no task owns that skill. Before this work item such a run
  stopped later, when the merged worktree could not be removed.

## Accepted debt

- F4: reaching it needs a skill folder that is both ignored and partly tracked, and Git keeps the file out as the rule
  asks.
- F8: staging a path beyond a symbolic link already fails in Git, so setup could not commit such a layout before.
