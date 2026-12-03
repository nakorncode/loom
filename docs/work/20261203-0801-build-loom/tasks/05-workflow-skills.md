---
id: 05
status: done
blocked_by: [04]
owns: [skills/loom-shape/SKILL.md, skills/loom-spec/SKILL.md, skills/loom-do/SKILL.md, skills/loom-research/SKILL.md, skills/loom-handoff/SKILL.md, skills/loom-equip]
verify: node --test tests/skills.test.mjs
---

# The other six skills

## Goal

The six repository skills exist and work after installation.

## Acceptance

- [x] One shape, spec and do cycle completes in a scratch project.

## Notes

The cycle was run on 2026-12-03 by a separate agent following the installed skills in a scratch
project: it closed a two-task work item with one commit per task and a passing review, and the
scratch tests reported 5 passes. The agent played the user too, so the interview round was not posted
in a chat.

## Evidence

```
$ node --test tests/skills.test.mjs
ℹ tests 19
ℹ pass 19
ℹ fail 0
exit 0
```
