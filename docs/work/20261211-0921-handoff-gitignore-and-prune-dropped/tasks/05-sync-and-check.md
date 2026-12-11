---
id: 05
status: done
blocked_by: [01, 02, 03, 04]
owns: [.agents/skills, .claude/skills, skills-lock.json]
---

# Sync the skill copies and run the suite

## Goal

The installed copies of the changed skills match their sources, and the whole test suite passes.

## Acceptance

- [x] `node scripts/sync-skills.mjs` exits 0. If the run is offline and `npx skills@1.10.0` cannot start, the task says so and waits for the network; it does not edit the copies by hand.
- [x] `.agents/skills/loom-prune-roadmap`, `.agents/skills/loom-handoff`, `.claude/skills/loom-prune-roadmap` and `.claude/skills/loom-handoff` match `skills/` for those folders, and `loom-init` copies match its source.
- [x] `node --test tests/*.test.mjs` passes, read from its output file. The tester reports the totals only.

## Notes

The sync is one command the lead runs. The test suite run is the tester's, per the team rules.
Run: `node scripts/sync-skills.mjs` printed `synced 16 skills` and exited 0. The suite ran 86 tests, 86 pass,
0 fail, exit 0.
