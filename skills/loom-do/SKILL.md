---
name: loom-do
description: Work a work item one task at a time, with evidence and one commit per task, then review and close it. Use when the user asks to implement, continue, review or finish a work item.
license: MIT
metadata:
  internal: true
---

# loom-do

One task at a time, in this checkout. Chat in the user's language; documents are English.

Adapted from mattpocock/skills (MIT).

## 1. Open

Pick the work item the user named, or the single one that is `active` or `open`; ask when several
qualify. Being asked to work it is the approval: set an `open` spec to `status: active`, unless a
question in it is still undecided, which you ask first. Run `node .loom/validate.mjs check`.

Work on the branch `loom/<id>`, creating it from the current branch if it does not exist. Commit
uncommitted work item documents there first; this commit and the closing one come on top of the one
commit per task. Leave other uncommitted changes out of your commits.

Stop to ask the user only for: an undecided question (new evidence against a settled decision makes
it one), a blocked task, a change outside a task's `owns`
(including another uncommitted change a task needs), and before pushing or opening a pull request.
Otherwise keep going until step 5.

## 2. Next task

Take the lowest-numbered `open` task whose blockers are all `done` or `dropped`. A task `claimed` by
someone else is theirs, and a claim is visible to you only once their branch is pushed, so fetch
before choosing when there is a remote. A `blocked` task needs its blocker resolved first.

- Open tasks remain: go to step 3.
- Every task is `done` or `dropped` and `review.md` is missing or not `pass`: go to step 4.
- Nothing can start: report what blocks what, and stop.

## 3. Work it

1. Set `status: claimed`.
2. Implement the task, changing only the paths in `owns` and the task file. When the work needs more,
   say so and ask before widening `owns`.
3. Run the `verify` command.
4. On success, tick the acceptance items, and under `## Evidence` add one fenced block: the line
   `$ <verify command>`, the output as printed (trim long output to the lines that show the result),
   and the line `exit 0`. Record only what a command actually printed. Set `status: done`.
5. Run `node .loom/validate.mjs check`, then commit the change and the task file as one commit.
6. After two failed attempts, set `status: blocked`, write what failed under `## Notes`, and stop.

Return to step 2.

## 4. Review

You run the review, or the `loom-reviewer` profile when present; the person who merges is the
independent review. Review the diff from the branch point against two things: the spec (every acceptance item, checked by
running or reading, and ticked when it holds) and the repository's written rules. Write `review.md` from `templates/review.md`
beside this file.

A blocking finding becomes a new task file in the same shape as the others, with the next number;
set `verdict: changes-required` and return to step 2. With no blocking finding, set `verdict: pass`
and the spec `status: done`, run the validator, and commit.

## 5. Hand over

Report the tasks closed, the review verdict, and every decision marked `proposed` so the user can
check those choices before merging.

With a git remote, ask before pushing the branch and opening a pull request. A person merges it. The
GitHub CLI is optional: when `gh` is missing or not signed in, print the push command and tell the
user to open the pull request on the hosting site. Without a remote, stop at the commit and report the
branch. End by naming one next step.

## Agents

When `loom-implementer` or `loom-reviewer` profiles exist you may delegate step 3 or step 4 to them.
Status changes, evidence and commits stay with you, and you check their result by running the
commands.
