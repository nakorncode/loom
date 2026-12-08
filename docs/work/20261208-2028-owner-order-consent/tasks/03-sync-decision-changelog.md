---
id: 03
status: done
blocked_by: [2]
owns: [.agents/skills/loom-autopilot/, .claude/skills/loom-autopilot/, skills-lock.json, docs/decisions/20261208-2045-consent-for-loom-block-change.md, CHANGELOG.md]
---

# Sync the autopilot copies, record the consent decision, and note the change

## Goal

The two installed copies of the autopilot match its source, the consent decision is on record for later
work, and the changelog names the change.

## Acceptance

- [x] `node scripts/sync-skills.mjs` has run; `git status` shows changes only under the owned paths; the
  two copies of the autopilot instructions equal its source by hash.
- [x] The decision record has the decision template's frontmatter, with `work_item:
  20261208-2028-owner-order-consent`, and states decision D1 with its consequences: a later change may not
  let the run alter the loom block without a consent that the order or the row's notes give.
- [x] `CHANGELOG.md` has one bullet under `## [Unreleased]` in `### Changed`, which says that the autopilot
  changes the loom block only with the owner's consent and sets a task aside without it.
- [x] `node --test tests/changelog.test.mjs` passes.

## Notes

The lead writes this task. If the sync changes any path outside the owned paths, stop and set the task
aside as the autopilot rules say; do not revert other copies by hand.
