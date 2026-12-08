---
id: 02
status: open
blocked_by: [01]
owns: [README.md, CHANGELOG.md]
---

# Users can read about loom-release

## Goal

The README and the changelog tell a user what the new skill does.

## Acceptance

- [ ] The README skill table has a `loom-release` row, and the layout tree shows `docs/RELEASE.md`.
- [ ] `CHANGELOG.md` has an entry under Unreleased, Added.
- [ ] `node --test tests/*.test.mjs` passes.

## Notes

Say that it works out how the project releases, records that in `docs/RELEASE.md`, recommends the next
version (SemVer by default, with alpha, beta and rc for a young project) and performs a release, asking
before anything leaves the machine. README's "nothing is released" status is about loom itself and stays.
