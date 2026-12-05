---
id: 20261203-1007-optional-roadmap
status: done
created: 2026-12-03T10:07:40+07:00
kind: feature
---

# The roadmap is an optional notebook of plans

## Problem

The roadmap reads like a required step with a fixed backlog. It is meant as a place to note what the
team may want to do, where a plan can be removed or recorded as not going to happen, with the reason.

## Decisions

| # | Decision | Why | Source |
|---|---|---|---|
| N1 | The roadmap skill is always installed and states that using the roadmap is optional. | An unused skill costs nothing, and setup stays short. | D1 |
| N2 | A plan decided against moves to a Not doing phase, its reason goes to Notes, and it may move back. | Open plans stay easy to read and the reason is not lost. | D2 |
| N3 | A row with no work item may be deleted on request; a line keeps the highest id used. | Noise can go without an id ever naming two plans. | D3 |
| N4 | These rules replace the earlier roadmap decision record. | Later work must respect them. | decision record 20261203-1008-roadmap-as-optional-notebook |
| N5 | The highest-id line is kept by the skill and is not checked by the validator. | The roadmap is a notebook; one more refusal would make it stricter. | reviewed by the user, 2026-12-05 |

Withdrawn: asking during setup whether to install the skill; keeping a rejected row in place;
deleting rows that have a work item.

## Acceptance

- [x] The roadmap skill and the README say the roadmap is optional.
- [x] The skill says how to move a plan to Not doing with its reason and back, when a row may be
      deleted, and how the highest id is kept.
- [x] The roadmap template has the highest-id line and a Not doing phase, and a roadmap of that shape
      passes the check.
- [x] `node --test tests/*.test.mjs` passes.

## Out of scope

- A setup question about the roadmap.
- New validator rules.

## Technical shape

Only skill text, its template and repository documents change. A test reads the skill text, and
another runs the check on the template filled with one item per phase.

## Risks and unverified facts

- No model has run the roadmap skill.

## Provenance

- Interview: `interview.md` in this work item.
- Decision record: 20261203-1008-roadmap-as-optional-notebook.
