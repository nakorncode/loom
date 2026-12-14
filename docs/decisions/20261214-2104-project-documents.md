---
id: 20261214-2104-project-documents
status: in-force
superseded_by: none
created: 2026-12-14T21:04:00+07:00
work_item: 20261214-2104-general-user-loom
---

# Project documents live under docs/, and their weight follows the size of the work

## Decision

- `docs/LOOM.md`, `docs/GOAL.md`, `docs/PLAN.md`, `docs/PROPOSED.md`, `docs/GLOSSARY.md`, and the folders
  `work/`, `decisions/`, `research/`, `tools/` and the ignored `handoff/`. A file is created only when work
  needs it, and other documents are left alone.
- Small work writes no work item: a task list in the session, a clear commit, and the plan row when there is
  one. Large work writes one file, `docs/work/<id>.md`, holding the problem, the decisions, what done means,
  the tasks and, at the end, the result. The model judges the size.
- A result labels each done item `ran`, `read` or `person`, and never reports an item as proven that was not
  run.
- A choice made for the owner that binds later work, or that the model was less than 75 percent sure of, is
  listed in `docs/PROPOSED.md` until `loom-confirm` has the owner's answer, then removed. There is no `noted`
  level.
- The plan is optional. Its table is `ID | Item | Status | Work`; ids are never reused.

## Why

Separate spec, task, review, report and questions files were heavy for small changes, repeated each other,
and hid open choices in many places. Rejected: a folder per work item; a proposed marker in frontmatter.

## Consequences

Open choices are read from one file. A review writes no file of its own.
