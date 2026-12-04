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
`node .loom/validate.mjs check`. Read the `finish` value in `.loom/config.json` now, as section 5 describes;
an unknown value stops the run here, before any task is taken.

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
it one, and so does a choice you are less than 75 percent sure of), a blocked task, a claimed task that may be your own,
a change outside a task's `owns` (including another uncommitted change a
task needs), a path in a task's `owns` that already holds uncommitted changes you did not make,
uncommitted changes at closing beyond the review record, outside a `do-nothing` run (step 4), a merge
that is not safe (step 5), a conflict beyond the rule of `commit-branch-merge` (step 5), a finish value
that is not one of the four (step 5), an overlap with another active work item (naming it), a stale lock
file that a merge finds (naming it), a worktree that is not clean when it must be removed, and before
pushing or opening a pull request, except the push that `commit-branch-merge-push` makes by its own rule.
Otherwise keep going until step 5.

## 2. Next task

Take the lowest-numbered `open` task whose blockers are all `done` or `dropped`. A task `claimed` by
someone else is theirs, and a claim is visible to you only once their branch is pushed, so fetch
before choosing when there is a remote.
A `claimed` task that nobody else is shown to hold, claimed in this checkout or by a commit of this
user, may be your own interrupted run: show what it changed and ask whether to resume it. On yes,
continue at step 3 with that task. A `blocked` task needs its blocker resolved first.

- Open tasks remain: go to step 3.
- Every task is `done` or `dropped` and `review.md` is missing or not `pass`: go to step 4.
- Every task is `done` or `dropped` and the review passed: go to step 5. When the spec is still `active`
  then, because loom-review ran on its own, first close it as the pass case of step 4 does.
- Nothing can start: report what blocks what, recommend a next step, and stop.

## 3. Work it

Every command in the steps below runs with the worktree folder `.loom/worktrees/<id>` as the working directory.

1. Run `git status` first; when a path in `owns` already holds uncommitted changes you did not make,
   ask; then set `status: claimed`.
2. Implement the task, changing only the paths in `owns` and the task file. When the work needs more,
   say so and ask before widening `owns`. Weigh a choice of your own as section 1 of
   `../loom-spec/SKILL.md` does: at least 75 percent sure, record it as a row with the source
   `assistant` in the spec's decision table; less sure, ask it in a plain chat round numbered `S1`, `S2`
   and wait. Editing that table is always allowed. A change outside
   every task, such as a documentation pass, is not part of this run: ask whether to make it a task,
   or record it under `## Notes` of the work item before anything is committed.
3. Run the `verify` command.
4. On success, tick the acceptance items, and under `## Evidence` add one fenced block: the line
   `$ <verify command>`, the output as printed (trim long output to the lines that show the result),
   and the line `exit 0`. Record only what a command actually printed. Set `status: done`.
5. Run `node .loom/validate.mjs check`, then commit the change and the task file as one commit. In a
   `do-nothing` run make no commit: leave both uncommitted in the worktree folder and go on.
6. After two failed attempts, set `status: blocked`, write what failed under `## Notes`,
   recommend a next step, and stop.

Return to step 2.

## 4. Review

Run loom-review in a sub-agent. Give it the work item id, say that loom-implement is calling it, and name
the finish value of this run. The sub-agent must be able to change files, because loom-review fixes what
it finds: pick it by the order under Agents, and pass over a profile that may not change files.

loom-review reviews the diff from the branch point against the spec (every acceptance item, checked by
running or reading, and ticked when it holds) and against the repository's written rules. It commits each
of its fixes, writes the review file `review.md` of this work item with the fields `work_item`, `created`,
`base` and `verdict`, in the shape of `templates/review.md` beside this file, and reports the verdict. It
leaves the review file and the spec ticks uncommitted for you. When `docs/ROADMAP.md` exists, run
`node .loom/validate.mjs roadmap` first. Then act on the verdict:

- `pass`: Except in a `do-nothing` run, first run `git status --porcelain --untracked-files=all` in the
  worktree folder. When it lists a change beyond the review record, which is the review file, the spec and
  the roadmap, stop and ask before committing or merging anything, and name those paths: closing now would
  leave out work that the review read. Then, in every run, set the spec `status: done`, refresh the roadmap
  when there is one and run the validator. Commit the review file, the spec and the roadmap as one commit;
  this is the commit that records the passing verdict. Go to step 5.
- A blocking finding remains after loom-review's fix rounds: write it as a new task file in the same
  shape as the others, with the next number, and name that task as the finding's resolution in the review
  file, which records `changes-required`. Commit the review file, the spec ticks and the task file as
  one commit, and return to step 2.

In a `do-nothing` run neither case commits anything (section 5).

## 5. Hand over

Report the tasks closed, the review verdict, the finish mode and its outcome, and every decision with
the source `assistant`, listed for information. A caller that runs without the user, such as
`loom-autopilot`, replaces the asking and this list with its own rules.

The `finish` value in `.loom/config.json` says how a work item whose review verdict is `pass` ends.
Read it from the file: a missing file or a missing `finish` key means `commit-branch`. The user's words
in this run may choose another of the four, for this run only. The four values, in this order, are
`do-nothing`, `commit-branch`, `commit-branch-merge` and `commit-branch-merge-push`. Any other value,
including the retired `branch` and `merge`, stops the run and asks: name the value, and tell the user to
run loom-init, which converts a saved `branch` or `merge` once and sets the new value. Do not guess a
mode from an unknown value.

### do-nothing

Leave the finished code, the task files, the review file, the review fixes and the spec status change
uncommitted in the worktree folder `.loom/worktrees/<id>`. The only commit of such a run is the one of the
work item's documents when its branch is created (section 1). Merge nothing, delete nothing and push
nothing; keep the branch and the worktree. The report names the worktree folder and every uncommitted path, and it states that
this run is the exception to one commit per task. Then stop; the owner commits or merges by hand.

### commit-branch

With a git remote, ask before pushing the branch and opening a pull request. A person merges it. The
GitHub CLI is optional: when `gh` is missing or not signed in, print the push command and tell the
user to open the pull request on the hosting site. Without a remote, stop at the commit and report the
branch. Then remove the worktree folder with a plain removal (never forced); if git refuses because it is not clean, stop and ask. Keep the branch.

### commit-branch-merge

Merge without asking. The default branch is the one the remote's head names, otherwise the local
`main` or `master`; ask when neither or both exist. With a remote, fetch first. The merge is not safe,
so stop and ask, when any of these holds:

- the fetch fails, or the local default branch is behind its remote branch;
- the worktree folder `.loom/worktrees/<id>` holds any uncommitted change, which a merge would leave out;
- `loom/<id>` holds, after the commit that recorded the passing verdict, a commit that changes anything
  outside `docs/work/<id>/` and `docs/ROADMAP.md`;
- `git log <default>..loom/<id>` lists a commit this work item did not make.

A tip of the default branch that is not the `base` in `review.md` does not stop this mode. It means the
default branch has moved, and the rebase rule below applies.

After a stop for an unsafe merge the only ways on are to leave the branch, or to bring it up to date as
the user asks and review it again (step 4). Never merge unreviewed commits and never make a merge commit.

When the merge is safe, run these steps in the main checkout, in order. Going on stops at the first
failing step, but step e still runs on every exit after step a:
a. Create the lock file `.loom/merge.lock` exclusively (it must not exist), writing the work item id and
   the current time into it. If it already exists, stop, name the file, and tell the owner to remove it
   after checking that no merge is running.
b. When the default branch has moved, apply the rebase rule below first. Then run `git switch <default>`,
   `git merge --ff-only loom/<id>` and `node .loom/validate.mjs check`.
c. Remove the worktree folder `.loom/worktrees/<id>` with a plain `git worktree remove` (never forced).
   If git refuses because it is not clean, stop and ask; the merge is already in place, say so. Then go to step e.
d. Run `git branch -d loom/<id>`. Git refuses to delete a branch a worktree still holds, which is why
   step c comes first.
e. Delete the lock file `.loom/merge.lock` on every exit after step a, whether the merge succeeded or a
   later step stopped. Do this before the failure is reported. A stop at step a does not delete it,
   because that lock belongs to another run. Never delete a lock that another run created before this
   one started.

Rebase rule, used in step b only when the tip of the default branch is not the `base` in `review.md`.
It works inside the worktree folder `.loom/worktrees/<id>`:

1. Run `git rebase <default>` in the worktree folder.
2. Resolve a conflict only when it is a text conflict in which the two sides change different lines or
   hunks, with no overlap; then `git add` the file and run `git rebase --continue`. Any other conflict,
   such as overlapping hunks, a binary file or a modified file that the other side deleted, stops the
   run and asks. Run `git rebase --abort` first, so the work branch is as it was before the rebase, and
   then go to step e.
3. Run `node .loom/validate.mjs check` and the `verify` command of each task again, in the worktree
   folder. A failed check stops the run and asks; go to step e.
4. A rebase changes the commit hashes of the work branch. The review is not run again, and no merge
   commit is made; step b then fast-forwards the default branch.

A stop inside the rebase rule still ends with step e. The lock file it deletes is `.loom/merge.lock` of
the main checkout, not a path inside the worktree folder.

When a step fails, first do step e if the lock was taken; then quote the failure, say which branch holds
the work, including that the default branch already holds it once the merge has run, and stop. If the
stop came at step c, the owner's recovery is: clean the worktree folder, then remove that folder with a
plain git worktree remove, then delete the work branch with git branch -d. In commit-branch-merge, never
push: with a remote, print the push command for the user to run, list every commit it would publish and
ask nothing. Report the commits now on the default branch.

### commit-branch-merge-push

The same as commit-branch-merge, with its stops, its rebase rule and its steps a to e. Before any merge,
it also stops with the reason when there is no remote, or when `git log <remote>/<default>..<default>`
lists a commit after the fetch, because the push would publish work this item did not review. Name those
commits; the owner pushes or removes them, or chooses commit-branch-merge for this run. After the merge has succeeded and step e has run, it
pushes the default branch without asking, in the main checkout: `git push <remote> <default>`. A failed
check, a conflict that remains or a failed push stops the run with the reason. Report the commits now on
the remote default branch.

## Agents

Step 3 may be delegated, and step 4 is. Pick each sub-agent in this order:

1. An agent profile or role that the user or the repository has configured in the harness and that
   fits the work. This is the configured profile order; `loom-implementer` and `loom-reviewer` are
   examples, not requirements.
2. Otherwise a general sub-agent, with its role stated in the prompt.

Do a task small enough to finish directly without a sub-agent. Status changes, evidence and commits
stay with you; the one exception is the fix commits that loom-review makes inside step 4. You check a
sub-agent's result by running the commands. A sub-agent starts no further sub-agent.

## Next step

End with one recommended command and at most two alternatives, each on its own line in a code block
and written for the harness in use: `/name` in Claude Code, `$name` in Codex, `@name` in OpenCode.
Add the work item id when there is one. Start none of them yourself.

After closing, recommend what remains: `loom-roadmap` when `docs/ROADMAP.md` has items left, otherwise
`loom-interview` for the next piece of work. After a stop that waits for a decision only the user can
make, name that decision as the question instead of a command: a command that continues would stop at
the same point. Recommend the continuing command, such as `loom-implement <id>`, only when it can
proceed without that decision.
