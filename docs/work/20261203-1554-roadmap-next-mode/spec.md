---
id: 20261203-1554-roadmap-next-mode
status: done
created: 2026-12-03T15:54:00+07:00
kind: feature
---

# Recommend the next roadmap item without starting it

## Problem

`loom-roadmap` can only start an item: with no item named, "Start one" picks the first row whose Work is
`none` and starts its interview at once. A person who wants to know what to do next has to read the
table and work out the command. R5 asks for a "next" mode that recommends the item and the command, and
leaves the decision to start to the person.

## Decisions

| # | Decision | Why | Source |
|---|---|---|---|
| N1 | With no item named, `loom-roadmap` recommends the next item and the command to run, and changes no file. | The person decides when an interview begins. | interview round 1, Q1 = A |
| N2 | An item whose work item is open or active is recommended before the first row whose Work is `none`. | Work already begun finishes before new work starts. | interview round 1, Q2 = A |
| N3 | When nothing is open or active and no row has Work `none`, the answer says nothing is ready, lists the deferred rows and offers to add a row, asking before any write. | The person sees the state and the next move. | interview round 2, Q3 = A |
| N4 | An open or active item recommends `loom-interview <id>` while it has no `spec.md`, and `loom-implement <id>` once it has a spec with status `open` or `active`. | An interview has no spec to implement. | interview round 2, Q4 = A |
| N5 | An interviewing item counts as open or active for N2 and N4. | Q4 names interviewing as a stage, so it must be reachable. | reviewed by the user, 2026-12-05 |
| N6 | `loom-roadmap <id>` starts an item exactly as "Start one" does now. | Starting keeps its current behaviour. | interview round 1, Q1 = A |

Withdrawn: starting an item when no item is named; changing the Show section.

## Acceptance

- [x] `loom-roadmap` with no item named recommends one item and its command, and says it changed nothing; `node --test --test-name-pattern=next.mode tests/skills.test.mjs` runs one test and it passes.
- [x] The skill text states the order in N2 and N3, and the stage commands in N4, and the test checks each phrase.
- [x] `loom-roadmap <id>` still takes the "Start one" steps; the skill text keeps those steps.
- [x] The copies in `.agents/skills/loom-roadmap` and `.claude/skills/loom-roadmap` match `skills/loom-roadmap`, so `node --test tests/skills.test.mjs` passes.
- [x] `node .loom/validate.mjs check` reports documents ok.

## Out of scope

- The Show section and the table format.
- New validator rules or changes to `.loom/validate.mjs`.
- Changing the README or the repository's other skills.

## Technical shape

The change is skill text in `skills/loom-roadmap/SKILL.md`, one test in `tests/skills.test.mjs`, and
the copies that `scripts/sync-skills.mjs` writes. Stage names follow `workStatuses` in
`.loom/validate.mjs`: no `spec.md` is interviewing, and a spec status of `open` or `active` is specified
or in progress.

## Risks and unverified facts

- `scripts/sync-skills.mjs` runs `npx skills@1.10.0`, which needs network access; if it cannot run here,
  the copies are refreshed another way and the run says so.

## Provenance

- Interview: `interview.md` in this work item, rounds 1 and 2.
