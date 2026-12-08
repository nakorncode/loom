---
id: 02
status: open
blocked_by: [1]
owns: [tests/lean-skills.test.mjs, CHANGELOG.md]
---

# Pin the registration section and note the change

## Goal

The lean-skills test pins the new section of the spec template and the rule's name in loom-spec, and the
changelog names the change.

## Acceptance

- [ ] One new test in `tests/lean-skills.test.mjs`: the spec template matches `/^## Registration points$/m`, and
  `skills/loom-spec/SKILL.md` contains `Registration points`.
- [ ] `CHANGELOG.md` has one bullet under `## [Unreleased]` in `### Changed`: loom-spec asks the spec to name the
  registration points of a change, before its tasks.
- [ ] `node --test tests/lean-skills.test.mjs` and `node --test tests/changelog.test.mjs` pass.

## Notes

The lead makes this edit directly: one test file and one changelog bullet.
