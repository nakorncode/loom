---
name: loom-review-proposed
description: Review the proposed decisions that work items record, one by one. Keep a decision, change it through a follow-up task, or revert the commits of its work item. Use when the user wants to review, confirm, change or undo proposed decisions left by an autopilot run.
license: MIT
metadata:
  internal: true
---

# loom-review-proposed

A `proposed` decision is one the assistant chose while a run had no answer from the user. It stays in
the decision table of the work item's `spec.md` as the record. The user confirms, changes or reverts
each one here. Chat in the user's language; every file this skill writes is English.

## Find the rows

1. Read the decision table of each `docs/work/<id>/spec.md`. Take the rows whose Source column starts
   with `proposed`.
2. When `docs/work/<id>/questions.md` exists, read its table, with the columns `Decision | Work | Status`.
   Take the rows whose status is `open`. The row there and the row in `spec.md` are the same decision.
3. Skip work items with no `proposed` row and no open row.

## Show the rows

Group the rows by work item. For each row show:

- the work item id, from its folder name `docs/work/<id>/`;
- the decision, from the Decision column;
- the reason, from the Why column;
- the commit that made it: find the commit that added the row with
  `git log -S "<decision text>" --format=%h -- docs/work/<id>/spec.md`.

Then ask, for each row, whether to keep it, change it or revert it. Ask one row at a time when there
are many.

## Keep

1. Set the row's status to `reviewed` in `questions.md`. Leave the decision row in `spec.md` as it is.
2. Confirm which row was kept. Do not commit.

## Change

1. Ask the user for the new decision text.
2. Edit the decision row in `spec.md` to the new text and its Source to `changed by the user`.
3. Set the row's status to `changed` in `questions.md`.
4. Ask whether to write a follow-up task file for the change. Write it only when the user says yes, as
   a new file in `docs/work/<id>/tasks/`.

## Revert

A revert runs only after the user says yes in that turn. A yes given earlier does not count.

1. Read the `Commits` line in `docs/work/<id>/questions.md`: the work item's commit hashes, oldest first.
   When the line is missing, stop and ask the user for the list; never guess it from the folder history,
   because the code commits do not touch the work item folder.
2. Revert them newest first, one revert commit each, with `git revert --no-edit <hash>`. Stop at the
   first conflict and report it; do not force through it.
3. Run `node .loom/validate.mjs check` and show its output.
4. Say which commits were reverted, and leave the row's status as it was.

Never push. Never open a pull request. Never run a revert on a work item the user did not name in the
turn that says yes.

## Writes

This skill writes only inside the work item folders it reads: `spec.md`, `questions.md` and a
follow-up task file in `tasks/` when the user asks for one. It writes no other file. It does not
create `questions.md`; the autopilot skill creates it.

## Next step

End with one recommended command and at most two alternatives, each on its own line in a code block
and written for the harness in use: `/name` in Claude Code, `$name` in Codex, `@name` in OpenCode.
Add the work item id when there is one. Start none of them yourself.

Recommend the first line when this turn wrote a follow-up task file, and the second line otherwise:

```
/loom-implement <id>
/loom-roadmap
```
