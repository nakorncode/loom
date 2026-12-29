---
status: open
created: 2026-12-29T15:54:33+07:00
---

# Parallel sessions in one project do not disturb each other

## Problem

No loom rule says what to do when another agent or unfinished work already occupies the project folder. A
branch switch by one session moves the other one too, and two sessions can take the same work item or issue the
same id. The owner wants a check before any work starts, and a worktree when it is needed (idea I5).

## Facts

| Fact | Source |
|---|---|
| No loom skill, template or decision mentions worktrees or other sessions | verified: search of this repository, 2026-12-29 |
| A branch checked out in one worktree cannot be switched to in another | verified: scratch repository, `git switch main` |
| A linked worktree cannot push or fetch into the branch the main folder has checked out | verified: scratch repository |
| `git merge --ff-only` run in the main folder works while it holds an untracked file | verified: scratch repository |
| A new worktree does not receive uncommitted or untracked files | verified: scratch repository |
| Git cannot show whether another agent is using a clean folder | unverified: no git command was found that reports it |

## Decisions

| # | Decision | Why |
|---|---|---|

## Done when

## Tasks

## Result
