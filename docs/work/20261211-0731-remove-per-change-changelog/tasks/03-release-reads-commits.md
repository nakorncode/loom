---
id: 03
status: done
blocked_by: [01]
owns: [skills/loom-release/SKILL.md]
---

# Make loom-release read the changes from commits

## Goal

`loom-release` builds the changelog from the commits since the release baseline, and no longer relies on
`Unreleased` entries that agents wrote for each change.

## Acceptance

- [x] Where the skill reads "the Unreleased part of the changelog and the reports of closed work items" (about line 53), it reads the commits since the baseline, plus the closed work items' reports when they exist.
- [x] Step 4 (about line 102) no longer says "move the Unreleased entries of the changelog under the version". It says the changelog section for the version is written from those commits, and the `Unreleased` heading stays.
- [x] The baseline is the commit that last set the version in `package.json`, as the spec's D2 says; no tag is required.
- [x] `tests/release.test.mjs` passes.

## Notes

Change only `skills/loom-release/SKILL.md`; do not touch the release guide template. Commit messages are read by their type prefix, and an untyped subject is listed under other.

Run: `node --test tests/release.test.mjs` gave 8 tests, 8 pass, 0 fail. The baseline order already in the skill (latest tag, else the commit that last set the version) gives the version commit here, since the repository has no tags; the skill text was not changed for it.
