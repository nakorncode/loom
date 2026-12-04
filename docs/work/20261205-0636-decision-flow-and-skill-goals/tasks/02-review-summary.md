---
id: 02
status: done
blocked_by: []
owns: [skills/loom-review-proposed]
verify: node -e "const s=require('fs').readFileSync('skills/loom-review-proposed/SKILL.md','utf8');for(const w of ['S1','plain chat text','reviewed by the user'])if(!s.includes(w))process.exit(1);if(s.includes('one row at a time'))process.exit(1)"
---

# Review proposed decisions in one long summary

## Goal

The owner reads one message, answers in chat, and answered rows never come back.

## Acceptance

- [x] Every open row is shown at once, grouped by work item with a short account of what that item did,
      numbered S1 onward across the groups.
- [x] Each row says what was decided, why, its effect today, its commit and a recommendation, and marks
      one already overtaken by later work.
- [x] The reply is written as plain chat text and ends the turn; no interactive question tool is used.
- [x] Loose replies such as keep all, or S3 change with new text, are accepted.
- [x] Keep and change rewrite the Source in the spec row to `reviewed by the user` with the date, also
      update the question index when one exists, and are committed as one commit without pushing.
- [x] Revert still states that it reverts the whole work item and runs only after a yes in that turn.

## Notes

Decisions S5 and S10. Follow the round format of loom-interview. Text only.

## Evidence

```
$ node -e "const s=require('fs').readFileSync('skills/loom-review-proposed/SKILL.md','utf8');for(const w of ['S1','plain chat text','reviewed by the user'])if(!s.includes(w))process.exit(1);if(s.includes('one row at a time'))process.exit(1)"
exit 0
```
