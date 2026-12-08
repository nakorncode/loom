---
id: 03
status: done
blocked_by: [2]
owns: [.agents/skills/loom-spec/, .claude/skills/loom-spec/, skills-lock.json]
---

# Sync the copies of loom-spec

## Goal

The two installed copies of loom-spec equal its source after the sync.

## Acceptance

- [x] `node scripts/sync-skills.mjs` has run; `git status` shows changes only under the owned paths; the three
  files of loom-spec share one hash.
- [x] `node --test tests/sync.test.mjs` passes.

## Notes

The lead runs the sync. If it changes any path outside the owned paths, stop and set the task aside.
