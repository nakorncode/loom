---
id: 20261208-2350-note-level-below-proposed
status: active
created: 2026-12-08T23:50:00+07:00
kind: feature
---

# Add a note level below proposed for choices that bind nothing else

## Problem

An unattended run records every choice it is less than 75 percent sure of as `proposed`, and each such row waits
for the owner's review. Many of those choices bind nothing else: no other row, task, decision or work item reads
them, and changing them later touches only this item. For those, the wait for review costs the owner a slot in the
review queue without protecting anything that depends on the choice.

## Decisions

| # | Decision | Why | Source |
|---|---|---|---|
| D1 | A choice the run is less than 75 percent sure of, and that binds nothing else, gets a source starting with `noted`, such as `noted by assistant`. | The doubt is kept in the record without a review slot, since nothing depends on the choice. | assistant: the roadmap row R45, and the review queue of proposed rows. |
| D2 | A less sure choice that binds something else keeps the source starting with `proposed`. | The review is what catches a wrong choice that other work depends on. | assistant: the review of proposed decisions in its own skill. |
| D3 | The rule applies where the run decides a choice with no interview: loom-spec section 1 without an interview, loom-implement section 3 step 2 without an interview, and the default mode of loom-autopilot. Full mode is unchanged, and a choice from an unanswered round stays `proposed`. | These are the three places that record a less sure choice, and the unanswered round keeps the rule of R42. | assistant: the three skills, and the rule of R42. |
| D4 | The decision that defines the two sources is replaced by a successor that restates what still binds and adds the note level; the replaced record is deleted in the same change, and the record that cites it names the successor. | The successor rule of the spec skill: restate, delete, never mark superseded. | assistant: the replacement rule of loom-spec. |
| D5 | The managed block of the instruction file is not changed. Its row says the autopilot marks unsure choices `proposed`, which stays true for the choices that bind something. | A change to the block needs the owner's consent, which this item does not have. | assistant: decision 20261208-2045-consent-for-loom-block-change. |
| D6 | The sentences pinned by the tests keep their words, and one new assertion per skill checks the `noted` source. | The pinned sentences are the contract of the skills; adding beside them keeps the change small. | assistant. |

Withdrawn: a fourth level for choices that bind something large; asking the owner during a run whether a choice binds
anything; a change to the managed block.

## Acceptance

- [ ] loom-spec, loom-implement and the autopilot default mode say that a less sure choice that binds nothing else gets a
  source starting with `noted`, and that any other keeps `proposed`; proof: the delegated and autopilot tests pass.
- [ ] Full mode and the unanswered-round rule keep their wording; proof: the tests that pin them pass.
- [ ] loom-review-proposed says that a `noted` choice is not reviewed there; proof: the reporting test passes.
- [ ] The successor decision exists with this work item in its frontmatter, the replaced record is gone, and the record that
  cited it names the successor; proof: read, and the change lists the three files.
- [ ] The README sentence about unsure choices names `noted` as well, and its test passes; proof: the order-flow test passes.
- [ ] The managed block is unchanged; proof: the skills test, which checks the block, passes.
- [ ] The installed copies of the four skills equal their source after the sync; proof: the hashes.
- [ ] The changelog names the change under Unreleased, in Changed; proof: the changelog test passes.
- [ ] The full suite passes; proof: the tester's totals.
- [ ] The review verdict is pass.

## Out of scope

- The managed block of the instruction file (D5).
- Full mode of loom-autopilot.
- The questions file, which lists `proposed` rows only and stays as it is.
- The glossary term of a proposed decision, which still names the review queue correctly.

## Technical shape

Text additions in four skills, one successor decision record and one deletion, one README sentence, pinned sentences kept,
one changelog bullet, and the sync of eight copies and the lock file. Size: medium, because the rule touches four skills
and a decision. The text tasks are written and run by the lead; no code changes.

## Risks and unverified facts

- The judgement "binds nothing else" depends on the writer; no check records it. The record must say why a choice binds
  nothing else, in its Why column.

## Provenance

- Roadmap row R45.
- The consent decision 20261208-2045-consent-for-loom-block-change, for the block.
- The decision 20261205-1545-delegate-open-choices-when-the-interview-is-skipped, which the successor replaces.
