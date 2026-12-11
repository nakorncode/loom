---
id: 05
status: done
blocked_by: [01, 02, 03, 04]
owns: [CHANGELOG.md, skills-lock.json, .agents/skills/loom-spec, .claude/skills/loom-spec, .agents/skills/loom-release, .claude/skills/loom-release]
---

# Refresh the skill copies and record the change in the changelog

## Goal

The copies and lock file match the sources, and the CHANGELOG carries one Unreleased entry for this change.

## Acceptance

- [x] `node scripts/sync-skills.mjs` runs and the copies of `loom-spec` and `loom-release` match `skills/`.
- [x] `CHANGELOG.md` has one entry under Unreleased, under Changed, saying that the changelog is now written at release time from commits and no longer per change. Write it in English.
- [x] `node --test tests/*.test.mjs` passes, and its totals are recorded in the Notes.

## Notes

Run the sync only after tasks 02 and 03 are done. Do not edit the copies by hand. The sync also refreshes `skills-lock.json`; keep that change.

Run: `node scripts/sync-skills.mjs` gave "synced 16 skills". `node --test tests/*.test.mjs` gave 86 tests, 86 pass, 0 fail.
