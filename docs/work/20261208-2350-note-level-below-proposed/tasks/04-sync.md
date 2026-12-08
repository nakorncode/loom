---
id: 04
status: open
blocked_by: [3]
owns: [.agents/skills/loom-spec/, .claude/skills/loom-spec/, .agents/skills/loom-implement/, .claude/skills/loom-implement/, .agents/skills/loom-autopilot/, .claude/skills/loom-autopilot/, .agents/skills/loom-review-proposed/, .claude/skills/loom-review-proposed/, skills-lock.json]
---

# Sync the copies of the four skills

## Goal

The installed copies of the four skills equal their source after the sync.

## Acceptance

- [ ] `node scripts/sync-skills.mjs` has run; `git status` shows changes only under the owned paths; each skill's files
  share one hash in source and both copies.
- [ ] `node --test tests/sync.test.mjs` passes.

## Notes

The lead runs the sync. If it changes any path outside the owned paths, stop and set the task aside.
