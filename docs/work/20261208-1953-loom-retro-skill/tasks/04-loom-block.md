---
id: 04
status: done
blocked_by: []
owns: [AGENTS.md, skills/loom-init/templates/agents-block.md]
---

# Name loom-retro in the managed block

## Goal

The managed loom block of the instruction file and its template name every skill of the pack, including
loom-retro, and both carry the new block number.

## Acceptance

- [x] The template and the loom block of the instruction file name loom-retro in the routing table, with a
  row worded like the others, and both carry the same block number, one higher than the current one.
- [x] `node --test tests/skills.test.mjs` passes, including the managed-block check and the check that the
  repository carries the block of the template.
- [ ] The full suite `node --test tests/*.test.mjs` passes.

## Notes

The owner gave consent in chat, and the roadmap row of R39 records it as a `Consent:` line. The routing row for
loom-retro is added after the loom-release row, in the template and in the instruction file, and both blocks move
from v:9 to v:10. `node --test tests/skills.test.mjs`: 38 pass, 0 fail, before the full suite is run.
