---
id: 02
status: open
blocked_by: [1]
owns: [tests/delegated.test.mjs, CHANGELOG.md]
---

# Pin the unanswered-round rule and note the change

## Goal

The delegated test pins the phrase in each of the three skills, and the changelog names the change.

## Acceptance

- [ ] One new test in `tests/delegated.test.mjs`: each of loom-spec, loom-implement and loom-autopilot contains
  the phrase `unanswered round`, and the autopilot full-mode bullet still says that full mode marks no row
  `proposed`.
- [ ] `CHANGELOG.md` has one bullet under `## [Unreleased]` in `### Changed`: a choice from an interview round the
  owner has not answered is recorded as proposed, not assistant.
- [ ] `node --test tests/delegated.test.mjs` and `node --test tests/changelog.test.mjs` pass.

## Notes

The lead makes this edit directly: one test file and one changelog bullet.
