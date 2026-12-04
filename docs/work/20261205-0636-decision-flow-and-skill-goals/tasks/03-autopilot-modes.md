---
id: 03
status: done
blocked_by: [01]
owns: [skills/loom-autopilot]
verify: node -e "const s=require('fs').readFileSync('skills/loom-autopilot/SKILL.md','utf8');for(const w of ['75 percent','## Full mode','every remaining row','configured profile'])if(!s.includes(w))process.exit(1)"
---

# Give autopilot a threshold and a full mode

## Goal

Autopilot leaves a review list only for real toss-ups, or none at all in full mode.

## Acceptance

- [x] Default mode marks `proposed` only below 75 percent and records other choices as `assistant`.
- [x] The word `full` selects full mode, which marks nothing; a default start tells the owner it exists.
- [x] Both modes stop on the serious matters of S4, besides the stops they already have.
- [x] With no row named, every remaining row is listed with a recommendation before the owner chooses.
- [x] The question index is written only when a proposed row exists, and the next step recommends the
      review skill only then.
- [x] Sub-agents follow the recorded order.

## Notes

Decisions S1, S3, S4, S8, S11, S12. Text only.

## Evidence

```
$ node -e "const s=require('fs').readFileSync('skills/loom-autopilot/SKILL.md','utf8');for(const w of ['75 percent','## Full mode','every remaining row','configured profile'])if(!s.includes(w))process.exit(1)"
exit 0
```
