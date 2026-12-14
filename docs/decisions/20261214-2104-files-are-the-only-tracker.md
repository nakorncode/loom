---
id: 20261214-2104-files-are-the-only-tracker
status: in-force
superseded_by: none
created: 2026-12-14T21:04:00+07:00
work_item: 20261214-2104-general-user-loom
---

# Progress is recorded in the project's files, never in an outside tracker

## Decision

The record of progress is in the project: the `status` in a work file's frontmatter and the status column of
the plan. Small work has no work file; its task list lives in the session and its history in the commits.

## Why

Readable by any agent with no token. Rejected: exporting to an issue tracker; a work file for every change.

## Consequences

A tracker mode would be a later, optional addition. An interrupted small change is picked up from the files
and the history, or passed on with `loom-handoff`.
