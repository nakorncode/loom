---
id: 03
status: done
blocked_by: [2]
owns: [.agents/skills/loom-autopilot/, .claude/skills/loom-autopilot/, skills-lock.json]
---

# Sync the copies of loom-autopilot

## Goal

The two installed copies of loom-autopilot equal its source after the sync, references included.

## Acceptance

- [x] `node scripts/sync-skills.mjs` has run; `git status` shows changes only under the owned paths; the source and both
  copies of the skill file share one hash, and the reference file too.
- [x] `node --test tests/sync.test.mjs` passes.

## Notes

The lead runs the sync. If it changes any path outside the owned paths, stop and set the task aside.
