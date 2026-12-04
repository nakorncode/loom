---
id: 08
status: done
blocked_by: [01, 02, 03, 04, 05, 06, 07]
owns: [.agents/skills, .claude/skills, skills-lock.json]
verify: node scripts/sync-skills.mjs && node scripts/check.mjs main && node -e "if(!require('fs').readFileSync('.claude/skills/loom-review-proposed/SKILL.md','utf8').includes('plain chat text'))process.exit(1)"
---

# Refresh the installed copies and check once

## Goal

The repository runs the skills it ships, and the full suite has passed once.

## Acceptance

- [x] The installed copies match their sources.
- [x] The before-merge check passes.

## Notes

The check runs the full suite because setup code changed; it takes a little over a minute.

## Evidence

```
$ node scripts/sync-skills.mjs && node scripts/check.mjs main && node -e "if(!require('fs').readFileSync('.claude/skills/loom-review-proposed/SKILL.md','utf8').includes('plain chat text'))process.exit(1)"
synced 11 skills and the validator
loom: documents ok
loom: documents ok
loom: documents ok
loom: documents ok
loom: documents ok
ℹ tests 175
ℹ pass 175
ℹ fail 0
ℹ duration_ms 70080.9252
exit 0
```
