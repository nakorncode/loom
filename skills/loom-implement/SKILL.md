---
name: loom-implement
description: Work a work item one task at a time, with evidence and one commit per task, then review and close it. Use when the user asks to implement, continue, review or finish a work item.
license: MIT
metadata:
  internal: true
---

# loom-implement

One task at a time, in this checkout. Chat in the user's language; documents are English.

Adapted from mattpocock/skills (MIT).

## 1. Open

Pick the work item the user named, or the single one that is `active` or `open`; ask when several
qualify. Being asked to work it is the approval: set an `open` spec to `status: active`, unless a
question in it is still undecided, which you ask first. A line in the spec starting with
`undecided:` is an undecided question. A work item with no task files goes back to `loom-spec`.
When `docs/ROADMAP.md` exists, run `node .loom/validate.mjs roadmap` first. Run
`node .loom/validate.mjs check`.

Overlap check, before anything else is done: list the owned paths (`owns` of the task files) of this
work item's tasks that are not `done` or `dropped`. For every other work item whose spec `status` is
`active`, read its task files from the default branch and from every `loom/*` branch (for example
`git show <branch>:docs/work/<id>/tasks/<file>`), and take the owned paths of its tasks that are not
`done` or `dropped`. If any owned path of this work item equals or sits inside an owned path of another
active work item, stop and name that work item and the overlapping path. Do not wait and do not
schedule a later run.

Work on the branch `loom/<id>` in a git worktree of its own:
- In the main checkout: if `loom/<id>` does not exist, create it from the current branch. Then, on
  `loom/<id>`, commit first the uncommitted documents this work item created or changed: its folder,
  `docs/ROADMAP.md`, its decision records, `docs/decisions/INDEX.md`, its research records and `GLOSSARY.md`;
  this commit and the closing one come on top of the one commit per task. Then switch the main checkout
  back to the branch it was on before. Leave other uncommitted changes out of your commits.
- If a worktree folder `.loom/worktrees/<id>` already exists, resume it and check that it is on
  `loom/<id>`. Otherwise add it with `git worktree add .loom/worktrees/<id> loom/<id>`.
- Every later command, every status change and every commit of this run happens inside that worktree
  folder. Leave other uncommitted changes of the main checkout alone.

Stop to ask the user only for: an undecided question (new evidence against a settled decision makes
it one), a blocked task, a claimed task that may be your own,
a change outside a task's `owns` (including another uncommitted change a
task needs), a path in a task's `owns` that already holds uncommitted changes you did not make, a merge
that is not safe (step 5), an overlap with another active work item (naming it), a stale lock file that
a merge finds (naming it), a worktree that is not clean when it must be removed, and before pushing or
opening a pull request. Otherwise keep going until
step 5.

## 2. Next task

Take the lowest-numbered `open` task whose blockers are all `done` or `dropped`. A task `claimed` by
someone else is theirs, and a claim is visible to you only once their branch is pushed, so fetch
before choosing when there is a remote.
A `claimed` task that nobody else is shown to hold, claimed in this checkout or by a commit of this
user, may be your own interrupted run: show what it changed and ask whether to resume it. On yes,
continue at step 3 with that task. A `blocked` task needs its blocker resolved first.

- Open tasks remain: go to step 3.
- Every task is `done` or `dropped` and `review.md` is missing or not `pass`: go to step 4.
- Every task is `done` or `dropped` and the review passed: go to step 5.
- Nothing can start: report what blocks what, recommend a next step, and stop.

## 3. Work it

Every command in the steps below runs with the worktree folder `.loom/worktrees/<id>` as the working directory.

1. Run `git status` first; when a path in `owns` already holds uncommitted changes you did not make,
   ask; then set `status: claimed`.
2. Implement the task, changing only the paths in `owns` and the task file. When the work needs more,
   say so and ask before widening `owns`. Record a choice you make yourself as a row with source
   `proposed` in the spec's decision table; editing that table is always allowed. A change outside
   every task, such as a documentation pass, is not part of this run: ask whether to make it a task,
   or record it under `## Notes` of the work item before anything is committed.
3. Run the `verify` command.
4. On success, tick the acceptance items, and under `## Evidence` add one fenced block: the line
   `$ <verify command>`, the output as printed (trim long output to the lines that show the result),
   and the line `exit 0`. Record only what a command actually printed. Set `status: done`.
5. Run `node .loom/validate.mjs check`, then commit the change and the task file as one commit.
6. After two failed attempts, set `status: blocked`, write what failed under `## Notes`,
   recommend a next step, and stop.

Return to step 2.

## 4. Review

You run the review, or the `loom-reviewer` profile when present; the independent review is the person
who merges, or who reads the report where the repository finishes by merging. Review the diff from the branch point against two things: the spec (every acceptance item, checked by
running or reading, and ticked when it holds) and the repository's written rules. Write `review.md` from `templates/review.md`
beside this file. Its `base` is the commit the work branch started from, or the default branch tip it
was last brought up to date with.

A blocking finding becomes a new task file in the same shape as the others, with the next number;
set `verdict: changes-required` and return to step 2. With no blocking finding, set `verdict: pass`
and the spec `status: done`. When `docs/ROADMAP.md` exists, run `node .loom/validate.mjs roadmap` first. Run the
validator and commit.

## 5. Hand over

Report the tasks closed, the review verdict, and every decision marked `proposed` so the user can
check those choices.

The `finish` value in `.loom/config.json` says how a work item whose review verdict is `pass` ends:
`branch`, also when the value or the file is missing, or `merge`. The user's words in this run may
choose the other one, for this run only.

### branch

With a git remote, ask before pushing the branch and opening a pull request. A person merges it. The
GitHub CLI is optional: when `gh` is missing or not signed in, print the push command and tell the
user to open the pull request on the hosting site. Without a remote, stop at the commit and report the
branch. Then remove the worktree folder with a plain removal (never forced); if git refuses because it is not clean, stop and ask. Keep the branch.

### merge

Merge without asking. The default branch is the one the remote's head names, otherwise the local
`main` or `master`; ask when neither or both exist. With a remote, fetch first. The merge is not safe,
so stop and ask, when any of these holds:

- the fetch fails, or the local default branch is behind its remote branch;
- the tip of the default branch is not the `base` in `review.md`: that branch has moved, the work
  branch was rewritten, or it would bring along commits made before this work item;
- `loom/<id>` holds a commit after the one that recorded the passing verdict;
- `git log <default>..loom/<id>` lists a commit this work item did not make.

After such a stop the only ways on are to leave the branch, or to bring it up to date as the user
asks and review it again (step 4). Never merge unreviewed commits and never make a merge commit.

Otherwise run the following steps in the main checkout, in order. Going on stops at the first failing step, but step e still runs on every exit after step a:
a. Create the lock file `.loom/merge.lock` exclusively (it must not exist), writing the work item id and
   the current time into it. If it already exists, stop, name the file, and tell the owner to remove it
   after checking that no merge is running.
b. Run `git switch <default>`, then `git merge --ff-only loom/<id>`, then `node .loom/validate.mjs check`.
c. Remove the worktree folder `.loom/worktrees/<id>` with a plain `git worktree remove` (never forced).
   If git refuses because it is not clean, stop and ask; the merge is already in place, say so. Then go to step e.
d. Run `git branch -d loom/<id>`. Git refuses to delete a branch a worktree still holds, which is why
   step c comes first.
e. Delete the lock file `.loom/merge.lock` on every exit after step a, whether the merge succeeded or a
   later step stopped. Do this before the failure is reported. A stop at step a does not delete it,
   because that lock belongs to another run. Never delete a lock that another run created before this
   one started.

When a step fails, first do step e if the lock was taken; then quote the failure, say which branch holds
the work, including that the default branch already holds it once the merge has run, and stop. If the
stop came at step c, the owner's recovery is: clean the worktree folder, then remove that folder with a
plain git worktree remove, then delete the work branch with git branch -d. Never push: with a remote, print the push command for the user
to run, list every commit it would publish and ask nothing. Report the commits now on the default
branch.

## Agents

When `loom-implementer` or `loom-reviewer` profiles exist you may delegate step 3 or step 4 to them.
Status changes, evidence and commits stay with you, and you check their result by running the
commands.

## Next step

End with one recommended command and at most two alternatives, each on its own line in a code block
and written for the harness in use: `/name` in Claude Code, `$name` in Codex, `@name` in OpenCode.
Add the work item id when there is one. Start none of them yourself.

After closing, recommend what remains: `loom-roadmap` when `docs/ROADMAP.md` has items left, otherwise
`loom-interview` for the next piece of work. After a stop that waits for a decision only the user can
make, name that decision as the question instead of a command: a command that continues would stop at
the same point. Recommend the continuing command, such as `loom-implement <id>`, only when it can
proceed without that decision.
