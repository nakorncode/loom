---
id: 02
status: done
blocked_by: [01]
owns: [.agents/skills/loom-roadmap, .claude/skills/loom-roadmap, skills-lock.json]
verify: node --test tests/skills.test.mjs
---

# Refresh the installed copies of the roadmap skill

## Goal

The copies of `loom-roadmap` under `.agents` and `.claude` match the source changed in task 01.

## Acceptance

- [x] Both copies of `SKILL.md` equal `skills/loom-roadmap/SKILL.md`.
- [x] No file outside the owned paths changes: the two `loom-roadmap` copies and `skills-lock.json`.

## Notes

Run `node scripts/sync-skills.mjs` from the repository root. If it changes any path outside `owns`, restore
that path with git and stop: the change is outside this task. If the command cannot reach `npx`, stop and
report it; the lead decides how to refresh the copies.

## Evidence

```
$ node --test tests/skills.test.mjs
ℹ tests 29
ℹ pass 29
ℹ fail 0
exit 0
```
