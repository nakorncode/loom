---
id: 20261204-1440-four-finish-modes
status: in-force
superseded_by: none
created: 2026-12-04T14:40:00+07:00
work_item: 20261203-2002-loom-init-fixes
---

# Finish a work item in one of four modes that the repository chooses

## Decision

The repository saves one finish value, which says how a work item ends after a passing review.
`do-nothing` leaves the finished code uncommitted in the work item's worktree. `commit-branch`, the
default, leaves the work branch with its commits and removes the worktree. `commit-branch-merge`
fast-forwards the default branch after resolving only non-overlapping text conflicts, and never pushes.
`commit-branch-merge-push` does the same and then pushes the default branch without asking. Setup
converts the earlier values `branch` and `merge` once, to `commit-branch` and `commit-branch-merge`.

## Why

An owner who works alone wants the merge without a turn for each one. A team keeps a person on the
merge, so the default leaves the branch. An automated project wants the whole cycle. `do-nothing` lets
an owner read the finished work before any commit, which breaks the one-commit-per-task rule for that
run. Rejected: new labels on the old values, because the saved names would still say less than their
labels; merge commits, which the fast-forward rule forbids.

## Consequences

Only `commit-branch-merge` and `commit-branch-merge-push` change the default branch without a person,
and both keep the stop conditions that do not concern conflicts. Later work on the merge procedure, on
loom-autopilot and on setup must read these four values, and must stop on any other one. This record
supersedes 20261203-1430-finish-by-branch-or-merge.
