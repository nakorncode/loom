---
work_item: 20261208-2130-registration-points-in-spec
created: 2026-12-08T22:05:00+07:00
---

# Report: Name the registration points of a change in the spec, before the tasks

## Result

A spec now names the places outside the code that a change must also touch, before its tasks are written:
the README skill table, the install lines of loom-init, the managed block of the instruction file and its
template, the copies and lock file from the sync, the changelog, the glossary, and the tests that name skills.
Each place is owned by a task, or marked not touched with its reason. The rule is text only: no script checks
it, and loom-implement and loom-review do not read the section yet. This item's own spec has no such section,
because it was written before the rule existed.

## Try it

1. Open `skills/loom-spec/SKILL.md` at section 2. It should say that the spec names its registration points
   before the tasks are written.
2. Open `skills/loom-spec/templates/spec.md`. It should hold a `Registration points` section between
   Technical shape and Risks.
3. Run `node --test tests/lean-skills.test.mjs`. The output should end with 8 tests, 8 pass and 0 fail.

## Checked

- loom-spec says that the spec names its registration points before the tasks are written, and that each point is owned by a task or marked not touched; proof: the lean-skills test passes: ran, `node --test tests/lean-skills.test.mjs` gave 8 of 8 pass.
- The spec template holds a `## Registration points` section; proof: the same test: ran, the same test.
- The two installed copies of loom-spec equal its source after the sync; proof: the hashes of the three files: ran, the three files of each copy share one hash.
- The changelog names the change under Unreleased, in Changed; proof: the changelog test passes: read, the bullet is under Changed.
- The full suite passes; proof: the tester's totals: ran, the caller reported 152 of 152 pass; the review did not rerun it.
- The review verdict is pass: read, the verdict is pass with one accepted debt item.

## Unsure choices

None. Every decision of this item has the source `assistant`.

## Undo

Revert the commits newest first: the closing commit, then `478040e`, `af6cb89`, `82ccebf` and `141b5c4`.
Reverting the closing commit restores the task files. The review file was never committed, so it does not
come back.

## Needs you

- Push `main` when ready: `git push origin main`. It publishes the commits listed by `git log origin/main..main`,
  which now include the commits of this item.

## Lessons

R40's spec named source paths, which loom-spec forbids in a spec; R41's spec was fixed before its commit. The
writer has to check that rule itself, since no test does.
