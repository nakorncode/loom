---
work_item: 20261204-0659-worktree-isolation
created: 2026-12-04T14:30:44+07:00
base: 4af1f8d161bdcdf8c30028b0200dc127d5bb7901
verdict: pass
---

# Review: Run each loom-implement work item in its own git worktree

## Checked

- Spec: all eight acceptance items were checked by reading the diff and running the suite. The ignore
  file, the worktree lifecycle, the overlap stop, the merge under the lock, the clean-worktree rule, the
  test phrases and the installed copies are met. The loom-init skill is unchanged.
- Standards: the fast-forward-only rule, the no-merge-commit rule and the no-push rule are kept. The
  installed copies were refreshed with the sync command. The full test suite passed, 126 of 126, in
  the first run and again after the fix.
- Re-review after the fix: the lock is released on every exit after it is taken, the failure report
  comes after the release, a stop at the lock step leaves another run's lock alone, and a stop at step c
  has written recovery.

## Findings

| # | Finding | Severity | Resolution |
|---|---|---|---|
| F1 | Step e of the merge was skipped when an earlier step stopped, which could leave the lock in place. | blocking | fixed in commit eb3de6c |
| F2 | The failure paragraph came after step e and did not mention the lock. | blocking | fixed in commit eb3de6c |
| N1 | A stop at step c had no written recovery. | minor | fixed in commit eb3de6c |
| N2 | The overlap check does not say what to do when another work item's branch cannot be read. | minor | accepted debt, see below |

## Accepted debt

- N2: an unreadable branch of another work item is not yet defined as a stop or a skip. Left for a later
  work item, because no branch in this repository is unreadable today.
- Wording: step c says "stop and ask" before "go to step e", which reads looser than "release the lock,
  then stop and ask". The meaning is correct; left as written.
- A crash or interrupt between steps a and e leaves a stale lock. The stale-lock stop at step a asks the
  owner to remove it, which is the designed recovery.
- The recovery sentence in the failure paragraph is long. Its content is complete; left as written.
