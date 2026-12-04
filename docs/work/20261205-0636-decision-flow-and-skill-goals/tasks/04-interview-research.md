---
id: 04
status: done
blocked_by: []
owns: [skills/loom-interview, skills/loom-research]
verify: node -e "const r=n=>require('fs').readFileSync('skills/'+n+'/SKILL.md','utf8');if(!r('loom-interview').includes('loom-research')||!r('loom-interview').includes('configured profile')||!r('loom-research').includes('configured profile'))process.exit(1)"
---

# Let an interview research, with the owner's profiles first

## Goal

An interview fills its knowledge gaps through research, delegated in the owner's order.

## Acceptance

- [x] loom-interview runs loom-research when a question rests on facts it does not reliably know, links
      the record in the facts table, and keeps asking what does not depend on it.
- [x] Both skills pick sub-agents by the recorded order.

## Notes

Decisions S12 and S13. Text only.

## Evidence

```
$ node -e "const r=n=>require('fs').readFileSync('skills/'+n+'/SKILL.md','utf8');if(!r('loom-interview').includes('loom-research')||!r('loom-interview').includes('configured profile')||!r('loom-research').includes('configured profile'))process.exit(1)"
exit 0
```
