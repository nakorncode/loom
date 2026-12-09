---
work_item: 20261208-1953-loom-retro-skill
created: 2026-12-09T08:45:00+07:00
---

# Report: loom-retro: re-check a project and advise on large stack changes

## Result

A new skill, `loom-retro`, re-checks a whole project against the decisions and specs it already has, and advises
whether a large change of stack is worth its risk and cost. It is most useful early in a project's life. It writes
one research record per judgment and changes nothing else: a roadmap row, a decision or a spec is still added by
hand. `loom-init` installs it, and the managed block of the instruction file now names it, at block version `v:10`.

Not done yet:

- The skill runs by hand only, and the loom guide does not suggest it (decision D4, see Unsure choices).
- Every repository gets the new block only when it runs `loom-init` again.

## Try it

1. In a repository that has decisions in `docs/decisions/` or specs in `docs/work/`, run `loom-retro` by hand.
2. Read the research record it writes under `docs/research/`. It states a verdict only for claims it verified, and
   names what would settle any claim it could not verify.
3. Open `AGENTS.md` and check that the loom block says `<!-- loom:start v:10 -->` and that its routing table has a
   `loom-retro` row after the `loom-release` row.

## Checked

- Skill file with the frontmatter of the other pack skills and the steps of decisions D3 to D9: ran, `node --test tests/skills.test.mjs`: 38 pass, 0 fail.
- `loom-init` installs `loom-retro`, and the README skills table has its row: ran, `node --test tests/retro.test.mjs`: 3 pass; `node --test tests/order-flow.test.mjs`: 11 pass.
- The decision of D2 is a decision record with the id `20261208-2010-retro-advises-through-research-records` and this work item in its frontmatter: read, in commit 1677cb9.
- The changelog names `loom-retro` under Unreleased: ran, `node --test tests/changelog.test.mjs`: 2 pass.
- Running the sync script makes the copies equal to the source, and the full suite passes: ran, copies compared byte for byte with `cmp`, and `node --test tests/*.test.mjs` by the tester after task 05: 168 pass, 0 fail.
- The review verdict is `pass`: read, in review.md, which is deleted at close; the one minor finding F1 was fixed in commit 3425c34.

## Unsure choices

- D4, proposed: the skill runs by hand only, and the loom guide does not suggest it. Being unsure, the run chose the
  cheaper option: by hand is easy to change later. If it is wrong, users who would have benefited from a suggestion
  do not see the skill in the guide until a later decision changes it. The decision is in `questions.md`.

## Undo

Revert the commits of this item, newest first: the closing commit, then `5529ba1`, `3425c34`, `e43902a`, `f3bd8db`,
`bd8da52`, `1677cb9`, `06a37ff`, `e9217e7` and `4e0d45e`. The consent commit `0047fc8` and the roadmap commit
of the block change are kept as the record of the owner's consent. Or run `loom-review-proposed` for the one proposed
decision, which can revert the item after your yes.

## Needs you

None of the checks needs a person. The change of the loom block is recorded by the Consent line of R39 in
`docs/ROADMAP.md`. To publish, run `git push origin main`; this run never pushed.

## Lessons

- The full suite found a test that pinned the block version `v:9`, outside the files task 04 owned. It was fixed by a
  new task 05, which makes the test version-free. Pin a version only when the version is the point of the check.
- The review was run on the diff before the suite. The lead ran the full suite after the review, which is why task 05
  exists; the review record does not cover task 05's one-line change.
