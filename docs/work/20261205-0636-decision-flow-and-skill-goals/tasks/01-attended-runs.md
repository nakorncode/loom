---
id: 01
status: done
blocked_by: []
owns: [skills/loom-spec, skills/loom-spec-and-implement, skills/loom-implement]
verify: node -e "const r=n=>require('fs').readFileSync('skills/'+n+'/SKILL.md','utf8');for(const n of ['loom-spec','loom-spec-and-implement','loom-implement'])if(!r(n).includes('75 percent')||/source\s+\x60proposed\x60|marked\s+\x60proposed\x60/.test(r(n)))process.exit(1);if(!r('loom-implement').includes('configured profile'))process.exit(1)"
---

# Ask unsure choices during attended runs

## Goal

A run with the owner present asks what it is unsure of and leaves no proposed row.

## Acceptance

- [x] The three skills state the threshold of 75 percent, the S-numbered plain round with a
      recommendation, and the source `assistant` for sure choices.
- [x] Their reports list the assistant's choices without asking for a later review.
- [x] loom-implement picks sub-agents by the recorded order and does tiny tasks directly.

## Notes

Decisions S1, S2, S11, S12. Use the round format of loom-interview by reference, with S in place of Q.
A call from loom-autopilot overrides the asking; keep that override possible. Text only.

## Evidence

```
$ node -e "const r=n=>require('fs').readFileSync('skills/'+n+'/SKILL.md','utf8');for(const n of ['loom-spec','loom-spec-and-implement','loom-implement'])if(!r(n).includes('75 percent')||/source\s+\x60proposed\x60|marked\s+\x60proposed\x60/.test(r(n)))process.exit(1);if(!r('loom-implement').includes('configured profile'))process.exit(1)"
exit 0
```
