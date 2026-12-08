---
id: 04
status: blocked
blocked_by: []
owns: [AGENTS.md, skills/loom-init/templates/agents-block.md]
---

# Name loom-retro in the managed block

## Goal

The managed loom block of the instruction file and its template name every skill of the pack, including
loom-retro, and both carry the new block number.

## Acceptance

- [ ] The template and the loom block of the instruction file name loom-retro in the routing table, with a
  row worded like the others, and both carry the same block number, one higher than the current one.
- [ ] `node --test tests/skills.test.mjs` passes, including the managed-block check and the check that the
  repository carries the block of the template.
- [ ] The full suite `node --test tests/*.test.mjs` passes.

## Notes

Blocked on the owner's decision. The autopilot rule forbids changing the loom block of the instruction
file, so this run stops here. The managed-block check of `tests/skills.test.mjs` requires every pack skill
to be named in the template, and the repository check requires the instruction file to carry the same
block. Until this task runs, the full suite has one failing test: the managed-block check.

Options for the owner: allow this task, which also raises the block number so that every repository gets
the new block through `loom-init`; or change the check so that a skill need not be named in the block.
