---
name: loom-spec-and-do
description: Write the spec and tasks from a settled plan, then work every task through review in one run. Use when the user wants to plan and then just have it done, or to spec and implement in one go.
license: MIT
metadata:
  internal: true
---

# loom-spec-and-do

Two skills in one run. Their instructions live beside this folder; read each file when you reach its
step and follow it. Chat in the user's language; documents are English.

## 1. Spec

Read `../loom-spec/SKILL.md` and follow its sections 1 to 5 for the plan in the interview or the
conversation. Its templates sit beside that file. When it tells you to return, go straight to step 2.

## 2. Do

Read `../loom-do/SKILL.md` and follow it for the work item you just wrote, through review and hand
over. Invoking this skill is the approval.

## Stops

Stop to ask the user only for:

- an undecided question, including new evidence against a settled decision,
- a blocked task,
- a change outside a task's owned paths,
- a path a task owns that already holds uncommitted changes you did not make,
- pushing or opening a pull request.

A choice you made yourself is marked `proposed` in the spec and does not stop the run.

## Report

Finish with the work item, its commits, the review verdict, and every `proposed` decision so the user
can check them before merging. End by naming one next step.
