---
name: loom-autopilot
description: Run named roadmap rows to the end, one after another, without interview rounds. The run decides open questions itself, marks only the unsure ones proposed (or none in full mode), and merges each item when its review passes. Use when the user names roadmap rows and wants them done unattended.
license: MIT
metadata:
  internal: true
---

# loom-autopilot

Runs the roadmap rows the user names, in the order given, through spec, implementation, review and
merge, with no interview round. The run has wide authority to decide: it asks about nothing except the
serious matters of section 8. Chat in the user's language; documents are English.

The steps of `../loom-spec/SKILL.md` and `../loom-implement/SKILL.md` apply. This skill does not copy
them. The overrides are listed in section 3.

## 0. Start

Before the run starts, tell the user to type this goal, so that the goal judge has a condition to read:
`/goal every named row is done or blocked, or the status line shows a stop`.
The goal judge reads the conversation, not the repository, so every turn prints the status line of
section 7.

In the default mode, also say that full mode exists: `loom-autopilot full <ids>` decides every choice
and leaves nothing to review afterwards.

## 1. Input

Take the row ids the user names and run them in the order given. Run no other row. The word `full`
among the arguments selects full mode.

Never pick rows yourself. When no ids are given, or the target is unclear, list every remaining row of
`docs/ROADMAP.md`, those not started and those deferred, with its phase and item. Say that a deferred
row cannot run until the user takes it up again, recommend which rows to run and in what order, with
the reason, and wait for the answer.

## Full mode

Full mode differs from the default in one thing: it marks no decision `proposed`. Every choice gets the
source `assistant`, including the ones the run is unsure of. It writes no `questions.md`. The serious
matters of section 8 still stop it.

## 2. Preflight

1. Run `node .loom/validate.mjs roadmap`. Stop when it fails.
2. For each named row, read its Work column in `docs/ROADMAP.md`. The row must have `none` there. Refuse
   a row whose Status is `deferred` or `dropped`, and refuse any row whose Work is not `none`. A refused
   row ends the start: name the refused rows and ask the user which rows to run.
3. Run `git status`. Record the paths that already hold uncommitted changes. These are the user's
   changes; section 8 covers them.
4. The finish value must be `commit-branch-merge`. When `.loom/config.json` holds any other value, stop
   and ask the user. Never change that file, and never run a row under another finish value.

## 3. Per item

Do these for each named row, one row at a time, in the given order.

1. Create `docs/work/<id>/`, with the id `YYYYMMDD-HHmm-<slug>`. The row's Item text is the problem
   statement for `spec.md`.
2. Write `spec.md` and the task files with the templates of `../loom-spec/`. Follow sections 1 to 5 of
   `../loom-spec/SKILL.md` for the plan that the row's Item text gives.
3. Overrides, which apply to the whole item and replace the asking in loom-spec and loom-implement:
   - No interview round. The run does not invoke `loom-interview`.
   - The run decides every choice and records it as a decision row, with the reason in the Why column.
     The spec never gets an `undecided:` line, because `loom-implement` stops on that line.
   - In the default mode, a choice the run is at least 75 percent sure of gets the source `assistant`.
     A less sure one, a real toss-up between options, gets a Source starting with `proposed`.
   - In full mode, every choice gets the source `assistant`.
   - The finish value is `commit-branch-merge`, as checked in section 2. Autopilot runs only that mode,
     so it does not use the rebase rule that the mode has for a moved default branch.
4. Set the row's Work in `docs/ROADMAP.md` to the work item id, and run `node .loom/validate.mjs roadmap`.
5. Follow `../loom-implement/SKILL.md`: its section 1 to open the item, section 2 to pick tasks, section 3
   to work each task, section 4 to review, and section 5 to merge, with the overrides above.
6. Merge the item, under the merge rules of `../loom-implement/SKILL.md` section 5, before the next row
   starts. A fast-forward merge only. A conflict, or a default branch that has moved since the review
   base, is a hard stop (section 8): the run does not rebase, does not resolve the conflict, and does not
   merge again. A merge that is not safe for any other reason is also a hard stop.
7. After the merge, when the item has a `proposed` row, write `questions.md` and commit it on the default
   branch, as section 6 describes. Do this whenever the merge has landed, even when removing the
   worktree or the branch then stops the run.

## 4. Subagents

Delegate task implementation one task at a time, and the review as section 4 of
`../loom-implement/SKILL.md` describes. The lead finishes a task directly when it is small enough.
Pick each sub-agent by the order under Agents there: a configured profile that fits comes first. The
lead runs the status changes, the evidence, the commits and the verify commands itself, except the fix
commits that loom-review makes, and checks each subagent result by running the command again.

No subagent starts another subagent. The lead writes the spec, makes every decision and makes the
merge. A subagent never does these.

A task that fails its check once is done by the lead, as `../loom-implement/SKILL.md` allows. A
blocking review finding becomes a new task file, with the next number, and the item returns to
section 3 step 5.

## 5. Review and merge

A review passes when its verdict is `pass` and the item's spec is `status: done`. Then merge, with the
merge rules of `../loom-implement/SKILL.md` section 5. Each item is merged before the next row starts,
so a later row always begins from the tip that the earlier merge made.

## 6. questions.md

Only an item with at least one `proposed` row gets this file. After the merge, in the checkout that
holds the default branch, create `docs/work/<id>/questions.md` with a table whose columns are
`Decision | Work | Status`. The table has one row per `proposed` decision, with the decision text, the
work item id, and the status `open`. The spec's decision table stays the record; this file is only the
index for review. Never write it in the worktree: an uncommitted file there stops `loom-implement`
from closing the item.

Below the table add a line that starts with `Commits:`, followed by the item's commit hashes, oldest
first, separated by spaces. The list runs from the review `base` in `review.md` to the new tip of the
default branch. Autopilot merges only by fast-forward from a default branch that has not moved (section 3
step 6), so that range is exactly the item's commits, code commits included, not only the folder's
commits. Then run `node .loom/validate.mjs check` and commit this file alone on the default branch as one
docs commit. That commit is not listed in its own `Commits:` line.

## 7. Status line

After every step, print exactly one line in this shape:

`autopilot: done <ids> | blocked <ids or none> | next <id or none> | stop <reason or none>`

`done` lists the named rows whose roadmap Status is `done`. `blocked` lists the rows stopped by a blocked
task, or `none`. `stop` names the hard stop or other stop that ended the run, with the row it stopped on,
or `none`. When `stop` is not `none`, `next` is `none`, because the run does not go on. Otherwise `next`
names the next row, or `none` when the run has no row left. The goal judge reads this line, so it is
printed on every turn, including the turn of a stop.

The run's state lives in the work item files and in `docs/ROADMAP.md`. Auto-compaction is accepted:
after it, read the roadmap and the item folders again before the next step, then print the status line.

## 8. Stops

Hard stops end the run in both modes. Report the state and do not start the next row:

- a serious matter, which the run never decides by itself: a step that would lose data that reverting
  commits cannot restore, spending money, using secrets or credentials, sending anything outside the
  machine, or changing files outside the repository;
- any push, pull request or remote creation. The run never does these, with or without a remote;
- a merge that is not safe under the merge rules of `../loom-implement/SKILL.md` section 5, including any
  conflict and any moved default branch.

Other stops also end the run, with a report:

- a blocked task, after two failed attempts;
- a change outside a task's owned paths, which the task needs;
- a path a task owns that already holds uncommitted changes the run did not make, as recorded in
  section 2.

Any other open question is not a stop. Neither is a `proposed` decision.

## 9. Report

Finish with:

- the work items run, with their ids;
- their commits in order, oldest first, from each item's review `base` to its merged tip;
- the review verdict of each item;
- every `proposed` decision of each item, so the user can check it, and the `assistant` decisions for
  information.

Say that a stacked run is reverted in that commit order, newest first. An item with a `proposed` row can
be reverted with `loom-review-proposed`, and only after the user says yes.

Never push. Never open a pull request. Never revert anything: that is `loom-review-proposed`, and only
on the user's yes.

## Next step

End with one recommended command and at most two alternatives, each on its own line in a code block and
written for the harness in use. Recommend `/loom-review-proposed` first when any `proposed` row waits,
and `/loom-roadmap` when none does. Start none of them yourself.

```
/loom-review-proposed
/loom-roadmap
```
