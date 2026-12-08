---
id: 02
status: done
blocked_by: [1]
owns: [CHANGELOG.md, .agents/skills/loom-handoff, .claude/skills/loom-handoff, skills-lock.json]
---

# Add the changelog entry and sync the installed copies

## Goal

The Unreleased section of `CHANGELOG.md` tells a user that a handoff record names its target repository and that its receiver checks the skill claims it names, and the installed copies and the lock file match the sources.

## Acceptance

- [x] `CHANGELOG.md` has one bullet under `### Changed` of `## [Unreleased]`, saying that a handoff record names its target repository and that its receiver reads each loom skill a claim names before it trusts the claim.
- [x] `node scripts/sync-skills.mjs` has run after task 01, and the copies under `.agents/skills/loom-handoff` and `.claude/skills/loom-handoff` match `skills/loom-handoff`.
- [x] `node --test tests/changelog.test.mjs` and `node --test tests/sync.test.mjs` pass.

## Notes

Run the sync once in the foreground, then read `git status`. Only the loom-handoff copies and `skills-lock.json` should change. If the sync changes the copy of another skill, stop and report it: that skill's source has drifted, and fixing it is not part of this task.

Do not stage `docs/handoff/`, which is the owner's own untracked file.

Run: `node scripts/sync-skills.mjs` synced 13 skills; `git status` showed only the two loom-handoff copies (SKILL.md and its template, in each folder), `CHANGELOG.md` and `skills-lock.json`. `changelog.test.mjs` and `sync.test.mjs`: 4 pass, 0 fail.
