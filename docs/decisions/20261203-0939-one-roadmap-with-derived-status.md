---
id: 20261203-0939-one-roadmap-with-derived-status
status: superseded
superseded_by: 20261203-1008-roadmap-as-optional-notebook
created: 2026-12-03T09:39:00+07:00
work_item: 20261203-0916-rename-sync-roadmap
---

# Plans live in one roadmap file whose status is derived from work items

## Decision

`docs/ROADMAP.md` is the one roadmap. Phases have free headings, each with a table of items; row order is plan order; item ids are never reused or renumbered; short notes per item are optional. A Work column names the work item, or `none`, `deferred` or `dropped`. The validator writes the Status column and refuses a stale one.

## Why

Many plans need one view that is easy to extend. Rejected: a hand-ticked list, which would drift from work item status, and one file per item.

## Consequences

Work item frontmatter stays the only record of progress. A skill that changes a work item's status refreshes the roadmap.
