---
id: 05
status: done
blocked_by: [01, 02, 03, 04]
owns: [.agents/skills, .claude/skills, skills-lock.json]
verify: node scripts/sync-skills.mjs && node .loom/validate.mjs check && node --test tests/*.test.mjs
---

# Refresh the installed copies and run the full check

## Goal

The installed copies and the lock file match the sources, and the whole repository passes its checks.

## Acceptance

- [x] The sync command rewrites the installed copies and the lock file.
- [x] `git status` after the sync shows changes only in the owned paths.
- [x] The validator and the full suite pass.

## Notes

The sync command needs the package runner. If it fails, stop and report; do not edit the copies by hand.

## Evidence

```
$ node scripts/sync-skills.mjs && node .loom/validate.mjs check && node --test tests/*.test.mjs
synced 11 skills and the validator
loom: documents ok
loom: documents ok
loom: documents ok
loom: documents ok
loom: documents ok
ℹ tests 168
ℹ pass 168
ℹ fail 0
ℹ duration_ms 173570.8142
exit 0
```
