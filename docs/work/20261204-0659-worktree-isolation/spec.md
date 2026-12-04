---
id: 20261204-0659-worktree-isolation
status: done
created: 2026-12-04T14:22:56+07:00
kind: feature
---

# Run each loom-implement work item in its own git worktree

## Problem

Two loom-implement runs in one checkout share the index and the working tree, so one run's commit can
pick up another run's files. The default branch can also be checked out in only one place, so a second
run cannot merge while the first holds it. The owner cannot start a second work item safely while the
first is still running.

## Decisions

| # | Decision | Why | Source |
|---|---|---|---|
| D1 | Every work item runs in its own worktree, on its own branch named after the work item | Parallel runs never share an index or a working tree | interview 20261204-0659-worktree-isolation, Q15 |
| D2 | Two work items run in parallel only when no owned path overlaps; otherwise the second run stops and names the blocking item | Parallel only where it is safe | interview Q16 |
| D3 | The merge runs from the main checkout, one at a time, under a lock; the existing fast-forward-only rule and stop conditions stay | Merges never interleave and never switch the default branch from a worktree | interview Q17 |
| D4 | Worktrees live inside the repository's loom folder and are git-ignored | The owner chose this over a sibling folder | interview Q18, the owner's answer B |
| D5 | A worktree is removed after a successful merge or a finished branch, and kept when a run stops or blocks | A stopped run can resume; a finished one keeps no copy | interview Q19 |
| D6 | A worktree is removed only when it is clean; a run never forces removal | Uncommitted work must not disappear | scratch test in this session: git refuses to remove a dirty worktree without force |
| D7 | The merge removes the worktree before it deletes the work branch | Git refuses to delete a branch a worktree still holds | scratch test in this session |
| D8 | The lock is created exclusively and records the work item id and the time; the run that created it removes it; a lock left behind stops the merge and names the file for the owner to remove | A crash must not block merges silently, and must not be removed without a person | interview, proposed default for the stale-lock rule |
| D9 | The ignore file lists the worktree folder and the lock, so neither appears in status | Keeps the owner's status clean | consequence of D4, proposed |
| D10 | The overlap check reads owned paths of active work items on the default branch and on each unmerged work branch | Another run's tasks are visible only on its own branch | reviewed by the user, 2026-12-05 |
| D11 | A queued run stops and names the blocking work item; the owner starts it again later | Loom has no scheduler, and the owner orders the runs | reviewed by the user, 2026-12-05 |
| D12 | This work item runs in the main checkout, because the worktree rules do not exist until it is merged | The rules cannot apply to the run that adds them | reviewed by the user, 2026-12-05 |
| D13 | The installed loom-implement copies are refreshed in the source task, and the separate sync task is dropped | The source change and its sync must land together, as the repository requires after any source change | the owner's answer A in this run, after the sync check failed |

Withdrawn: a worktree in a sibling folder outside the repository (interview Q18, option A, recommended
but not chosen by the owner).

## Acceptance

- [ ] The repository's ignore file ignores the worktree folder and the merge lock.
      Check: `git check-ignore -q .loom/worktrees/x && git check-ignore -q .loom/merge.lock`
- [ ] The loom-implement instructions create the worktree on the work branch before the first task,
      resume an existing one, and run every task command and commit inside it.
- [ ] The loom-implement instructions stop before the first task when an owned path overlaps an active
      work item, and name that work item.
- [ ] The merge runs from the main checkout under the lock, removes the worktree before deleting the
      branch, never forces removal, and stops naming the lock file when one already exists.
- [ ] A worktree that is not clean is never removed; the run stops and asks.
- [ ] The phrases the skill tests depend on are still present, and the full test suite passes.
      Check: `node --test tests/*.test.mjs`
- [ ] The installed copies match the skill source, and the validator passes.
      Check: `node .loom/validate.mjs check`
- [ ] The loom-init skill is unchanged.
      Check: `git diff --quiet main -- skills/loom-init`

## Out of scope

- loom-init writing the ignore lines for new setups. That belongs to the loom-init fixes work item.
- The finish modes `do-nothing`, `commit-branch`, `commit-branch-merge` and `commit-branch-merge-push`.
  They belong to the loom-init fixes work item.
- Installing dependencies inside a new worktree.
- A scheduler that starts queued runs.
- Changes to loom-review, loom-autopilot or loom-review-proposed.

## Technical shape

One new ignore file at the repository root, one change to the loom-implement instructions covering the
open, work and merge steps and the stop list, and the installed copies refreshed by the repository's
sync command. Paths and commands belong in the task files.

## Risks and unverified facts

- This run merges into main when its review passes, because the repository's finish value is merge.
  It uses the merge rules as they stand now, since the new rules are what it adds.
- The sync command calls the package runner, which may need network access. Task 03 checks it.
- The sync command rewrites every installed copy. A change outside the loom-implement copies stops the run.
- The lock and the worktree folder are ignored only after the ignore file is merged. Until then the
  main checkout shows the worktree folder as untracked.
- Verified in this session with a scratch repository: a branch can be checked out in one worktree only;
  `git switch` to the default branch from a worktree fails; a fast-forward merge from the main checkout
  works; a branch held by a worktree cannot be deleted; a dirty worktree is not removed without force.
- undecided: none.

## Provenance

- Interview 20261204-0659-worktree-isolation, round 1, answers Q15 to Q19.
- Scratch git experiments in this session, recorded in the risks section above.
