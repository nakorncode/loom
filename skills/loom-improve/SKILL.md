---
name: loom-improve
description: Improve the structure and quality of a whole codebase or one area with little supervision - survey, rank, protect behavior, restructure, review and repeat. Use when the owner asks to clean up, refactor or modularize a project, remove duplication, pay down technical debt or make parts easier to reuse.
license: MIT
disable-model-invocation: true
---

# loom-improve

Adapted from mattpocock/skills (MIT).
Adapted from obra/superpowers (MIT).

Finds what makes a codebase hard to change and fixes it without changing what it does. Talk in the primary
language that `docs/LOOM.md` names, or without it the owner's; working files are English.

`../loom-do/SKILL.md` holds how work is carried out, how choices are made and the git rules, and
`../loom-review/SKILL.md` how it is checked. This file says what to look for, what to protect and when to
stop.

A change is worth making when it removes something a reader must hold in mind, or makes the next likely
change touch fewer places. A change that only moves complexity is undone.

## Depth

| Asked as | Covers |
|---|---|
| `loom-improve` | the hot spots: what changed most often lately |
| `loom-improve <path or topic>` | that area |
| `loom-improve changes` | the uncommitted work, or the current branch against the default branch, one round |
| `loom-improve all` | the whole repository, area by area |

Say in one line what will be covered and that a wider depth uses much more of the owner's allowance.

With `all`, an area is a top-level module or source folder, taken in order of how much it changed. Each runs
phases 2 to 8 with its own work file and its own round limit, and is closed and merged before the next starts.

### With `changes`

These replace anything below or in `loom-do` that says otherwise:

- Simplify and restructure only what the work touches. It may start using code elsewhere without editing that
  code.
- Write no work file and switch no branch: the task list is the plan.
- With uncommitted work, commit nothing and put choices in the report only. On committed work, commit each step,
  push, and list choices in `docs/CHOICES.md` with the commit's message.
- Review the uncommitted change or the branch, not a work item, still with two readers. What was asked is this
  list and the intent of the work.
- Work that touches sign-in, personal data, payments or a migration is set aside: `loom-do` counts it as large.
- One round: measure again, report, and do not go back to triage.
- What is too wide for this is set aside and reported.

## The loop

Make the task list first. Each phase ends on its "Done when".

### 0. Ground

Read `docs/GOAL.md`, `docs/PLAN.md`, the decisions in `docs/decisions/`, `docs/GLOSSARY.md`, `AGENTS.md` and
the work files of earlier runs, whose rejected findings stay rejected unless new evidence appears. Run the
project's check.

Done when uncommitted files of the owner are noted and, except for `changes`, left out of the work, and the
result of the check is noted, or that the project has none. A check that is already red is reported; fixing it
is the first task of the plan, or the failing area is left out.

### 1. Baseline

Note the size of the area, its duplication, its hot spots, its dependency cycles and how long the check
takes. Use the tools `references/languages.md` names when the project can run them, and read otherwise.

An `npx` run that changes no project file counts as able to run.

Done when each number carries the command that gave it, or the word `read`.

### 2. Survey

Follow `references/survey.md`: read-only agents in parallel, one per lens.

Done when every finding has a `path:line`, the evidence, a proposed move and a risk.

### 3. Triage

Confirm each finding yourself by reading the place. Drop what you cannot confirm, merge duplicates, rank by
churn and pain, and keep the reason for everything you reject.

Done when every finding is taken, rejected with a reason, or set aside as a question for the owner. Nothing
worth doing ends the run here with that answer.

### 4. Plan

Write one work file as `../loom-do/SKILL.md` section 5 says: tasks that each leave the check green, in an
order where groundwork comes first, and a "Done when" that can be measured against the baseline.

A task that makes an exemplar is done when the proofs in `references/exemplars.md` pass, or, where no clone may be made, are reported as not run.

For a new interface that many callers will use, have three agents each propose a different shape and pick
one, as `references/structure.md` says.

### 5. Net

For the lines a task will edit, follow `references/safety-net.md` before editing them.

Phases 5 and 6 repeat for each task, on the work branch, which is made before the first of them as section 5
of `../loom-do/SKILL.md` says (not with `changes`).

Done when those lines are covered, or new characterization tests pass on the unchanged code and are committed
(with `changes` on uncommitted work, left uncommitted). With no way to test, make only tool-made renames and
report the rest.

### 6. Change

Run the tasks through steps 2 and 3 of section 5 of `../loom-do/SKILL.md`. Structure and behavior never share
a commit. When the check turns red after a step, undo the step, never with `git checkout` or `git restore` on uncommitted work,
and try once more in smaller steps; a second
failure is handled by section 7 there. Prompts for the agents are in `references/subagents.md`.

### 7. Review

This is step 4 of that section 5: the whole work through `../loom-review/SKILL.md`, with its two readers. What
was asked includes that behavior is unchanged and that there is now less to hold in mind, each shown with
evidence.

### 8. Again

Survey the touched area once more and take the baseline measures again, then go back to phase 3 or finish. A
further round adds its tasks to the same work file. Steps 5 and 6 of section 5, close and merge, wait until
the run finishes, or with `all` until the area's rounds finish.

Finish when any of these holds: a round finds nothing worth doing; three rounds have run; the measures
stopped improving; or what is left needs an answer from the owner. Each round's fixes follow the two-round
limit of `loom-review`.

## Signals

Open a reference when its signal appears, not before.

| What you see | Reference |
|---|---|
| one change forces edits in many places; thin wrappers; cycles; business rules importing a framework | `references/structure.md` |
| the same logic or the same intent in several places | `references/duplication.md` |
| deep nesting, long argument lists, unclear names, dead code, tangled errors | `references/simplify.md` |
| loose types, checks repeated at every layer, an interface others depend on | `references/contracts.md` |
| a change too wide for one step: a rename, a move, a replaced library or subsystem | `references/migration.md` |
| the project keeps making one kind of thing, or the owner wants parts to copy, remove or compose | `references/exemplars.md` |
| a failure, a bug met on the way, a flaky test | `references/bugs.md` |
| something measurably slow | `references/performance.md` |
| input from outside, sign-in, personal data, payments or amounts, a migration, a new dependency | `references/security.md` |
| about to run tools on a language | `references/languages.md` |

## Autonomy

The choice rules and the serious matters of `../loom-do/SKILL.md` section 3 hold. In addition:

| The change | Do |
|---|---|
| rename, extract, replace a copy with the existing helper, merge copies or delete proven dead code, inside one module | do it |
| the same across modules, a new seam, move code to another module, split or merge modules, change an interface used only inside the project | do it and list it in `docs/CHOICES.md` |
| an interface others use, stored data and its migrations, a new dependency, a new major version | ask first |
| sign-in, personal data or payments | only with a net and a security reader, otherwise ask |

When two rows fit, the stricter one wins. Payments means taking, moving or recording money. Code that only computes an amount needs the net but no
question and no security reader. Without sub-agents, a separate security pass of your own counts, and the report says so.

Ask in the one round that section 3 allows. A change that needs an answer after it, or when nobody can be
asked, is not made: set it aside as a question for the owner.

## Rules that hold in every phase

- Follow the project's conventions over anything here. The words of `docs/GLOSSARY.md` name the modules.
- Numbers such as line counts only say where to read. They are never a reason to change code.
- A bug found while restructuring is noted and fixed in its own commit, with a test that failed before.
- A tool that fails has not found nothing. Report the failure.
- Temporary copies outside the project need the owner's yes, asked in the one round of section 3 of `loom-do`.
  Without it, keep the copy of a single file beside it and remove it afterwards, find the order of a wide
  change by search, and report the proofs that need a clone as not run.
- A finding that keeps coming back becomes a check the project already knows how to run, or a line in
  `AGENTS.md`; propose it, and add it when the owner agrees.

## Report

Under `## Result` of the work file, and short in chat: the measures before and after, what was done, what was
rejected and why, the choices to confirm, the bugs found, and what was only read and not run. Say when a
measure did not improve. A run that changed nothing still writes the work file, as `done`, so that the next
run sees what was rejected. With `changes`, the report is in chat only.

## Done

Recommend `loom-confirm` when `docs/CHOICES.md` has new entries, then the next finding that was set aside.
