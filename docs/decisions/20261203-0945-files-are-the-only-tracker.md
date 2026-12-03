---
id: 20261203-0945-files-are-the-only-tracker
status: in-force
superseded_by: none
created: 2026-12-03T09:45:00+07:00
work_item: 20261203-0801-build-loom
---

# Keep specs and tasks as repository files only

## Decision

Specs and tasks are files; status in their frontmatter is the record of progress.

## Why

Readable by any harness with no token, and less reliance on external tools. Rejected for now: exporting to an issue tracker.

## Consequences

A tracker mode would be a later, optional addition.
