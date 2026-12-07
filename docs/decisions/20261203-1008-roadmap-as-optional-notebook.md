---
id: 20261203-1008-roadmap-as-optional-notebook
status: in-force
superseded_by: none
created: 2026-12-03T10:08:00+07:00
work_item: none
---

# The roadmap is an optional notebook whose status is derived from work items

## Decision

`docs/ROADMAP.md` is the one roadmap, and using it is optional. Phases have free headings, each with a table of items; row order is plan order. A plan decided against moves to a Not doing phase with its reason in Notes, and may move back. A row with no work item may be deleted on request. Item ids are never reused or renumbered; a line under the title keeps the highest id used. A Work column names the work item, or `none`, `deferred` or `dropped`. The Status column follows the Work column and the work item's spec status, and the skill that changes either writes it by hand.

## Why

The roadmap is a place to note what the team may want to do, so it must be free to skip, prune and explain. Work item status stays derived. Rejected: asking during setup, never deleting, and deleting rows that have a work item.

## Consequences

No skill may require a roadmap. Work item frontmatter stays the only record of progress. A skill that changes a work item's status refreshes the roadmap when there is one.
