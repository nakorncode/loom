---
id: 02
status: done
blocked_by: [1]
owns: [tests/autopilot.test.mjs, CHANGELOG.md]
---

# Pin the optional goal line and note the change

## Goal

The autopilot test pins the optional wording, and the changelog names the change.

## Acceptance

- [x] One new test in `tests/autopilot.test.mjs`: the start section matches `/It is optional: type it as `\/goal`/`,
  `/The run does not need it/` and `/resumes when the same command runs again/`.
- [x] `CHANGELOG.md` has one bullet under `## [Unreleased]` in `### Changed`: the goal line of the autopilot is optional,
  and a stopped run resumes by running the same command again.
- [x] `node --test tests/autopilot.test.mjs` and `node --test tests/changelog.test.mjs` pass.

## Notes

The lead makes this edit directly: one test file and one changelog bullet.
