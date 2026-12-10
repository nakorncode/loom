---
id: 01
status: done
blocked_by: []
owns: [skills/loom-setup-vision/SKILL.md, skills/loom-setup-stack/SKILL.md, skills/loom-guide/SKILL.md, CHANGELOG.md, .agents/skills, .claude/skills, skills-lock.json]
---

# Mark and choose the open parts of a stack record

## Goal

Decisions D1 to D3 of the spec are in the skill sources.

## Acceptance

- [x] Spec acceptance items 1 to 4 hold.
- [x] `node --test tests/*.test.mjs` passes.

## Notes

After editing the sources, run `node scripts/sync-skills.mjs`.

Ran the sync and `node --test tests/*.test.mjs`: exit 0.
