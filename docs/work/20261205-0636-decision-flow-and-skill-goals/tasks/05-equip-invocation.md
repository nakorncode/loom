---
id: 05
status: done
blocked_by: []
owns: [skills/loom-equip, docs/research]
verify: node -e "const s=require('fs').readFileSync('skills/loom-equip/SKILL.md','utf8');for(const w of ['explicit','implicit','never globally'])if(!s.includes(w))process.exit(1)"
---

# Ask how a new skill is invoked and keep it in the repository

## Goal

A skill created through loom-equip is implicit or explicit as the owner chose, and stays local.

## Acceptance

- [x] A research record states how each of the four harnesses marks a skill explicit-only, each finding
      verified from official documentation or marked unverified.
- [x] create asks for the choice and applies it for the harnesses with a verified way, and says which
      configured harness has none.
- [x] The skill states that it installs in the repository and never globally.

## Notes

Decisions S9 and S14. One short research pass; stop at the official documentation.

## Evidence

```
$ node -e "const s=require('fs').readFileSync('skills/loom-equip/SKILL.md','utf8');for(const w of ['explicit','implicit','never globally'])if(!s.includes(w))process.exit(1)"
exit 0
```
