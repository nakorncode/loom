---
id: 20261208-2340-research-for-decision-facts
status: active
created: 2026-12-08T23:40:00+07:00
kind: feature
---

# Run research for the facts that a decision rests on, as the interview does

## Problem

The interview runs loom-research for a question that rests on facts the model does not reliably know, and links the
record as its source. The spec step does not: a decision written from memory is recorded with the source `assistant`
even when a fact under it was never checked. The autopilot writes its specs with the same steps, so it inherits the gap.

## Decisions

| # | Decision | Why | Source |
|---|---|---|---|
| D1 | The spec step runs loom-research for a fact that a choice rests on and that the writer does not reliably know, and it cites the research record as the source of the choice. | The fact is then checked before the choice is recorded, and the source says where it came from. | assistant: the roadmap row R47, and the facts-first rule of the interview. |
| D2 | The autopilot needs no change of its own: it follows the spec step, so the rule reaches its runs. | Its section 3 says it follows the steps of the spec skill, so one text covers both. | assistant: the section 3 of the autopilot. |
| D3 | The research is run without being asked, and the record's path is the source; the decision table already allows a research record as a source. | The template of the decision table names a research record as a valid source, so no new source type is needed. | assistant: the template of the spec step. |
| D4 | One test asserts that the gather section names the research step for facts. | The phrase is the only checkable part, so the test stays small. | assistant. |

Withdrawn: a new source type for research; a research step for facts the writer has already checked in this session.

## Acceptance

- [ ] The gather section of the spec step says that a choice resting on a fact the writer does not reliably know is
  checked with loom-research, and that its record is cited as the source; proof: the delegated test passes.
- [ ] The autopilot's text is unchanged; proof: the autopilot test passes.
- [ ] The two installed copies of the spec step equal its source after the sync; proof: the hashes of the three files.
- [ ] The changelog names the change under Unreleased, in Changed; proof: the changelog test passes.
- [ ] The full suite passes; proof: the tester's totals.
- [ ] The review verdict is pass.

## Out of scope

- The interview and its own facts-first rule.
- The research skill itself.
- The rows R45 and R46, which are separate rows.

## Technical shape

One paragraph added to the gather section of the spec step, one test assertion, one changelog bullet, and the sync of
the two copies. Size: small. The lead makes the text and the test edits directly.

## Risks and unverified facts

- none

## Provenance

- Roadmap row R47.
- The facts-first rule of the interview skill.
