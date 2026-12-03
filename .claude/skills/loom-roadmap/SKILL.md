---
name: loom-roadmap
description: Keep the repository's roadmap of plans and start one item at a time. Use when the user wants to add, insert, reorder or drop plans, see what is done or not started, or pick the next one.
license: MIT
metadata:
  internal: true
---

# loom-roadmap

One file, `docs/ROADMAP.md`, holds every plan. Create it from `templates/roadmap.md` beside this
file when it is missing. Chat in the user's language; the roadmap is English.

## Shape

- Each `## <phase>` heading has one table: `ID | Item | Work | Status`. Phase names are free, and row
  order is plan order.
- An id is `R<number>`, one higher than the highest ever used. Ids are never reused or renumbered, so
  an inserted row keeps its new number wherever it sits.
- `Work` is the work item id, or `none` (not started), `deferred` or `dropped`.
- `Status` is written by `node .loom/validate.mjs roadmap`; never edit it by hand. In a new row write
  `not started` and run the command.
- `## Notes` at the end holds an optional short `### R<n>` section per item. Detail belongs in the
  item's interview.

## Change

Add, insert, reorder, move between phases or edit rows as asked. When the user pours out many ideas,
propose phases and an order, mark your proposal as such, and ask before writing it. To cancel an item
set `Work` to `dropped`, keeping its row. An item that already has a work item is dropped or finished
through that work item's `status`.

## Show

Answer what is done, in progress and not started from the table, after refreshing it.

## Start one

1. Take the item the user named, or the first row from the top whose `Work` is `none`.
2. Say which item it is. When it is too large for one work item, propose splitting it into rows first.
3. Create `docs/work/<id>/interview.md` as `loom-interview` does, put the id in the row's `Work`, and
   run the roadmap command.
4. Read `../loom-interview/SKILL.md` and follow it for that item. Its ending recommends what comes
   next. Do not move on to another item.

## After any change

Run `node .loom/validate.mjs roadmap` and `node .loom/validate.mjs check`, show what changed, and ask
whether to commit.

## Next step

End with one recommended command and at most two alternatives, each on its own line in a code block
and written for the harness in use: `/name` in Claude Code, `$name` in Codex, `@name` in OpenCode.
Add the work item id when there is one. Start none of them yourself.

Recommend `loom-roadmap` followed by the id of the next item to start, for example `loom-roadmap R2`.
