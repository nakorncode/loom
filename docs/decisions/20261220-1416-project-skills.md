---
id: 20261220-1416-project-skills
status: in-force
superseded_by: none
created: 2026-12-20T14:16:00+07:00
work_item: 20261220-1400-project-skill-creator
---

# A project skill lives in the project, with one real copy and pointers to it

## Decision

`loom-skill-creator` creates, improves and removes skills that belong to one project. The real skill is in
`.agents/skills/<name>/`. A short pointer with the same name and description is in `.claude/skills/<name>/`,
and in `.kiro/skills/<name>/` when the project has `.kiro/`. Nothing is written to a home folder, and a
project skill never takes the `loom-` prefix or the name of a skill installed for the user.

A project skill is made only when the owner asks or agrees. It may carry a small script when a step must run
exactly the same every time; the owner is told what it does, and it runs once before it is saved. It is tried
once by an agent without the context. loom brings no skill that someone else published into a project.

## Why

No one folder is read by Claude Code, Codex, Kiro and OpenCode
(`docs/research/20261220-1400-project-skill-folders.md`). Rejected: full copies in each folder, which drift;
symlinks, which are unreliable on Windows; a full evaluation run, which needs Python and costs much usage.

## Consequences

A change to a project skill's name or description changes its pointers too. The pointer relies on the model
following it. The scripts of a project skill are the owner's project files; loom itself still adds none.
