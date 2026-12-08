---
id: 03
status: done
blocked_by: [2]
owns: [.agents/skills/loom-spec/, .claude/skills/loom-spec/, .agents/skills/loom-implement/, .claude/skills/loom-implement/, .agents/skills/loom-autopilot/, .claude/skills/loom-autopilot/, skills-lock.json]
---

# Sync the copies of the three skills

## Goal

The installed copies of loom-spec, loom-implement and loom-autopilot equal their source after the sync.

## Acceptance

- [x] `node scripts/sync-skills.mjs` has run; `git status` shows changes only under the owned paths; each
  skill's three files share one hash.
- [x] `node --test tests/sync.test.mjs` passes.

## Notes

The lead runs the sync. If it changes any path outside the owned paths, stop and set the task aside.
