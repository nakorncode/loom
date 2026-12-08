---
id: 20261208-2210-unanswered-round-proposed
status: active
created: 2026-12-08T22:10:00+07:00
kind: feature
---

# Mark the choices of an unanswered interview round as proposed

## Problem

When the owner does not answer an interview round, the run later decides its questions itself. Those choices are
recorded with the source `assistant`, which means decided with no later review. The owner never saw them
decided, so they need the review that a `proposed` row gets. The loom-retro item shows the mix: its unanswered
second round has one question with a `proposed` source and three with `assistant`.

## Decisions

| # | Decision | Why | Source |
|---|---|---|---|
| D1 | A choice taken from a round the owner has not answered gets a source starting with `proposed`, such as `proposed by assistant`, never `assistant`. | The owner did not see it decided, so it needs the later review that a `proposed` row gets. | assistant: the roadmap row R42, and the unanswered second round of the loom-retro interview, whose sources were mixed. |
| D2 | The rule is written in three places that take choices from an interview: the spec step of loom-spec, the task step of loom-implement, and the default mode of loom-autopilot. | These are the places where the run takes a choice from an interview. | assistant: the three skills, read in this work item. |
| D3 | The full mode of loom-autopilot is unchanged: it marks no row `proposed`. | Full mode decides every choice by design, and changing it would reopen that rule. | assistant: the full-mode rule of loom-autopilot. |
| D4 | One test asserts that each of the three skills says `unanswered round`. | The phrase is the only checkable part, so the test stays small. | assistant. |

Withdrawn: a change to loom-interview, since its round format does not decide anything.

## Acceptance

- [ ] loom-spec, loom-implement and loom-autopilot say that a choice from an unanswered round gets a source
  starting with `proposed`; proof: the delegated test passes.
- [ ] The full mode text of loom-autopilot is unchanged; proof: the autopilot test passes.
- [ ] The two installed copies of each of the three skills equal their source after the sync; proof: the hashes.
- [ ] The changelog names the change under Unreleased, in Changed; proof: the changelog test passes.
- [ ] The full suite passes; proof: the tester's totals.
- [ ] The review verdict is pass.

## Out of scope

- loom-interview and its round format.
- The decisions already recorded in other work items. They stay as they are.
- The full-mode rule (D3).

## Technical shape

Three short text additions in three skills, one test assertion, one changelog bullet, and the sync of the six
copies. Size: small. The lead makes the text and the test edits directly, since they change skill text and one
assertion only.

## Risks and unverified facts

- none

## Provenance

- Roadmap row R42.
- The interview of the loom-retro work item, which had one `proposed` and three `assistant` sources for its
  unanswered round.
