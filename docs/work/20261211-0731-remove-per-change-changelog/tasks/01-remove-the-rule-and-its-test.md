---
id: 01
status: done
blocked_by: []
owns: [AGENTS.md, tests/changelog.test.mjs]
---

# Remove the per-change CHANGELOG rule and its test

## Goal

`AGENTS.md` no longer asks for a CHANGELOG entry for each change, and the test that pins that sentence is gone.

## Acceptance

- [x] The Rules line that begins "Every change a user of the pack can notice adds an entry under Unreleased" is replaced by one line: the CHANGELOG is written at release time from the commits since the release baseline, as the release guide says. The sentence "The version numbers mean what that file says." stays.
- [x] `tests/changelog.test.mjs` keeps the test "Unreleased sits above the versions, which carry a date" and removes the test "the repository rules ask for an entry for every change a user can notice".

## Notes

Change only the paths in `owns`. Check with `node --test tests/changelog.test.mjs` while working; run the full suite `node --test tests/*.test.mjs` once at the end and record its totals. Do not add an entry to `CHANGELOG.md` here; task 05 does that.

Run: `node --test tests/changelog.test.mjs` gave 1 test, 1 pass, 0 fail. The full suite runs once in task 05.
