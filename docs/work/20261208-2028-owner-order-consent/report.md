---
work_item: 20261208-2028-owner-order-consent
created: 2026-12-08T21:20:00+07:00
---

# Report: Let the owner's words grant consent to change the loom block

## Result

An autopilot run may now change the managed loom block of the instruction file, but only with the owner's
consent. Consent is an order in plain words that names the loom block, or a line
`Consent: the loom block of the instruction file may change.` in the roadmap row's notes. Without consent,
the run sets that task aside with its reason and goes on, instead of stopping the whole run.

Not done yet: the set-aside task of R39 still waits for the owner's consent. The review accepted one
line-wrap issue in section 8 of the autopilot skill as debt.

## Try it

1. Open `skills/loom-autopilot/SKILL.md` at section 2, step 3. It should say that the loom block changes only
   with consent.
2. Open section 8 of the same file. It should say that a task needing the loom block without consent is set
   aside.
3. Run `node --test tests/autopilot.test.mjs`. The output should end with 39 tests, 39 pass and 0 fail.

## Checked

- The autopilot text states the consent rule in its preflight and the set-aside of a task without consent in its stops; proof: the autopilot test file passes: read, the review ran `node --test tests/autopilot.test.mjs` with 39 of 39 passing.
- The two installed copies of the autopilot skill equal its source after the sync; proof: the hashes of the three files: read, the three files share one hash.
- The decision record of D1 exists, with this work item in its frontmatter; proof: it is in the item's commits: read, `docs/decisions/20261208-2045-consent-for-loom-block-change.md` has the `work_item` field.
- The changelog names the change under Unreleased; proof: the changelog test passes: read, the bullet is under Unreleased and the changelog test is part of the full suite.
- The full suite passes; proof: the tester's totals: read, the caller reported 151 of 151.
- The review verdict is pass: read, the verdict is pass with one accepted debt item.

## Unsure choices

- D2, proposed: when a task needs the loom block and the owner has not given consent, the run sets the task
  aside and goes on, instead of asking the owner during the run. If this is wrong, a long run may leave that
  task unfinished until the owner gives consent in a later order or in a note.

## Undo

Revert the commits newest first: the closing commit, then `606a959`, `175caff`, `1d4e924` and `5f498ea`.
Reverting the closing commit restores the task files. The review file was never committed, so it does not
come back.

## Needs you

- Review D2 above and say whether it stands.
- Push `main` to `origin` when ready: `git push origin main`. This publishes every commit listed by
  `git log origin/main..main`, which includes the commits of this item.

## Lessons

The wording tests pin exact text, so one changed sentence cost a test edit and a sync. The first version of
the new test used the wrong section slice, which is the kind of cost R44 would remove.
