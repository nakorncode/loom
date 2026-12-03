---
work_item: 20261203-1007-optional-roadmap
created: 2026-12-03T10:07:40+07:00
---

# Interview: the roadmap as an optional notebook

Request, translated from Thai: "I am not sure how, but loom-roadmap should only be optional. It is
like a place to note what we want to do with this repository. Some items may be removed later, or we
may note that we will not do them and why."

## Facts

| Fact | State | Source |
|---|---|---|
| Setup creates no roadmap file, and other skills refresh it only when it exists | verified | `skills/loom-init/scripts/init.mjs`; the skill texts |
| The roadmap skill cancels an item by keeping its row, and asks for no reason | verified | `skills/loom-roadmap/SKILL.md`, section Change |
| The validator accepts a table under any phase heading, so a heading named Not doing needs no new rule | verified | `skills/loom-init/assets/validate.mjs`, `roadmapTables` |

## Rounds

### Round 1

**Q1. Always install `loom-roadmap`, and say that using it is optional?**
A: install as before and state that it is optional. B: setup asks whether to install it.
Recommended: A.

**Q2. Move a plan we decide against to a Not doing phase with its reason?**
A: move the row there and note the reason; it can move back. B: keep the row in place as dropped.
Recommended: A.

**Q3. Allow deleting a row on request?**
A: only a row with no work item, keeping a line with the highest id used. B: never delete.
C: delete any row. Recommended: A.

Answers: Q1=A. Q2=A. Q3=A.

## Decisions

| # | Question | Chosen | Round |
|---|---|---|---|
| D1 | Installation and standing of the roadmap | A: always installed, stated as optional | 1 |
| D2 | Plans decided against | A: moved to a Not doing phase with the reason in Notes, free to move back | 1 |
| D3 | Deleting rows | A: only rows with no work item, with a line keeping the highest id used | 1 |
