---
name: loom-autopilot
description: Run several plan rows one after another without asking the owner anything, for an owner who leaves. Use when the owner asks to run rows or work items unattended.
license: MIT
disable-model-invocation: true
---

# loom-autopilot

Takes rows of `docs/PLAN.md` and runs each through `../loom-do/SKILL.md`, which holds the workflow. This file
says only what differs with nobody watching. Talk in the primary language; working files are English.

## 1. Which rows

Take the row ids or work item ids the owner gives, in their order. With none, or with anything else, run
nothing: list the rows that are `todo` or `blocked`, recommend which to run and in what order, and wait. A
plain request with no row belongs to `loom-do`. A row that is `later` or `dropped` is refused until the owner
takes it up again.

## 2. Before starting

Stop, saying why, when uncommitted work in the project folder touches what a row would change: a worktree
would not hold it. Otherwise start; `Where to work` of `../loom-do/SKILL.md` says where each row is done, and a
row whose work another worktree has open is continued there, since the owner named it. Read `docs/GOAL.md`, the plan with its notes, and the
decisions in force.

## 3. Each row

1. Sum the row up in a few lines: what it asks, what you take as done, and what it rests on. Skip a row that
   is `done`.
2. Run it through `../loom-do/SKILL.md`, sized as that skill says, with these differences:
   - Ask nothing. Decide every choice, and list the unsure and binding ones in `docs/CHOICES.md`. A
     row in the work file's Decisions table or a recorded decision is settled and not decided again.
   - Review every row before it counts as done, a small one too: before committing small work, follow
     `../loom-review/SKILL.md` on the uncommitted change and fix what it finds. When the review still does not
     pass after two attempts, the work is bigger than judged: move it to section 5 of `loom-do`, so that
     section 7 can set it aside.
   - A blocked row does not stop the run: follow section 7 of that skill, then go on with the rows that do
     not depend on it. When unsure whether a row depends on it, it does.
   - A row that is done but could not be brought back counts as blocked for the rows that depend on it, and the
     report lists it as not merged.
3. Say one line: the row, done or blocked, and what comes next.

The serious matters of `../loom-do/SKILL.md` section 3, a rejected push and a merge conflict beyond plain
document text stop the whole run.

Running the same rows again continues each from where its files and branch show it is. A blocked row gets one
new try.

## 4. Report

For each row: done, blocked or not run, with the reason, and how to try what was built. Then the number of
open entries in `docs/CHOICES.md`. Recommend `loom-confirm` when there are any; the alternative is
`loom-plan`.
