---
work_item: 20261209-0917-test-suite-decision
created: 2026-12-09T10:04:38+07:00
---

# Report: Keep the structural tests, drop the wording tests, and state the test command as a decision

## Result

The test suite no longer fails when the wording of a skill changes. The tests that only checked sentences, phrases and
words of skill, template, reference and README text were removed from seven files, 91 tests in all, and the suite went
from 170 tests to 79, all passing. The tests that check the shape of documents, the installed copies, the managed block,
names, the changelog, the package and the sync script stay. Line 21 of `AGENTS.md` keeps the test command and points to
the decision record `docs/decisions/20261209-0951-test-command-and-ci.md`, which says what the tests keep and what CI runs.

Not done yet: the in-force decision `docs/decisions/20261208-2045-consent-for-loom-block-change.md` still says its rule
is pinned by `tests/autopilot.test.mjs`, which is no longer true. A separate change should reword that sentence. A change
to a skill's wording now needs review, not a test, to catch a mistake.

## Try it

1. Run `node --test tests/*.test.mjs` in the repository root. You should see 79 tests, 79 pass and 0 fail.
2. Open `docs/decisions/20261209-0951-test-command-and-ci.md` to read what the suite keeps and why.
3. Open the Classification table in `docs/work/20261209-0917-test-suite-decision/spec.md` to see, file by file, how many
   tests were removed and how many were kept.

## Checked

- The wording tests of the seven files are removed by the rule of D1, and each task's notes name them: read. All 91
  removed tests were read at the base commit `faf5f54`, and each one matches a phrase, sentence or word of skill,
  template, reference or README prose. The notes of tasks 02, 03 and 04 name every removed test.
- Every structural test of the suite still exists and passes: ran. The tester ran `node --test tests/*.test.mjs` on the
  branch: 79 tests, 79 pass, 0 fail.
- Line 21 of `AGENTS.md` keeps the command and points to the decision: read. Lines 21 and 22 sit above the managed
  block, which starts at line 24, so the block is unchanged.
- The decision record exists with status `in-force` and this work item in its frontmatter: read.
- The review verdict is `pass`: read. See `review.md` in the history of this item for the review record; the reviewer
  corrected one claim of the decision record (commit `1d75a89`).

## Unsure choices

- D1 has two borderline points. The handoff template test on the frontmatter placeholder was removed as wording, though a
  keys-only check could have stayed; the reviewer flagged it as the nearest call. The field labels of the four-harness
  reference (`Keep going:`, `Permission:`, `Bound:`, `Resume:`) were treated as wording. If either is wrong, restoring
  the test costs one commit.
- D1 keeps checks of a character or a markup rule over a file, such as no Thai text and no HTML comment, as structural.
  This clarification is a choice made in the spec, not a literal part of the owner's answer. If it is wrong, those two
  tests can be removed in one commit.

## Undo

Revert the commits of this item newest first, from the close commit back to `a520666`: `1d75a89`, `44a3527`, `c9c1e10`,
`69c5679`, `8abfd1d`, `f6f0396`, `85d7c1f` and `a520666`. Reverting them brings back the 91 tests and the old `AGENTS.md`
line 21. The commit `faf5f54` on `main` is not part of this item's changes and stays.

## Needs you

None of the acceptance items needs a person. The commits are on local `main` and are not pushed. Run this yourself to
publish them:

```
git push origin main
```

## Lessons

- The first automatic classification of the tests marked several wording tests as structural. Read each borderline test
  before the tasks are written, not after.
- Create the work branch before the first commit of an item. The interview commit `faf5f54` landed on `main` directly.
