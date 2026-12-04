---
id: 03
status: dropped
blocked_by: [02]
owns: [.agents/skills/loom-implement, .claude/skills/loom-implement, skills-lock.json]
verify: node scripts/sync-skills.mjs && node .loom/validate.mjs check
---

# Refresh the installed loom-implement copies with the sync command

## Goal

The installed copies of loom-implement in the two shared folders match the updated source, and the
validator passes.

## Acceptance

- [ ] The sync command runs to completion.
- [ ] `git status` shows changes only under the loom-implement copies and the lock file.
- [ ] The validator passes.

## Notes

The sync command rewrites every installed skill copy and the validator. If `git status` shows a change
outside the owned paths, stop and ask before committing; do not commit those changes in this task.

The sync command calls the package runner. If it fails for lack of network access, stop, report the
output, and do not edit the copies by hand.

## Evidence

