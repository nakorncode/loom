---
id: 04
status: done
blocked_by: [03]
owns: [skills/loom-implement/SKILL.md, skills/loom-init/SKILL.md, .agents/skills, .claude/skills, skills-lock.json, docs/decisions/20261203-1431-end-with-commands-and-finish-stops.md]
verify: node -e "const f=require('fs');const a=f.readFileSync('skills/loom-implement/SKILL.md','utf8'),b=f.readFileSync('skills/loom-init/SKILL.md','utf8'),d=f.readFileSync('docs/decisions/20261203-1431-end-with-commands-and-finish-stops.md','utf8');if(!a.includes('after the one that recorded the passing verdict'))throw new Error('review coverage missing');if(b.includes('only for a single maintainer'))throw new Error('setup wording');if(!d.includes('claimed task'))throw new Error('stop list');console.log('findings fixed')" && node --test tests/skills.test.mjs
---

# Fix the review findings

## Goal

Only reviewed commits can be merged, and the documents agree with each other.

## Acceptance

- [x] A merge is unsafe when the default branch tip is not the review's base, or the branch holds a
      commit after the one that recorded the passing verdict; the only ways on are leaving the branch
      or bringing it up to date and reviewing again.
- [x] A failure after the merge says the default branch already holds the work, and a printed push
      lists the commits it would publish.
- [x] The setup question's recommendation, the decision record's stop list and the interview record
      are corrected.

## Notes

- Findings F1 to F5 and F7 to F9 of the review. The interview record is part of the work item folder.

## Evidence

```
$ node -e "const f=require('fs');const a=f.readFileSync('skills/loom-implement/SKILL.md','utf8'),b=f.readFileSync('skills/loom-init/SKILL.md','utf8'),d=f.readFileSync('docs/decisions/20261203-1431-end-with-commands-and-finish-stops.md','utf8');if(!a.includes('after the one that recorded the passing verdict'))throw new Error('review coverage missing');if(b.includes('only for a single maintainer'))throw new Error('setup wording');if(!d.includes('claimed task'))throw new Error('stop list');console.log('findings fixed')" && node --test tests/skills.test.mjs
findings fixed
ℹ tests 28
ℹ pass 28
ℹ fail 0
exit 0
```
