---
id: 01
status: done
blocked_by: []
owns: [skills/loom-init/templates/agents-block.md, skills/loom-setup-stack/SKILL.md, skills/loom-setup-vision/SKILL.md, AGENTS.md, README.md, CHANGELOG.md, .agents/skills, .claude/skills, skills-lock.json]
---

# Point to the stack record and cover a change of direction

## Goal

Decisions D1 to D3 of the spec are in the skill sources and their registration points.

## Acceptance

- [x] Spec acceptance items 1 to 4 hold.
- [x] `node --test tests/*.test.mjs` passes.

## Notes

After editing the sources, run `node scripts/sync-skills.mjs`.

Ran the sync and `node --test tests/*.test.mjs`: exit 0.
