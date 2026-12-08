---
id: 20261208-2028-owner-order-consent
status: active
created: 2026-12-08T20:30:00+07:00
kind: feature
---

# Let the owner's words grant consent to change the loom block

## Problem

The autopilot never changes the managed loom block of the instruction file. A new pack skill needs a line in that block, so a run that adds one stops at its last task and is set aside. The owner wants a run to make that change when the owner has asked for it, and otherwise to set the task aside and go on.

## Decisions

| # | Decision | Why | Source |
|---|---|---|---|
| D1 | The run changes the loom block only with consent: the order's plain words name the loom block, or the row's notes hold a consent line that names it. | The owner's words are the consent the run needs, and a run that asks nothing still needs a way to be allowed. | Roadmap row R40, the owner's accepted plan of 2026-12-08; decision record 20261208-2045-consent-for-loom-block-change. |
| D2 | Without consent, a task that needs the loom block is set aside with its reason, and the run goes on. | The run asks nothing about a choice, and the owner reads the set-aside in the report and grants consent in a later order. This departs from the item text of R40, which says ask. | proposed by assistant: asking would end a long run, and a set-aside keeps the other rows going. |
| D3 | The consent line is `Consent: the loom block of the instruction file may change.` in the row's notes, written by the owner. | A note in the roadmap survives between runs, and order words do not. | assistant: the same reason as D1, in a form a later run can read. |
| D4 | The wording the autopilot test pins moves with the new text, and one new test covers the consent rule and the set-aside. | The text is the rule, and the test keeps the rule from drifting. | assistant: the existing test pins this exact sentence. |

Withdrawn: asking the owner inside the run for consent (D2); a consent flag on the command line.

## Acceptance

- [ ] The autopilot text states the consent rule in its preflight and the set-aside of a task without consent in its stops; proof: the autopilot test file passes.
- [ ] The two installed copies of the autopilot skill equal its source after the sync; proof: the hashes of the three files.
- [ ] The decision record of D1 exists, with this work item in its frontmatter; proof: it is in the item's commits.
- [ ] The changelog names the change under Unreleased; proof: the changelog test passes.
- [ ] The full suite passes; proof: the tester's totals.
- [ ] The review verdict is pass.

## Out of scope

- Changing the managed block itself, or any other skill.
- Rows R41 to R47, which are separate rows and run after this one.

## Technical shape

A wording change in the preflight and the stops of the autopilot skill, one pinned sentence and one new test
in the autopilot test file, the sync of the two installed copies, one decision record and one changelog
bullet.

## Risks and unverified facts

- The consent line is only as good as the owner's note: an edited or removed line withdraws consent.
- No question is undecided. D2 is proposed and waits for the owner's review.

## Provenance

- Roadmap row R40 and the owner's accepted plan of 2026-12-08.
- Decision in force: `docs/decisions/20261205-1545-delegate-open-choices-when-the-interview-is-skipped.md`, which
  lets a run without an interview settle its open choices itself.
