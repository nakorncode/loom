---
name: loom-plan
description: Keep the project plan in docs/PLAN.md - note, order, drop and clean up what may come next. Use when the owner wants to plan steps or ideas, see what is done or waiting, or tidy the plan.
license: MIT
---

# loom-plan

The plan is a notebook of what the project may do next. No work needs it, and a row in it is no promise. Talk
in the primary language; the plan is English.

## Shape

Create `docs/PLAN.md` from `templates/plan.md` beside this file when the owner wants one.

- Each `## <phase>` heading has a table `ID | Item | Status | Work`. Row order is plan order.
- An id is `P<n>`, one higher than `Highest id used`, which is then updated. Ids are never reused. A plan
  that came from the earlier layout may say `R<n>` in other documents; the number is the same.
- Status is `todo`, `doing`, `done`, `blocked`, `later` or `dropped`.
- Work is the work item id when the row has a file in `docs/work/`, otherwise `-`.
- `## Notes` at the end holds an optional `### P<n>` per row.

## Change

Add, order, move or edit rows as asked. When the owner pours out many ideas, propose phases and an order,
mark it as your proposal, and ask before writing it. A rejected idea moves to `## Not doing` as `dropped`,
with its reason in the notes.

## Clean up

Remove the rows that are `done`, with their notes, after moving any idea that is still open into the note of
a row that stays. Remove phases left empty. Git history keeps what was removed.

## Show

Say what is done, being done, blocked and waiting, after checking each row against its work file and
correcting it.

## End

After a change, commit as `docs: update the plan` and push when there is a remote. Recommend the first row
that can start, as `loom-do <Pn>`. The alternatives are `loom-interview <Pn>`, when the row has open choices,
and `loom-autopilot <Pn> <Pn>`, when several rows are clear and the owner will be away.
