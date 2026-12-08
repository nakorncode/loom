---
id: 02
status: done
blocked_by: [01]
owns: [CHANGELOG.md]
---

# Users can read about loom-release

## Goal

The README and the changelog tell a user what the new skill does.

## Acceptance

- [x] The README skill table has a `loom-release` row, and the layout tree shows `docs/RELEASE.md`.
- [x] `CHANGELOG.md` has an entry under Unreleased, Added.
- [x] `node --test tests/*.test.mjs` passes (full run in task 01; text-only change since).

## Notes

Say that it works out how the project releases, records that in `docs/RELEASE.md`, recommends the next
version (SemVer by default, with alpha, beta and rc for a young project) and performs a release, asking
before anything leaves the machine. README's "nothing is released" status is about loom itself and stays.

Ran: the README rows landed with task 01; `node --test tests/changelog.test.mjs` passed after the
entry. The full suite runs in the review.
