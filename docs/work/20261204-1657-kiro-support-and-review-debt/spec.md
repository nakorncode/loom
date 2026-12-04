---
id: 20261204-1657-kiro-support-and-review-debt
status: done
created: 2026-12-04T16:57:48+07:00
kind: fix
---

# Finish Kiro support and close the debt left by the setup review

## Problem

A repository that configures Kiro gets the shared skills at setup, but a skill that its owner creates later never
reaches Kiro: the skill helper copies to the Claude Code folder only and neither checks nor reports Kiro's folders.
The repository's own sync command would pass the package runner a name it does not know for Kiro.

The review of the setup fixes also left smaller gaps. Setup's note after a failed check misleads about ignored
folders, a tracked file inside an ignored folder stops the setup commit halfway, and three review and hand-over rules
leave a case unanswered.

## Decisions

| # | Decision | Why | Source |
|---|---|---|---|
| D1 | Setup keeps committing whole files, including an owner's uncommitted edits in a file that setup changes | The owner chose to keep the current behaviour | the owner's answer, 2026-12-04, on finding F8 |
| D2 | The skill helper copies a repository skill into Kiro's project folder when Kiro is configured, and counts Kiro's personal folder as a place that can shadow a skill | Kiro reads its own folder | decision record 20261204-1441-kiro-without-agent-profiles |
| P1 | The helper's check reports a Kiro copy that is missing or differs from the shared copy | The validator does not look at Kiro's folder, and changing the validator is not part of this work | reviewed by the user, 2026-12-05 |
| P2 | The repository's sync command passes the package runner its own name for Kiro and refreshes Kiro's folder only when Kiro is configured | The command must work if this repository ever adds Kiro | reviewed by the user, 2026-12-05 |
| P3 | After a failed check, setup's note lists the ignored paths as ones to commit after the ignore rule is removed, and speaks of a skill folder only when an ignored path is one | The owner needs the whole list, with the real cause | reviewed by the user, 2026-12-05 |
| P4 | Setup commits a change to a tracked file even when an ignore rule matches it. When staging fails, it leaves nothing of its own staged | Git still tracks the file, and a half-staged index looks like the owner's own work on the next run | reviewed by the user, 2026-12-05 |
| P5 | The stop list of the combined spec and implement skill names every stop that the implement skill has | A list that says "only" must be complete | reviewed by the user, 2026-12-05 |
| P6 | A direct review that finds uncommitted work in the work item's worktree commits nothing, whatever the saved finish value, and says so | A finish mode chosen in words for one run is not saved anywhere, and a commit could take that work with it | reviewed by the user, 2026-12-05 |
| P7 | A failing direct review says that it writes no task and that the implement skill reviews again and writes it. When another checkout already holds the work branch, the review works there | Both cases were left unanswered | reviewed by the user, 2026-12-05 |
| P8 | The setup commit asks Git about its paths in batches | Asking once per path nearly doubled the time of a setup run | reviewed by the user, 2026-12-05 |
| P9 | loom-implement stops before closing when the worktree holds uncommitted changes beyond the review record, and a passing direct review of such work asks for it to be committed first | Otherwise a merge could leave out work that the review read | reviewed by the user, 2026-12-05 |

Withdrawn: leaving the files with uncommitted edits out of the setup commit; making setup commit nothing in that case.

## Acceptance

- [x] With Kiro configured, the skill helper's sync copies a repository skill into Kiro's project folder.
      Check: `node --test tests/equip.test.mjs`
- [x] With Kiro configured, the helper's check reports a missing Kiro copy and a differing one, and its personal
      folders include Kiro's. Check: `node --test tests/equip.test.mjs`
- [x] The equip skill names Kiro's folder wherever it speaks of the copies of a repository skill. Check: reading it
- [x] With Kiro configured, the repository's sync command installs into Kiro's folder under the runner's name for it.
      Check: `node --test tests/sync.test.mjs`
- [x] After a failed check, setup's note lists the ignored paths apart and mentions a skill folder only when one is
      ignored. Check: `node --test tests/init.test.mjs`
- [x] A changed tracked file that an ignore rule matches goes into the setup commit, and a staging failure leaves
      nothing that setup staged. Check: `node --test tests/init.test.mjs`
- [x] A first setup run with three harnesses makes at most 130 git calls. Check: `node --test tests/init.test.mjs`
- [x] The stop list of the combined skill names a stale merge lock and a worktree that is not clean at removal.
      Check: reading it
- [x] The review skill says that a direct run commits nothing when the worktree holds uncommitted work. Check: reading it
- [x] Neither skill lets a finish mode that commits close an item over uncommitted work beyond the review record.
      Check: reading both
- [x] The review skill says what follows a failing direct review, and where it works when the work branch is checked
      out elsewhere. Check: reading it
- [x] The installed copies match their sources, the validator passes, and the full suite passes.
      Check: `node scripts/sync-skills.mjs && node .loom/validate.mjs check && node --test tests/*.test.mjs`

## Out of scope

- Changes to the validator, including a check of Kiro's folder.
- Adding Kiro to this repository's own configured harnesses.
- Changing what the setup commit takes from a file that holds the owner's edits (D1).

## Technical shape

The skill helper gains a list of extra copy folders taken from the configured harnesses, used by its sync and check
commands, and Kiro's personal folder joins its list. The sync command maps one harness name to the runner's target and
adds Kiro's folder to the folders it refreshes. Setup changes only its commit step and its note after a failed check.
The two skill texts change in their stop list, input, fix and next-step parts. A last task refreshes the installed
copies and runs the whole suite.

## Risks and unverified facts

- The sync command's tests run the real package runner, which needs network access.
- Kiro itself has not been run against these folders; its behaviour follows its documentation.

## Provenance

- Review of work item 20261203-2002-loom-init-fixes: findings F8, F13 and F16 to F20.
- Decision record 20261204-1441-kiro-without-agent-profiles.
