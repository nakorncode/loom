---
id: 03
status: done
blocked_by: [2]
owns: [tests/delegated.test.mjs, tests/reporting.test.mjs, CHANGELOG.md]
---

# Pin the note level and note the change

## Goal

The tests pin the `noted` wording in each skill, and the changelog names the change.

## Acceptance

- [x] One new test in `tests/delegated.test.mjs`: loom-spec and the autopilot default mode say `binds nothing else` and
  `noted`; loom-implement says `noted` in the same step as its `proposed` sentence.
- [x] One new test in `tests/reporting.test.mjs`: loom-review-proposed says that a `noted` choice is not reviewed there.
- [x] `CHANGELOG.md` has one bullet under `## [Unreleased]` in `### Changed`: a less sure choice that binds nothing else
  is recorded as `noted`, and the other less sure choices stay `proposed`.
- [x] `node --test tests/delegated.test.mjs`, `node --test tests/reporting.test.mjs`, `node --test tests/order-flow.test.mjs`
  and `node --test tests/changelog.test.mjs` pass.

## Notes

The lead makes these edits directly: two test files and one changelog bullet.
