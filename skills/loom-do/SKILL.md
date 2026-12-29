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
nothing named, continue the one `active` or `open` work item in `docs/work/`, leaving out one whose branch
another worktree has open, and saying so; ask when several qualify.

Read what bears on it: `docs/GOAL.md`, the decisions in `docs/decisions/`, the notes in `docs/tools/` and the
words in `docs/GLOSSARY.md`.

## 2. Size it

Judge the size yourself and say it in one line.

**Small** when all of these hold: the request is clear; no open choice would bind later work; a revert undoes
it; it finishes in this session; and it needs about five steps or fewer. Follow section 4.

**Large** otherwise, and always when it touches sign-in, personal data, a migration or payments, or has
several independent parts. Follow section 5.

Work that turns out bigger than judged moves to section 5; keep what is done as its first task.

## Where to work

`Other sessions` in `docs/LOOM.md` says when work needs a worktree and where documents are written. Before the
first edit, run `git status` and `git worktree list`. Large work needs a worktree. So does small work when the
project folder is busy, unless the request continues the unfinished work there.

**Make it** with the harness's worktree feature, on the branch `loom/<id>`. Without that feature, run
`git worktree add .worktrees/<id> -b loom/<id> <default>`, or `git worktree add .worktrees/<id> loom/<id>` for
a branch that exists. A session that already has a worktree of its own switches to `loom/<id>` there. Either
way, a worktree folder inside the project goes into `.git/info/exclude`, so that it does not count as
uncommitted work. Commit and push what the worktree must start with before making it. Say in one line where
the work is.

Only then set the plan row to `doing`, when the work comes from the plan: write and commit that where `Other
sessions` says.

**Bring it back** when the work is finished:

1. In the worktree, merge the default branch into `loom/<id>` when it has moved, and rerun the checks; never
   rebase what was pushed.
2. Leave the worktree. In the project folder, when it is on the default branch, run
   `git merge --ff-only loom/<id>` and push.
3. Remove the worktree, then delete the branch, locally and on the remote. Remove only what this work made.
   A worktree the session already had stays: switch it back to the branch it was on before deleting.

When the project folder is not on the default branch, Git refuses the merge, or the harness keeps the session
inside its worktree, keep the branch, push it, and tell the owner the command that brings it back.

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

A choice the owner makes in chat that later work must respect is not listed there: it is settled. Write it at
once as `docs/decisions/<id>.md` from `../loom-spec/templates/decision.md`, before going on with the work,
and commit it by itself or with the work it belongs to.

## 4. Small work

With no work item, on the default branch, or on `loom/<id>` in a worktree when `Where to work` asks for one:

1. Do the work.
2. Check it: run the command that `AGENTS.md` names for what changed. With none, open or read the result and
   compare it with the request.
3. Compare it with the documents, as section 6 says, and set the plan row to `done`.
4. Commit all of it together and push, checking the message between the two as section 6 says.
5. From a worktree, bring the work back.

## 5. Large work

A topic that already has a work file takes this path, whatever its size. When the branch `loom/<id>` exists,
the work was started: open it in a worktree. When the project folder is already on it, stay there, since Git
cannot open a branch twice, and keep the branch at the end. Then merge the default branch into it, and go on at
the first task that is not ticked, without planning again. A branch that another worktree has open is
continued there, and only when the owner names the work.

1. **Plan.** Write `docs/work/<id>.md` as `../loom-spec/SKILL.md` steps 2 to 5 say. Set `status: active`
   and put the id in the plan row. Commit and push on the default branch in the project folder; when `Other
   sessions` rules that out, make the worktree first and commit on the branch.
2. **Worktree.** Make it for `loom/<id>` as `Where to work` says, and do every task there.
3. **Each task**, one at a time and in order:
   - Do it, changing only what it names. A sub-agent may do it; see Sub-agents.
   - Run its check.
   - Review it: follow `../loom-review/SKILL.md` on the uncommitted change of this task, and fix what it
     finds.
   - Compare it with the documents, as section 6 says.
   - Tick the task, commit it with the work file, check the message as section 6 says, and push.
4. **Review the whole.** When every task is ticked, follow `../loom-review/SKILL.md` on the work item. Fix
   what it finds. A problem that needs more than a fix becomes a new task.
5. **Close**, only when the last review passes; otherwise follow section 7. Write `## Result`, tick the
   items of "Done when" that hold, set `status: done` and the plan row to `done`. Compare the whole branch
   with the documents, as section 6 says with the default branch as `<base>`, and commit.
6. **Merge.** Bring the work back, as `Where to work` says.

A file the owner changed and did not commit is left alone. When a task needs that very file, ask.

## 6. Compare with the documents

No work closes, small work included, while a document says something that the work made untrue. Before the
commit:

1. Run `node <loom-audit>/scripts/check-docs.mjs --changes` in the project, where `<loom-audit>` is the folder
   of `../loom-audit/SKILL.md`. It covers the uncommitted change; add `<base>` to cover the commits since a
   branch or commit. It lists the errors to fix and the documents to read. Without Node, list
   `docs/decisions/` yourself and say that the script did not run.
2. Read `docs/GOAL.md`, each decision that names a changed file, and each other one whose title bears on the
   change. Look for a sentence that is no longer true, also one about behavior that names no file.
3. Settle each contradiction in the same commit as the work:
   - The owner asked for what now differs: update the goal, or replace the decision as
     `../loom-spec/SKILL.md` step 5 says. Tell the owner which sentence changed.
   - You chose it and the owner did not ask: change the work so that it respects the document.
   - A detail that changes no choice, such as a moved file: correct the document in place.
   - An error the script shows that is older than this work: mend it when that is quick, otherwise report it.
   - You cannot tell which side the owner wants: ask when section 3 still allows it. Otherwise keep to the
     document, and list the choice in `docs/CHOICES.md`.

Every commit here that changes more than loom's documents carries the `Why:` line that `docs/LOOM.md` asks
for, fixes and partial changes included. Before each push, run the script with `--changes HEAD~<n>`, `<n>`
being the number of commits not pushed yet, and mend a message it reports. Never rewrite a pushed one: the
script only notes it.

## 7. Blocked

After two failed attempts at a task, or a last review that does not pass, first see whether step 2 can be
done: the project folder is on the default branch, the files it writes hold no one else's uncommitted change,
and the session can work there. When it cannot, take nothing out in step 1, skip step 2 and say that all of
it is on the branch.

1. On `loom/<id>`, write what failed under the task, set `status: blocked`, and take out of
   `docs/CHOICES.md` the entries this branch added, keeping them for step 2. Commit it together with the
   partial changes of this work, the message saying they are not reviewed. Push.
2. In the project folder, on the default branch, set the work file to `status: blocked`, set the plan row to
   `blocked` with a note that names the branch, and add those entries to `docs/CHOICES.md`, keeping their ids and the highest id.
   An entry then lives in one place only. Copy there too the rows this branch added to `docs/IDEAS.md` and
   their files in `docs/ideas/`, with the same ids and highest id, so that no idea is stranded and no id is
   used twice. Do the same with each decision the owner made in chat during this work, and delete there the
   ones it replaces; when the code on the default branch does not follow it yet, say so in the work file.
   Commit and push that.
3. Leave the worktree and remove it when this work made it, keeping the branch, so that the work can be taken
   up again. When the harness does not let the session leave, keep it and say where it is. Say what is needed
   to go on.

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
