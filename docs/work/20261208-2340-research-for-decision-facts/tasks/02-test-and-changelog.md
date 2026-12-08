---
id: 02
status: open
blocked_by: [1]
owns: [tests/delegated.test.mjs, CHANGELOG.md]
---

# Pin the research step and note the change

## Goal

The delegated test pins the research step in the gather section of the spec step, and the changelog names the change.

## Acceptance

- [ ] One new test in `tests/delegated.test.mjs`: the gather section of the spec step matches
  `/rests on facts you do not reliably know/` and `/run `..\/loom-research\/SKILL.md`/`.
- [ ] `CHANGELOG.md` has one bullet under `## [Unreleased]` in `### Changed`: the spec step runs loom-research for a
  fact that a choice rests on, and cites the record as the source.
- [ ] `node --test tests/delegated.test.mjs` and `node --test tests/changelog.test.mjs` pass.

## Notes

The lead makes this edit directly: one test file and one changelog bullet.
