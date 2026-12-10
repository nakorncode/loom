---
work_item: 20261210-0938-stack-record-in-use
created: 2026-12-10T09:42:00+07:00
---

# Report: Agents read the stack record, and setup handles a change of direction

## Result

Agents in a loom repository are now told to read the stack record before they plan or change code. When you
state a target stack for a repository that already has code, `loom-setup-stack` records the target and says
how the code differs. After you change the vision, `loom-setup-vision` lists the decisions that no longer fit
and offers to remove them. Not done: when only part of an old stack record survives a change of vision,
nothing asks you to choose the missing parts.

## Try it

1. In another repository that uses loom, update your own copies of loom, then run `/loom-update`. The loom
   block should open with `v:13` and mention the stack record.
2. In a repository with code and no stack record, run `/loom-setup-stack` and state the stack you want to
   move to. The record should name your target and how the code differs.

## Checked

- The block template and the block in `AGENTS.md` carry D1 under number 13: ran, the two blocks differ only in the finish mode line.
- `loom-setup-stack` describes D2: read, section 2 and Next step of the skill.
- `loom-setup-vision` describes D3: read, section 4 of the skill.
- The repository's skill copies match their sources: ran, sync and diff of the changed skills.
- `node --test tests/*.test.mjs` passes: ran, 87 of 87.

## Unsure choices

None.

## Undo

Revert commits `b8be368` and `d9afd28`.

## Needs you

Push `main` when you want to publish the change: `git push origin main`.

## Lessons

A review found that a partial stack record would count as complete. Handling it changes how a recorded stack
is treated, so it needs its own order.
