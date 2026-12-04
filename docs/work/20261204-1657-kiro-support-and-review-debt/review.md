---
work_item: 20261204-1657-kiro-support-and-review-debt
created: 2026-12-04T17:21:25+07:00
base: feb53a9
verdict: changes-required
---

# Review: Finish Kiro support and close the debt left by the setup review

## Checked

- Spec: every acceptance item, by targeted checks, scratch reproductions or reading. The full suite passed 169 of 169 at
  fa3f05a. The item about a staging or commit failure holds only in part (F1).
- Standards: AGENTS.md (English artifacts, one commit per task with a noreply address, skill sources and copies).

## Findings

| # | Finding | Severity | Resolution |
|---|---|---|---|
| F1 | In a repository without a commit, a hook that edits a file and fails makes setup's unstage fail silently, so every path stays staged while setup says it unstaged them | blocking | fix task 07 |
| F2 | A direct review that read uncommitted work can pass and lead loom-implement to commit only the record and merge without that work | blocking | fix task 08 |
| F3 | The setup script ignores the exit status of the Git calls that list and check its paths | minor | fix task 07 |
| F4 | A new ignored file that setup writes into a partly tracked skill folder is left out of the commit without a note | minor | accepted debt |
| F5 | The skill helper compares copies as UTF-8 text, so two different binary files can compare equal | minor | fix task 07 |
| F6 | The closing guard names no exception, so it stops every passing do-nothing run | blocking | fix task 09 |
| F7 | The stop lists of loom-implement and loom-spec-and-implement omit the closing guard | minor | fix task 09 |
| F8 | A skill folder that is a symbolic link would probably stop setup at the ignore check instead of at staging; not reproduced | minor | accepted debt |

## Accepted debt

- F4: reaching it needs a skill folder that is both ignored and partly tracked, and Git keeps the file out as the rule
  asks.
- F8: staging a path beyond a symbolic link already fails in Git, so setup could not commit such a layout before.
