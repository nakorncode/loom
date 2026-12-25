---
name: loom-audit
description: Check that a project's documents still match what was built, and put right what does not - stale decisions, work without a result, overtaken choices, a plan too long to read, a missing glossary. Use when the owner asks to audit or check the documents, or when a document turns out to contradict the code.
license: MIT
---

# loom-audit

Work that closes is compared with the documents by `loom-do`. This finds what slipped through, over the whole
project. Talk in the primary language; working files are English.

## 1. Run the script

In the project, run `scripts/check-docs.mjs`, from the folder of this file:

```bash
node <folder of this file>/scripts/check-docs.mjs
```

It only reads. An `error` is a broken record; a `warn` is a sign to look at. Exit code 2 means that it could
not run: say so, and never report that as nothing found. Without Node, check by reading what section 2 and
the table of section 3 name, and say that the script did not run.

## 2. Read what a script cannot judge

- **Goal and decisions:** take each sentence of `docs/GOAL.md` and of every file in `docs/decisions/` that
  claims something about what exists, and find the code or file that shows it. Note the path and line that
  agrees or contradicts. When there are many decisions and the harness has sub-agents, give each a few to read.
- **Decisions against each other:** two in force that cannot both hold, or one that says it amends another.
- **Choices without a record:** read the commits and the work files since the last audit, or all of them the
  first time, for a choice that binds later work and has no decision.
- **Choices overtaken:** for each entry of `docs/CHOICES.md`, whether later work already changed or removed
  what it is about.
- **Glossary:** words used in several documents or in the code that a newcomer could get wrong.

Confirm each finding by reading the place it cites, and drop what you cannot confirm.

## 3. Put right

Do these without asking, as small work of `../loom-do/SKILL.md`:

| Finding | What to do |
|---|---|
| a finished work file without a result | write the Result from its commits and tests, labelling only what was run now as `ran` |
| a wrong status, id or plan row | correct it from the work file and the history |
| a decision without the header of `../loom-spec/templates/decision.md` | add it, with the date from its first commit |
| a decision that another replaced or amended | merge what still binds into the newer one and delete the older |
| a path or a detail that moved, with the choice unchanged | correct it in place |
| a plan too long to read | clean it up as `../loom-plan/SKILL.md` says |
| a missing glossary | write it from the words found, in the shape of `../loom-interview/templates/glossary.md` |

Ask the owner about these, in one round in the format of `../loom-interview/SKILL.md`:

- The goal or a decision contradicts the code, and no commit, work file or decision shows that the owner chose
  what the code does. When one does, replace the document and name that source.
- An unwritten choice that seems to bind, when it is not clear that the owner made it.
- Open work that nobody has touched for long: go on, or stop it.
- An overtaken choice: close it, or not. An entry leaves `docs/CHOICES.md` only on the owner's answer.

With no owner present, leave these as they are and report them.

Run the script again, and commit as `docs: audit the documents`, with what was found in the body, and push.

## 4. Report

Say how many findings there were, what was put right, what waits for the owner, and which documents were read
and which were not. Recommend `loom-confirm` when choices wait, otherwise `loom-next`.
