---
id: 03
status: done
blocked_by: [01, 02]
owns: [.agents/skills, .claude/skills, skills-lock.json, .loom/config.json, README.md]
verify: node -e "const f=require('fs');if(JSON.parse(f.readFileSync('.loom/config.json','utf8')).finish!=='merge')throw new Error('finish is not merge');if(!f.readFileSync('README.md','utf8').includes('finish'))throw new Error('README silent')" && node --test tests/skills.test.mjs
---

# Take the change into this repository

## Goal

This repository runs the new skills, finishes by merging and says so in the README.

## Acceptance

- [x] Installed copies match their sources.
- [x] `.loom/config.json` has `finish` set to `merge`.
- [x] The README states both modes and the added stop.

## Notes

- Run `node scripts/sync-skills.mjs`, then set the config key by hand.

## Evidence

```
$ node -e "const f=require('fs');if(JSON.parse(f.readFileSync('.loom/config.json','utf8')).finish!=='merge')throw new Error('finish is not merge');if(!f.readFileSync('README.md','utf8').includes('finish'))throw new Error('README silent')" && node --test tests/skills.test.mjs
ℹ tests 28
ℹ pass 28
ℹ fail 0
exit 0
```
