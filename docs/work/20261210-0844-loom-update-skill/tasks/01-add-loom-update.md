---
id: 01
status: done
blocked_by: []
owns: [skills/loom-update, skills/loom-init, skills/loom-guide, skills/loom-equip, scripts/sync-skills.mjs, tests, AGENTS.md, README.md, CHANGELOG.md, .agents/skills, .claude/skills, skills-lock.json]
---

# Add loom-update and narrow loom-init to first setup

## Goal

The two skills a person installs each do one thing, as spec D1 to D8 say.

## Acceptance

- [x] `skills/loom-update/SKILL.md` exists, is not internal, and follows D3 to D6.
- [x] `loom-init` stops in a repository that holds a block.
- [x] Tests cover the two listed skills, the sync exclusion and the moved version guard.
- [x] README, block (version 12), guide, equip and CHANGELOG are updated.

## Notes

Write the tests first. Run `node scripts/sync-skills.mjs`, then `node --test tests/*.test.mjs`.

Ran node scripts/sync-skills.mjs, then node --test tests/*.test.mjs: 86 passed, 0 failed.
