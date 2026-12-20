---
name: loom-spec
description: Write the work file of a large piece of work for the owner to read before anything is built. Use when the owner asks for a specification or a task breakdown first.
license: MIT
disable-model-invocation: true
---

# loom-spec

Write `docs/work/<id>.md` and stop before the work. `loom-do` writes the same file itself when work is large,
so this is for an owner who wants to read it first. Talk in the primary language; working files are English.

Adapted from mattpocock/skills (MIT).

## Write

1. Read the request, `docs/GOAL.md`, the decisions in force in `docs/decisions/` for the area, and the words
   in `docs/GLOSSARY.md`. When a choice rests on facts you do not reliably know, follow
   `../loom-research/SKILL.md`.
2. Name the file `docs/work/<id>.md`, with `<id>` being `YYYYMMDD-HHmm-<slug>` from the local time, and
   write it from `templates/work.md` beside this file. Continue the file when the topic already has one.
3. Settle the choices as `../loom-do/SKILL.md` section 3 says.
4. Write tasks that one session can each finish and check. Name the files, the cases to cover and the check,
   so that nothing is left to design.
5. A choice that later work must respect or reopen gets `docs/decisions/<id>.md` from
   `templates/decision.md`. To replace a decision, restate in the new one all that still binds and delete
   the old file in the same commit.
6. Commit as `docs: plan <id>` and push when there is a remote.

Keep the file short: under two screens for most work. Put no code in it.

## End

Sum the file up in the primary language. Recommend `loom-do <id>`; the alternative is
`loom-interview <id>` when a choice should be reopened.
