---
work_item: 20261210-0844-loom-update-skill
created: 2026-12-10T08:55:00+07:00
---

# Report: updating loom has its own skill, and loom-init only sets a repository up

## Result

There are now two skills a person installs. `loom-init` sets a repository up the first time and changes
nothing in one that already has loom. `loom-update` updates, repairs and reconfigures it, and first offers
to update your own copies. The link script of a clone now links only these two. It has not been run on a real
repository yet.

## Try it

1. In the clone, run `node scripts/link-skills.mjs` so that `loom-update` appears among your skills.
2. In a repository that has loom, run `/loom-init`. It should change nothing and name `loom-update`.
3. Run `/loom-update` there. It should ask before updating your own copies, then commit `chore: update loom`.

## Checked

- Listing the pack shows `loom-init` and `loom-update` only: ran, by the test that lists the pack.
- `loom-init` and `loom-update` behave as decided: read.
- Neither install command nor the sync puts `loom-update` into a repository: ran, by the tests.
- The block is version 12 with a row for `loom-update`: ran, by the test that compares the block.
- The README, the guide and the equip skill name `loom-update`: read.
- `node --test tests/*.test.mjs` passes: ran, 86 passed and 0 failed.
- A person updates one real repository with `loom-update`: person, follow Try it.

## Unsure choices

None.

## Undo

Revert the commits of this work item, from `docs: spec 20261210-0844-loom-update-skill` to
`docs: close 20261210-0844-loom-update-skill`. A repository already updated keeps block version 12.

## Needs you

- Link or install `loom-update` on your machine, as under Try it.
- Push when ready: `git push origin main`.
- Two things the review left, both outside this work: the R38 note in the roadmap still says an update is a
  `loom-init` run; and the warning about edited copies reads only uncommitted edits, so an edit already
  committed is overwritten without a warning, though Git keeps it.

## Lessons

Splitting a skill leaves old advice in the changelog and the roadmap; search them for the old name. The
untracked handoff folder makes every merge stop and ask.
