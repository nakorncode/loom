---
id: 01
status: done
blocked_by: []
owns: [skills/loom-autopilot/SKILL.md, skills/loom-equip/SKILL.md, skills/loom-handoff/SKILL.md, skills/loom-implement/SKILL.md, skills/loom-interview/SKILL.md, skills/loom-prune-roadmap/SKILL.md, skills/loom-release/SKILL.md, skills/loom-research/SKILL.md, skills/loom-retro/SKILL.md, skills/loom-review-proposed/SKILL.md, skills/loom-review/SKILL.md, skills/loom-roadmap/SKILL.md, skills/loom-spec/SKILL.md]
---

# Every existing skill ends with the lettered menu

## Goal

The `## Next step` section of each owned skill asks for the menu of
`docs/decisions/20261210-0735-lettered-next-actions-menu.md`.

## Acceptance

- [x] The first paragraph of each section says: end with the next-actions menu, A the recommended command
  and at most two alternatives as B and C, each command in a code block under its label, written for the
  harness in use, and start none until the user picks one.
- [x] The skill-specific paragraphs keep which command is recommended.
- [x] A section that now ends by asking a question or a round of questions says that no menu follows.

## Notes

Replace only the generic wording; keep `/name`, `$name` and `@name` per harness. `loom-guide` and
`loom-init` belong to tasks 02 and 03. Check: `node --test tests/skills.test.mjs`. Copies are synced in
task 03.

Ran node --test tests/skills.test.mjs: passed.
