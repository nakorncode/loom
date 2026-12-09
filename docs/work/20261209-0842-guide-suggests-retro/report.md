---
work_item: 20261209-0842-guide-suggests-retro
created: 2026-12-09T09:05:00+07:00
---

# Report: Let loom-guide offer loom-retro as an alternative once the repository holds decisions

## Result

`loom-guide` now names `loom-retro` among its alternatives, but only when the repository has a record in
`docs/decisions/`. The guide never recommends it as the next command, so a project without decisions sees the same
recommendation as before. The guide's table of states is unchanged. The change follows the owner's review of decision
D4 of the retro work item, which asked for the guide to suggest the skill.

Not done yet:

- Nothing else. The retro skill itself is unchanged, and it still runs only when the owner starts it.

## Try it

1. In a repository that has a record in `docs/decisions/`, run `loom-guide`. Among the alternatives, `loom-retro` may
   appear, and the recommended command is still the one the state of the repository gives.
2. In a repository with no record in `docs/decisions/`, run `loom-guide`. `loom-retro` does not appear.
3. Run `node --test tests/lean-skills.test.mjs`. You should see 9 pass and 0 fail.

## Checked

- The Read section of `loom-guide` has a step for `docs/decisions/`: ran, `node --test tests/lean-skills.test.mjs`: 9 pass, 0 fail.
- `loom-guide` names `loom-retro` as an alternative only when `docs/decisions/` holds a record, and says it is never the recommended command: ran, the same run.
- The table of states is unchanged: ran, the same run, including the existing row pin.
- The Unreleased section of the changelog has an entry for the change: ran, `node --test tests/changelog.test.mjs`: pass.
- The installed copies and the lock file match the sources after the sync: ran, `node --test tests/sync.test.mjs`: pass.
- The full suite passes: ran, `node --test tests/*.test.mjs` by the tester after the review: 170 pass, 0 fail.

## Unsure choices

None. The condition and the wording come from the owner's changed decision, not from a choice the run made.

## Undo

Revert the commits of this item, newest first: the closing commit `docs: close 20261209-0842-guide-suggests-retro`, then
`06faf38`, `c6b39e2` and `40c36e8`. Reverting them restores the guide as it was before this change.

## Needs you

None of the checks needs a person. To publish, run `git push origin main`; this run never pushed.

## Lessons

- A decision that asks for a suggestion in another skill needs its own work item, because it changes that skill's text
  and tests. Recording the change on the decision alone does not change the guide.
