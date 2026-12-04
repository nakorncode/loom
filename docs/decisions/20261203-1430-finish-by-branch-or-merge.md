---
id: 20261203-1430-finish-by-branch-or-merge
status: superseded
superseded_by: 20261204-1440-four-finish-modes
created: 2026-12-03T14:30:00+07:00
work_item: 20261203-1423-merge-after-implement
---

# Finish a work item by leaving its branch or merging it, as the repository chooses

## Decision

`loom-implement` runs one task at a time with one commit per task on a branch per work item. A repository setting says how a work item finishes after a passing review. `branch`, the default, leaves the branch, asks before pushing and opening a pull request, and stops at the commit without a remote. `merge` fast-forwards the default branch without asking, deletes the work branch and never pushes. The user's words may choose the other way for one run.

## Why

A person working alone should not spend a turn on every merge, while a team keeps review by a person. Rejected: merging by default, merge commits, merging back into another source branch, pushing after a merge, and a separate pull request mode that repeats `branch`.

## Consequences

In `merge` mode no person checks the work before it reaches the default branch. A merge that is not a clean fast-forward of only this work item stops and asks. Parallelism and worktrees would need a new decision.
