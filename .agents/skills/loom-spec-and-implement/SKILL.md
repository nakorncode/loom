---
name: loom-spec-and-implement
description: Write the spec and tasks from a settled plan, then work every task through review in one run. Use when the user wants to plan and then just have it done, or to spec and implement in one go.
license: MIT
metadata:
  internal: true
---

# loom-spec-and-implement

Two skills in one run. Their instructions live beside this folder; read each file when you reach its
step and follow it. Chat in the user's language; documents are English.

## 1. Spec

Read `../loom-spec/SKILL.md` and follow its sections 1 to 5 for the plan in the interview or the
conversation. Its templates sit beside that file. When it tells you to return, go straight to step 2.

## 2. Implement

Read `../loom-implement/SKILL.md` and follow it for the work item you just wrote, through review and hand
over. Invoking this skill is the approval.

## Stops

Stop to ask the user only for:

- an undecided question, including new evidence against a settled decision and a choice you are less than
  75 percent sure of,
- a blocked task, or a claimed task that may be your own,
- a change outside a task's owned paths,
- a path a task owns that already holds uncommitted changes you did not make,
- uncommitted changes at closing beyond the review record, outside a `do-nothing` run,
- a merge that is not safe, or a conflict beyond the rule of `commit-branch-merge`, where the repository
  finishes by merging,
- a finish value that is not one of the four, or an overlap with another active work item,
- a stale merge lock file that a merge finds, or a worktree that is not clean when it must be removed,
- pushing or opening a pull request, except the push that `commit-branch-merge-push` makes by its own rule.

A choice you are at least 75 percent sure of gets the source `assistant` in the spec and does not stop
the run. Ask the less sure ones together, in one plain chat round numbered `S1`, `S2` with a
recommendation each, as section 1 of loom-spec describes.

## Report

Finish with the work item, its commits, the review verdict, and every decision with the source
`assistant`, listed for information. None of them waits for a later review.

## Next step

End with one recommended command and at most two alternatives, each on its own line in a code block
and written for the harness in use: `/name` in Claude Code, `$name` in Codex, `@name` in OpenCode.
Add the work item id when there is one. Start none of them yourself.

Running both steps is what invoking this skill asks for. At the end recommend
`loom-roadmap` when `docs/ROADMAP.md` has items left, otherwise `loom-interview` for the next piece
of work.
