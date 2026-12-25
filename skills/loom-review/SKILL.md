---
name: loom-review
description: Check finished work against what was asked and the project's rules, and fix what is wrong. Use when the owner asks to review or double-check work, and after each task of large work.
license: MIT
---

# loom-review

Check work of any kind: code, documents, plans or settings. Talk in the primary language; working files and
commit messages are English.

Adapted from mattpocock/skills (MIT).

## 1. What to check

Take what was named: the uncommitted changes, a branch, or a work item id, whose branch is `loom/<id>`. With
nothing named, take the uncommitted changes, otherwise the current branch against the default branch. Read
the whole file where a finding needs more context.

What was asked is the task or the "Done when" list of `docs/work/<id>.md`, or else the owner's request.

## 2. Who checks

Use a reader that did not write the work, a sub-agent, when the harness has one: first a profile the owner or
the project configured that fits review, otherwise a general one with its role stated. Without sub-agents,
read it again yourself. For work that touches sign-in, personal data, a migration or payments, and for the last review of
work with several tasks, use two: one for what was asked and one for the rules. A reader changes nothing and
returns findings numbered `F1`, `F2` and so on.

## 3. Check

- **Asked:** each thing asked for is there and works. Run it where it can be run: the command, the page, the
  file opened in its program.
- **Rules:** `AGENTS.md` and the files it names, the decisions in force, and the words in
  `docs/GLOSSARY.md`.
- **Code:** also read it against the list in `references/smells.md`, beside this file.
- **Drift:** nothing in `docs/GOAL.md` or a decision in force is contradicted by the code as it now is. Run
  `node <loom-audit>/scripts/check-docs.mjs --changes <base>` in the project, where `<loom-audit>` is the
  folder of `../loom-audit/SKILL.md` and `<base>` is the default branch for work on a branch, the commit
  before the work for work on the default branch, and left out for uncommitted changes. Read the documents it
  lists as section 6 of `../loom-do/SKILL.md` says. Each error and each contradiction is a finding.
- **Documents:** claims match their sources, they agree with `docs/GOAL.md` and with each other, and nothing
  asked for is missing.
- **Safety:** no secret, credential or personal data is in what will be committed.

Label each item asked for: `ran` when a run showed it, `read` when you only read it, `person` when a person
has to check it. Never label an item `ran` that was not run.

## 4. Fix

Confirm each finding by reading the place it cites, and drop what you cannot confirm. Fix what belongs to the
work asked for, in at most two rounds, checking each fix. A problem outside it is reported, not changed.

Inside a task of `loom-do`, leave the fixes for that task's commit. Otherwise, when the work was committed,
commit each round of fixes, with a `Why:` line, and push; uncommitted work of the owner stays uncommitted.

Before the last verdict on a work item, run the project's full check once when `AGENTS.md` names one.

## 5. Report

Say whether it passes, what was fixed, what is still open and what a person has to check. It passes when no
finding that breaks what was asked, a rule or safety is left, and no document contradicts the code. A
contradiction fails the work even when the code is right: the document is part of it. An error or
contradiction that was there before this work is reported and does not fail it. Write no report file.

Called from `loom-do`, return the report and go on. Otherwise recommend what fixes the open findings, or the
next piece of work.
