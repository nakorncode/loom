---
id: 05
status: open
blocked_by: [01, 02, 03, 04]
owns: [.agents/skills, .claude/skills, skills-lock.json]
verify: node scripts/sync-skills.mjs && node .loom/validate.mjs check && node --test tests/*.test.mjs
---

# Refresh the installed copies and run the full check

## Goal

The installed copies and the lock file match the sources, and the whole repository passes its checks.

## Acceptance

- [ ] The sync command rewrites the installed copies and the lock file.
- [ ] `git status` after the sync shows changes only in the owned paths.
- [ ] The validator and the full suite pass.

## Notes

The sync command needs the package runner. If it fails, stop and report; do not edit the copies by hand.

## Evidence
