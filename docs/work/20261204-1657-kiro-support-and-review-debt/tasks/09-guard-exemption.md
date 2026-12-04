---
id: 09
status: done
blocked_by: [08]
owns: [skills/loom-implement, skills/loom-spec-and-implement, .agents/skills, .claude/skills, skills-lock.json]
verify: node scripts/sync-skills.mjs && node .loom/validate.mjs check && node --test tests/skills.test.mjs && node -e "const f=require('fs');if(!/Except in a .do-nothing. run, first/.test(f.readFileSync('skills/loom-implement/SKILL.md','utf8'))||!f.readFileSync('skills/loom-spec-and-implement/SKILL.md','utf8').includes('uncommitted changes at closing'))process.exit(1)"
---

# Exempt do-nothing from the closing guard and list the new stop

## Goal

A passing do-nothing run reaches its hand-over, and both stop lists name the closing guard.

## Acceptance

- [x] The closing guard of loom-implement says first that a `do-nothing` run is exempt, and such a run still sets the
      spec status without committing.
- [x] The stop lists of loom-implement and loom-spec-and-implement name uncommitted changes at closing.
- [x] The installed copies match their sources, and the validator and the skill tests pass.

## Notes

Findings F6 and F7 of the review.

## Evidence

```
$ node scripts/sync-skills.mjs && node .loom/validate.mjs check && node --test tests/skills.test.mjs && node -e "const f=require('fs');if(!/Except in a .do-nothing. run, first/.test(f.readFileSync('skills/loom-implement/SKILL.md','utf8'))||!f.readFileSync('skills/loom-spec-and-implement/SKILL.md','utf8').includes('uncommitted changes at closing'))process.exit(1)"
synced 11 skills and the validator
loom: documents ok
ℹ tests 35
ℹ pass 35
ℹ fail 0
ℹ duration_ms 6389.5853
exit 0
```

Findings F6 and F7 of the review.
