---
work_item: 20261208-2350-note-level-below-proposed
created: 2026-12-08T00:10:00+07:00
---

# Report: Add a note level below proposed for choices that bind nothing else

## Result

A less sure choice that binds nothing else is now recorded with the source `noted`, not `proposed`, so it no longer
waits in the review queue. A less sure choice that binds something else keeps `proposed`. The rule is written into
loom-spec, loom-implement and the default mode of loom-autopilot, and loom-review-proposed says that a `noted` choice
is not reviewed there. The decision that defined the two sources is replaced by a successor, and the record that cited
it names the successor.

Not done yet:

- The managed block of the instruction file still says the autopilot marks unsure choices `proposed`. That stays true
  for the choices that bind something, but a change to the block needs the owner's consent.
- The writer is not yet told to say in the Why column why a choice binds nothing else. The review recorded this as a
  finding beyond the spec.

## Try it

1. Check that `docs/decisions/20261208-2350-note-level-below-proposed.md` exists, and that
   `docs/decisions/20261205-1545-delegate-open-choices-when-the-interview-is-skipped.md` does not.
2. Run `node --test tests/delegated.test.mjs`. The output should end with 15 tests, 15 pass and 0 fail.

## Checked

- The three skills say a less sure choice that binds nothing else gets a source starting with `noted`, and other less sure choices keep `proposed`; proof: the delegated and autopilot tests pass: ran, delegated 15 of 15 and autopilot 40 of 40 pass.
- Full mode and the unanswered-round rule keep their wording; proof: the tests that pin them pass: ran, the same test files.
- loom-review-proposed says that a `noted` choice is not reviewed there; proof: the reporting test passes: ran, reporting 23 of 23 pass.
- The successor decision exists with this work item in its frontmatter, the replaced record is gone, and the record that cited it names the successor; proof: read, and the change lists the three files: read.
- The README sentence about unsure choices names `noted` as well, and its test passes; proof: the order-flow test passes: ran, order-flow 11 of 11 pass.
- The managed block is unchanged; proof: the skills test, which checks the block, passes: ran, skills 36 of 36 pass in the review.
- The installed copies of the four skills equal their source after the sync; proof: the hashes: ran, the copies are byte-identical to the source.
- The changelog names the change under Unreleased, in Changed; proof: the changelog test passes: read, the bullet sits in Changed.
- The full suite passes; proof: the tester's totals: ran, 157 of 157 pass.
- The review verdict is pass: read, no finding needed a fix from the review. Three minor findings are recorded, see below.

## Unsure choices

None. Every decision of this item has the source `assistant`.

## Review findings

- F1: the deleted decision's id still appears in the closed work item of the consent rule and in this item's own
  files. Accepted: closed history, and this item's provenance.
- F2: the successor first left out "the work item stays delegated while it is implemented", which loom-implement
  still states. The review accepted it as debt. Before the close I restored that sentence in the successor decision
  as commit `fe22a87`, because the replacement rule asks the successor to restate what still binds.
- F3: the Why column of a `noted` row should say why the choice binds nothing else, but the skills do not tell the
  writer to say so. Accepted for now; one sentence each in loom-spec and loom-implement would close it.

## Undo

Revert the commits newest first: the closing commit, then `fe22a87`, `01ecc75`, `9960c14`, `db8ef0f`, `b790d06` and
`4ac998e`. Reverting `db8ef0f` restores the replaced decision file and the citation it had. The review file was never
committed, so it does not come back.

## Needs you

- Decide whether the managed block's row about unsure choices should change. That change needs your consent, under
  the consent decision for the loom block.
- Push `main` when ready: `git push origin main`. It publishes the commits listed by `git log origin/main..main`,
  which now include the commits of this item.

## Lessons

The replacement of a decision first dropped a sentence that another skill still follows; the review found it, and it
was restored before the close. A replacement needs a check against the old text, and no test makes that check.
