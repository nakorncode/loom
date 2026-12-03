---
id: 02
status: open
blocked_by: [01]
owns: [.agents/skills/loom-roadmap, .claude/skills/loom-roadmap]
verify: node --test tests/skills.test.mjs
---

# Refresh the installed copies of the roadmap skill

## Goal

The copies of `loom-roadmap` under `.agents` and `.claude` match the source changed in task 01.

## Acceptance

- [ ] Both copies of `SKILL.md` equal `skills/loom-roadmap/SKILL.md`.
- [ ] No file outside the two `loom-roadmap` copy folders changes.

## Notes

Run `node scripts/sync-skills.mjs` from the repository root. If it changes any path outside `owns`, restore
that path with git and stop: the change is outside this task. If the command cannot reach `npx`, stop and
report it; the lead decides how to refresh the copies.

## Evidence

<Empty until the task closes. Then one fenced block: the line `$ <verify command>`, its real output,
and the line `exit 0`.>
