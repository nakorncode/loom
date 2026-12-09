---
id: 02
status: done
blocked_by: [1]
owns: [CHANGELOG.md, .agents/skills/loom-guide, .claude/skills/loom-guide, skills-lock.json]
---

# Add the changelog entry and sync the installed copies

## Goal

The Unreleased section of `CHANGELOG.md` says that `loom-guide` may name `loom-retro` as an alternative once the repository holds decisions, and the installed copies and the lock file match the sources.

## Acceptance

- [x] `CHANGELOG.md` has one bullet under `### Changed` of `## [Unreleased]`, saying that the guide may offer `loom-retro` as an alternative once `docs/decisions/` holds a record, and never as the recommended command.
- [x] `node scripts/sync-skills.mjs` has run after task 01, and the copies under `.agents/skills/loom-guide` and `.claude/skills/loom-guide` match `skills/loom-guide`.
- [x] `node --test tests/changelog.test.mjs` and `node --test tests/sync.test.mjs` pass.

## Notes

Run the sync once in the foreground, then read `git status`. Only the loom-guide copies and `skills-lock.json` should change, besides `CHANGELOG.md`. If the sync changes the copy of another skill, stop and report it. Do not stage `docs/handoff/`, which is the owner's own untracked file.

Run: `node scripts/sync-skills.mjs` synced 14 skills; `git status` showed only the loom-guide copies, `skills-lock.json` and `CHANGELOG.md`. `changelog.test.mjs` and `sync.test.mjs`: 4 pass, 0 fail.
