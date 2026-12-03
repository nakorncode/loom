---
id: 20261203-0947-sequential-work-on-a-branch
status: superseded
superseded_by: 20261203-1031-sequential-work-on-a-branch
created: 2026-12-03T09:47:00+07:00
work_item: 20261203-0801-build-loom
---

# Work one task at a time on a branch, and let a person merge

## Decision

`loom-do` runs one task at a time with one commit per task on a branch per work item, asks before pushing and opening a pull request, and stops at the commit without a remote.

## Why

The same behaviour on every harness, through CI and review. Rejected: parallel tasks, local merge, and always stopping at the commit.

## Consequences

Parallelism and worktrees would need a new decision.
