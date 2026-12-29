---
name: loom-next
description: Say what to do next in a project and which loom skill does it, from what the folder holds, changing nothing. Use when the owner asks what now, where things stand, or how to start.
license: MIT
---

# loom-next

Read, then recommend. Write nothing and start no other skill. Talk in the primary language.

## Read

`docs/LOOM.md`, `docs/GOAL.md`, `docs/PLAN.md`, the `status` of each file in `docs/work/`, the open entries of
`docs/CHOICES.md`, `git status`, `git worktree list`, the `loom/*` branches and whether there is a remote. A
work item whose branch another worktree has open is in another session's hands: say so, and recommend it only
to an owner who wants to take it over.

## Choose

The first match wins:

| What you see | Recommend |
|---|---|
| no `docs/LOOM.md` | `loom-init` |
| a work file that is `blocked` | say what blocks it, then `loom-do <id>` |
| a work file that is `active` or `open` | `loom-do <id>` |
| open entries in `docs/CHOICES.md` | `loom-confirm` |
| no `docs/GOAL.md` | `loom-goal` |
| rows that are `todo` | `loom-do <Pn>`, or `loom-autopilot` for several clear rows |
| no `docs/PLAN.md` | `loom-plan` |
| none of these | `loom-interview` for something new |

Alternatives worth offering when they fit: `loom-tools` when tools are not chosen, `loom-github` when there
is no remote, `loom-research` for a question that needs facts, `loom-plan` to clean up finished rows, `loom-audit` when
much was built since the documents were last checked, and
`loom-handoff` to stop and go on later.

## Answer

Say in three or four plain lines where the project stands, what to do next and what that will give. Mention
uncommitted or unpushed work when there is any. Then the next-actions menu.
