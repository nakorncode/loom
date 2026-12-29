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
| D1 | Large work always runs in a worktree. Small work moves to one when the project folder shows that it is busy. | The owner chose Q1 = A: no session switches the branch of the project folder any more, and small work stays fast. |
| D2 | The agent checks, decides and creates the worktree itself, then says so in one line. It stays in the folder when the request continues the unfinished work that is there. | The owner chose Q2 = A: "decide and carry it out yourself". A new worktree does not receive uncommitted work. |
| D3 | Use the harness's own worktree feature first, and `git worktree` when it has none. | The owner chose Q3 = A. |
| D4 | Finished work is brought back with a fast-forward in the project folder when that folder is on the default branch and Git accepts it. Otherwise the branch is kept and the owner is told. | The owner chose Q4 = A. |
| D5 | The project folder is busy when it holds uncommitted work or is not on the default branch. | The owner chose Q5 = A. |
| D6 | Plan rows, work files, ideas and ids are written in the project folder when it is on the default branch, committing only the session's own files at once. Otherwise they are written in the worktree. | The owner chose Q6 = A: every session sees the same documents. |
| D7 | The rule goes into the `loom.md` template and `docs/LOOM.md`, and the steps into `loom-do`. | The owner chose Q7 = A: the problem also arises when no skill is invoked. |
| D8 | A work item whose branch is open in another worktree is skipped, and the owner is told. Named by the owner, it is continued in that worktree. | The owner chose Q8 = A: `git worktree list` already shows it, with no claim file. |

The decisions above are recorded in `docs/decisions/20261229-1559-worktrees-for-parallel-work.md`. No skill or template follows it yet.

## Done when

## Tasks

## Result
