---
name: loom-plan
description: Keep the project plan in docs/PLAN.md - note, order, drop and clean up what may come next. Use when the owner wants to plan steps or ideas, see what is done or waiting, tidy the plan, or look through ideas.
license: MIT
---

# loom-plan

The plan is a notebook of what the project may do next. No work needs it, and a row in it is no promise. Talk
in the primary language; the plan is English.

## Shape

Create `docs/PLAN.md` from `templates/plan.md` beside this file when the owner wants one.

- Each `## <phase>` heading has a table `ID | Status | Item | Work`. Row order is plan order.
- An id is `P<n>`, one higher than `Highest id used`, which is then updated. Ids are never reused. A plan
  that came from the earlier layout may say `R<n>` in other documents; the number is the same.
- Status is `⬜ todo`, `⏳ doing`, `✅ done`, `🔴 blocked`, `💤 later` or `🗑️ dropped`: the emoji and the word
  together, as the line under `Highest id used` lists them. Work files and replies name the word alone.
- Work is the work item id when the row has a file in `docs/work/`, otherwise `-`.
- `## Notes` at the end holds an optional `### P<n>` per row.

## Ideas

`docs/IDEAS.md` holds what the owner thought of, whether or not it will be done; the plan holds what may come
next. Create it from `templates/ideas.md` beside this file when there is a first idea. The `Ideas` rules of
`docs/LOOM.md` say what goes in it.

- Read it before proposing rows. An idea that becomes a row keeps its line, with the `P<n>` in Note.
- Before committing, go back over everything the owner proposed in this session and tell them where each thing
  went, by id. Whatever the owner proposed that is not in the goal, the plan or the idea list is noted as an
  idea.
- When the owner asks about ideas, list them by id with their notes.

## Older tables

A table `ID | Item | Status | Work`, or a status without its emoji, is an earlier shape. Rewrite it when the
plan is next changed or tidied here, or when the owner asks: every table at once, with the same rows in the
same order, the same item and work text and the status line added. Do it on the default branch while no work
item is `active`, in a commit of its own, and read the diff to see that only the shape changed.

## Change

Add, order, move or edit rows as asked. When the owner pours out many ideas, propose phases and an order,
mark it as your proposal, and ask before writing it. A rejected idea moves to `## Not doing` as `dropped`,
with its reason in the notes.

## Clean up

Remove the rows that are `done`, with their notes, after moving any idea that is still open into
`docs/IDEAS.md`. Remove phases left empty. Git history keeps what was removed.

## Show

Say what is done, being done, blocked and waiting, after checking each row against its work file and
correcting it.

## End

After a change, commit as `docs: update the plan` and push when there is a remote. Recommend the first row
that can start, as `loom-do <Pn>`. The alternatives are `loom-interview <Pn>`, when the row has open choices,
and `loom-autopilot <Pn> <Pn>`, when several rows are clear and the owner will be away.
