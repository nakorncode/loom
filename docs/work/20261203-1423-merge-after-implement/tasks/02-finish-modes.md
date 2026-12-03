---
id: 02
status: done
blocked_by: []
owns: [skills/loom-implement/SKILL.md, skills/loom-spec-and-implement/SKILL.md]
verify: node -e "const f=require('fs');const a=f.readFileSync('skills/loom-implement/SKILL.md','utf8'),b=f.readFileSync('skills/loom-spec-and-implement/SKILL.md','utf8');for(const t of ['finish','fast-forward','git branch -d'])if(!a.includes(t))throw new Error('missing '+t);if(!b.includes('merge'+' that is not safe'))throw new Error('missing stop');console.log('finish modes ok')"
---

# Describe the two ways to finish

## Goal

The workflow skills say how a passing work item finishes in each mode.

## Acceptance

- [x] The hand over section covers both modes, the per-run override, the checks before merging, the safe delete and that nothing is pushed after a merge.
- [x] The lists of stops include a merge that is not safe.

## Notes

- Spec decisions D1 to D6, D9 and D10 hold the behaviour. The combined skill lists the stop as "a merge that is not safe".

## Evidence

```
$ node -e "const f=require('fs');const a=f.readFileSync('skills/loom-implement/SKILL.md','utf8'),b=f.readFileSync('skills/loom-spec-and-implement/SKILL.md','utf8');for(const t of ['finish','fast-forward','git branch -d'])if(!a.includes(t))throw new Error('missing '+t);if(!b.includes('merge'+' that is not safe'))throw new Error('missing stop');console.log('finish modes ok')"
finish modes ok
exit 0
```
