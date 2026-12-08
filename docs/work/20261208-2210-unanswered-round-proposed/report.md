---
work_item: 20261208-2210-unanswered-round-proposed
created: 2026-12-08T23:05:00+07:00
---

# Report: Mark the choices of an unanswered interview round as proposed

## Result

When the owner does not answer an interview round and the run later decides its questions, each such choice is
now recorded with a source starting with `proposed`, not `assistant`. The owner then gets the same later review
that a `proposed` row gets. The rule is written into three skills: loom-spec, loom-implement, and the default
mode of loom-autopilot. Full mode of loom-autopilot is unchanged by design, because it marks no row `proposed`.

Not done: no script checks the rule, and past work items keep the sources they already recorded.

## Try it

1. Open `skills/loom-spec/SKILL.md` at section 1. A paragraph should say that a choice from an unanswered round
   gets a source starting with `proposed`.
2. Run `node --test tests/delegated.test.mjs`. The output should end with 13 tests, 13 pass and 0 fail.

## Checked

- Loom-spec, loom-implement and loom-autopilot say that a choice from an unanswered round gets a source starting with `proposed`; proof: the delegated test passes: ran, `node --test tests/delegated.test.mjs` gave 13 of 13 pass.
- The full mode text of loom-autopilot is unchanged; proof: the autopilot test passes: ran, the test pins the full-mode sentence.
- The two installed copies of each of the three skills equal their source after the sync; proof: the hashes: ran, the hashes match for each skill.
- The changelog names the change under Unreleased, in Changed; proof: the changelog test passes: read, the bullet sits in Changed.
- The full suite passes; proof: the tester's totals: ran, the caller reported 153 of 153; the review did not rerun it.
- The review verdict is pass: read, no blocking finding.

## Unsure choices

None. Every decision of this item has the source `assistant`.

## Undo

Revert the commits newest first: the closing commit, then `d8d823d`, `7d77ef5`, `063d040` and `f3fef7c`.
Reverting the closing commit restores the task files. The review file was never committed, so it does not come
back.

## Needs you

- Push `main` when ready: `git push origin main`. It publishes the commits listed by `git log origin/main..main`,
  which now include the commits of this item.

## Lessons

The same rule now sits in three skills, and no check ties the three texts together. A later change to it must
edit all three, and the review has to read each one.
