---
work_item: 20261203-1554-roadmap-next-mode
created: 2026-12-03T15:54:00+07:00
---

# Interview: a roadmap "next" mode

Request, translated from Thai: roadmap item R5, "A roadmap "next" mode that recommends which item to
interview and the command to run". Notes for R5 say: "Proposed as a mode of `loom-roadmap`, not a
tenth skill."

## Facts

| Fact | State | Source |
|---|---|---|
| The roadmap skill's "Start one" already takes the first row from the top whose Work is `none` when no item is named, creates the interview, then hands over to loom-interview | verified | `skills/loom-roadmap/SKILL.md`, section Start one |
| "Start one" always creates a work item and runs the interview; no path recommends an item without starting it | verified | `skills/loom-roadmap/SKILL.md`, section Start one |
| "Show" already lists done, in progress and not started rows from the table | verified | `skills/loom-roadmap/SKILL.md`, section Show |
| A row with Work `none` is shown as `not started`; an open work item shows `specified`, an active one `in progress` | verified | `.loom/validate.mjs`, `ROADMAP_FIXED` and `WORK_TO_ROADMAP` (lines 33-34) |
| The roadmap skill copy in `.claude/skills/loom-roadmap/SKILL.md` matches the source in `skills/` | verified | `diff -q` returned no difference |
| The validator derives a work item's stage from its folder: no `spec.md` means interviewing, otherwise the spec's status (`open` = specified, `active` = in progress, `done`, `dropped`) | verified | `.loom/validate.mjs`, `workStatuses` (lines 221-230) |

## Rounds

### Round 1

**Q1. Should `loom-roadmap` with no argument only recommend the next item and its command, without creating anything?**
A: recommend only. It names the item and prints `loom-roadmap <id>` for the user to run, and creates no
folder or row change. B: recommend and start, as "Start one" does now.
Recommended: A, because R5 asks to recommend the item and the command, and the user runs the command.

- **A:** recommend only; the user runs `loom-roadmap <id>` to start.
  - Purpose: the user decides when an interview begins.
  - Pros: no file is created by a question; matches the R5 wording.
  - Cons / risk: one extra command before work starts.
- **B:** recommend and start in one step, as "Start one" does now.
  - Purpose: fewer steps.
  - Pros: no change needed to the skill.
  - Cons / risk: the R5 item would not be distinct from the existing "Start one" behaviour.

**Q2. When an item already has an open or active work item, should "next" recommend continuing it before the first `none` row?**
A: yes. Continue the open or active item first, because it is already in progress. B: no. Always
recommend the first row whose Work is `none`, in table order.
Recommended: A, so the user is not sent to a new interview while earlier work is still open.

- **A:** continue an open or active item first; recommend its next step (interview, spec or implement).
  - Purpose: keeps earlier work ahead of new work.
  - Pros: no half-finished item is left behind.
  - Cons / risk: the recommendation depends on the work item's status, which a row alone does not show.
- **B:** always the first `none` row.
  - Purpose: simplest rule, same as "Start one".
  - Pros: one rule for the whole table.
  - Cons / risk: an open item can be forgotten while new ones start.

Answers: Q1=A. Q2=A.

### Round 2

Settled in round 1: Q1=A (recommend only, the user runs the command), Q2=A (an open or active item is
recommended before the first `none` row).

**Q3. When no item is open or active and no row has Work `none`, should "next" say so and stop?**
A: say that nothing is ready, list the deferred rows, and offer to add a row, asking before any write.
B: say that nothing is ready and stop, without listing anything.
Recommended: A, so the user sees why nothing is recommended and what they can do next.

- **A:** report nothing ready, list deferred rows, offer to add a row.
  - Purpose: the user knows the state and the next move.
  - Pros: no empty answer.
  - Cons / risk: a longer reply.
- **B:** report nothing ready and stop.
  - Purpose: shortest answer.
  - Pros: no extra output.
  - Cons / risk: the user must read the table to find deferred items.

**Q4. For an open or active item, which command should "next" recommend, by stage?**
A: interviewing (no `spec.md`) recommends `loom-interview <id>`; specified (spec `open`) and in progress
(spec `active`) recommend `loom-implement <id>`. B: every open or active item recommends
`loom-implement <id>`.
Recommended: A, because an item still being interviewed has no spec to implement.

- **A:** map each stage to its own skill.
  - Purpose: the command fits the item's stage.
  - Pros: no wrong command for an interview with no spec.
  - Cons / risk: the rule has three cases to keep in step with the validator.
- **B:** always `loom-implement <id>`.
  - Purpose: one command.
  - Pros: simpler rule.
  - Cons / risk: fails for an item that has no spec yet.

## Decisions

| # | Question | Chosen | Round |
|---|---|---|---|
| D1 | Should `loom-roadmap` with no argument only recommend the next item and its command, without creating anything? | A: recommend only; the user runs `loom-roadmap <id>` to start | 1 |
| D2 | When an item already has an open or active work item, should "next" recommend continuing it before the first `none` row? | A: yes; continue the open or active item first | 1 |
| D3 | When no item is open or active and no row has Work `none`, should "next" say so and stop? | A: say nothing is ready, list the deferred rows, and offer to add a row, asking before any write | 2 |
| D4 | For an open or active item, which command should "next" recommend, by stage? | A: interviewing (no `spec.md`) recommends `loom-interview <id>`; specified and in progress recommend `loom-implement <id>` | 2 |

Answers: Q3=A. Q4=A.
