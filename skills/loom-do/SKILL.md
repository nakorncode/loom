---
name: loom-do
description: Carry out a piece of work from start to finish - plan it, do it, check it, commit and push. Use when the owner asks to build, change, fix, write or prepare something, or to continue a plan row or a work item.
license: MIT
---

# loom-do

The one workflow for getting work done. Talk in the primary language that `docs/LOOM.md` names; working files are
English. The git rules of `docs/LOOM.md` hold throughout; without that file, follow
`../loom-init/templates/loom.md`, and commit and push only when the owner asks.

Adapted from mattpocock/skills (MIT).

## 1. Understand

Take what was named: a request in plain words, a row `P<n>` of `docs/PLAN.md`, or a work item id. With
nothing named, continue the one `active` or `open` work item in `docs/work/`; ask when several qualify.

Read what bears on it: `docs/GOAL.md`, the decisions in `docs/decisions/`, the notes in `docs/tools/` and the
words in `docs/GLOSSARY.md`. Set the row to `doing` when the work comes from the plan.

## 2. Size it

Judge the size yourself and say it in one line.

**Small** when all of these hold: the request is clear; no open choice would bind later work; a revert undoes
it; it finishes in this session; and it needs about five steps or fewer. Follow section 4.

**Large** otherwise, and always when it touches sign-in, personal data, a migration or payments, or has
several independent parts. Follow section 5.

Work that turns out bigger than judged moves to section 5; keep what is done as its first task.

## 3. Choices

Make the task list first, with the checks, the commit and the push on it.

Weigh each choice the owner has not made:

- At least 75 percent sure, and it binds nothing later: decide it and go on.
- It is hard to undo or changes what the owner gets, and you are less than 75 percent sure: ask, in the
  round format of `../loom-interview/SKILL.md`. When many choices hang on each other, recommend
  `loom-interview` instead.
- Any other choice that you are less than 75 percent sure of, or that later work must respect: decide it,
  and add it to `docs/CHOICES.md` in the shape of `templates/choices.md` beside this file, with an id one
  higher than `Highest id used`.

Ask at most once, in one round that holds every such question, before the work starts: before the first edit
of small work and before the first task of large work. After that, do not stop for a choice. Decide it and
list it, even one that is hard to undo.

With no owner present, such as under `loom-autopilot`, or when the owner says not to ask, ask nothing: every
choice is decided, and the unsure ones are listed.

The exception to both: always stop and ask, at any point and whoever calls, before a loss that a revert cannot
restore, spending money, using a secret, sending anything outside the machine other than the push to this
project's remote, or changing files outside the project.

## 4. Small work

On the default branch, with no work item:

1. Do the work.
2. Check it: run the command that `AGENTS.md` names for what changed. With none, open or read the result and
   compare it with the request.
3. Commit what you changed, with a message that says what and why, and push.
4. Set the plan row to `done` and put its change in the same commit.

## 5. Large work

A topic that already has a work file takes this path, whatever its size. When the branch `loom/<id>` exists,
the work was started: switch to it, merge the default branch into it, and go on at the first task that is not
ticked, without planning again.

1. **Plan.** Write `docs/work/<id>.md` as `../loom-spec/SKILL.md` steps 2 to 5 say. Set `status: active`
   and put the id in the plan row. Commit and push on the default branch.
2. **Branch.** Switch to `loom/<id>`, creating it from the default branch when it does not exist.
3. **Each task**, one at a time and in order:
   - Do it, changing only what it names. A sub-agent may do it; see Sub-agents.
   - Run its check.
   - Review it: follow `../loom-review/SKILL.md` on the uncommitted change of this task, and fix what it
     finds.
   - Tick the task, commit it with the work file, and push.
4. **Review the whole.** When every task is ticked, follow `../loom-review/SKILL.md` on the work item. Fix
   what it finds. A problem that needs more than a fix becomes a new task.
5. **Close**, only when the last review passes; otherwise follow section 6. Write `## Result`, tick the
   items of "Done when" that hold, set `status: done` and the plan row to `done`, and commit.
6. **Merge.** When the default branch has moved, merge it into `loom/<id>` and rerun the checks; never
   rebase what was pushed. Then fast-forward the default branch to `loom/<id>`, push, and delete the branch,
   locally and on the remote.

A file the owner changed and did not commit is left alone. When a task needs that very file, ask.

## 6. Blocked

After two failed attempts at a task, or a last review that does not pass:

1. On `loom/<id>`, write what failed under the task, set `status: blocked`, and take out of
   `docs/CHOICES.md` the entries this branch added, keeping them for step 2. Commit it together with the
   partial changes of this work, the message saying they are not reviewed. Push.
2. On the default branch, set the work file to `status: blocked`, set the plan row to `blocked` with a note
   that names the branch, and add those entries to `docs/CHOICES.md`, keeping their ids and the highest id.
   An entry then lives in one place only. Copy there too the rows this branch added to `docs/IDEAS.md` and
   their files in `docs/ideas/`, with the same ids and highest id, so that no idea is stranded and no id is
   used twice. Commit and push that.
3. Say what is needed to go on.

To continue, set `status: active` on the branch after merging the default branch into it, and take the task
again.

## Sub-agents

Do a small task yourself. For a larger one use a sub-agent when the harness has them: first a profile the
owner or the project configured that fits, otherwise a general one with its role stated. Give it the goal,
the files, the constraints and the check. It commits nothing and starts no further sub-agent. Read what it
changed before you accept it.

## Report

Say in plain words what can be done now, how to try it, what was run and what it showed, and anything left
for the owner. Say when something was only read and not run. Count the new entries of `docs/CHOICES.md` and
recommend `loom-confirm` when there are any. Otherwise recommend the next plan row, or `loom-next`.

When the work repeated steps that this project has done before, as this session or the Result of earlier work
files show, say so and put a `loom-skill-creator` action among the next actions. Offer it once; make no skill
without a yes.
