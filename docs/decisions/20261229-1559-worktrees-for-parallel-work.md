---
id: 20261229-1559-worktrees-for-parallel-work
status: in-force
superseded_by: none
created: 2026-12-29T15:59:30+07:00
work_item: 20261229-1554-worktree-for-parallel-work
---

# A loom session does not disturb other work in the project folder

## Decision

Large work always runs in a Git worktree. Small work moves to one when the project folder is busy: it holds
uncommitted work or is not on the default branch. A request that continues the unfinished work there stays in
the folder. The agent checks, decides and creates the worktree without asking, says so in one line, and uses
the harness's own worktree feature before `git worktree`.

Plan rows, work files, ideas and ids are written in the project folder when it is on the default branch,
committing only the session's own files at once, and otherwise in the worktree. A work item whose branch is
open in another worktree is skipped and the owner is told; one the owner names is continued there.

Finished work is brought back with a fast-forward in the project folder when it is on the default branch and
Git accepts it. Otherwise the branch is kept and the owner is told.

## Why

The owner runs several sessions in one project and wants none of them to disturb another. Rejected: a
worktree for every piece of work; asking before making one; writing shared documents on the branch; claim
files.

## Consequences

Two small pieces of work can still collide in a folder that looks clean, because Git does not show who else is
using it. A fast-forward changes files in the project folder that another session may be reading.
