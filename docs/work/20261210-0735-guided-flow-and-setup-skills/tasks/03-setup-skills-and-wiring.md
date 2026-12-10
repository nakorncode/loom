---
id: 03
status: done
blocked_by: [01, 02]
owns: [skills/loom-setup-vision, skills/loom-setup-stack, skills/loom-init, AGENTS.md, README.md, GLOSSARY.md, CHANGELOG.md, tests/skills.test.mjs, .agents/skills, .claude/skills, skills-lock.json]
---

# Add the two setup skills and register them

## Goal

A new repository goes from `loom-init` to its vision, its stack and its roadmap, and every registration
point names the new skills.

## Acceptance

- [x] `loom-setup-vision` has `SKILL.md` and `templates/vision.md` with the headings Goal, Users, Kind, In
  scope, Out of scope and Constraints, and follows spec D7, D8 and D12.
- [x] `loom-setup-stack` has `SKILL.md`, uses `../loom-spec/templates/decision.md` and
  `../loom-research/SKILL.md`, and follows spec D9 to D12.
- [x] Next step: vision recommends `loom-setup-stack`; stack recommends `loom-roadmap`, then
  `loom-interview`.
- [x] `loom-init`: both install commands name sixteen skills, the count in the text matches, and the welcome
  and the ending after a first setup recommend `loom-setup-vision`, then `loom-interview` or `loom-roadmap`.
- [x] The block template is `v:11`, has a table row for each new skill, the menu rule of the decision and a
  line to read `docs/VISION.md` when it exists. `AGENTS.md` carries it and keeps its finish mode.
- [x] The README has a section with the four paths of spec D4, two rows in the skills table and the new
  layout entry `docs/VISION.md`.
- [x] GLOSSARY has **next-actions menu** and **vision**; CHANGELOG has entries under Unreleased.
- [x] A new test in `tests/skills.test.mjs` fails when an install command misses a skill folder.

## Notes

Descriptions hold "Use when", no unquoted colon, and `internal: true` under `metadata`. Write the test
first. Then run `node scripts/sync-skills.mjs`, then `node --test tests/*.test.mjs`.

Ran node scripts/sync-skills.mjs (16 skills), then node --test tests/*.test.mjs: 84 passed, 0 failed.
