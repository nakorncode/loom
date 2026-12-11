---
id: 03
status: done
blocked_by: [02]
owns: [skills/loom-init/SKILL.md, skills/loom-init/templates/agents-block.md, AGENTS.md]
---

# Mark the handoff folder temporary in the loom block and in setup

## Goal

The loom block carries version `v:14` in its template and in `AGENTS.md`. Its Documents line says
`docs/handoff/` is temporary and gitignored. `loom-init` no longer keeps `docs/handoff/` with a
`.gitkeep`, because `loom-handoff` creates the folder when it writes a record.

## Acceptance

- [x] `skills/loom-init/templates/agents-block.md` and `AGENTS.md` both change the marker to `<!-- loom:start v:14 -->`.
- [x] In both files the Documents line names `docs/handoff/` as temporary handoff records, gitignored.
- [x] The two blocks, from the start marker to the end marker, differ only on the `Finish mode:` line, which stays `commit-branch` in the template and `commit-branch-merge` in `AGENTS.md`.
- [x] `skills/loom-init/SKILL.md` step 3 keeps `docs/work/`, `docs/decisions/` and `docs/research/` with an empty `.gitkeep`, drops `docs/handoff/` from that list, and says `loom-handoff` creates the folder.
- [x] The line `Finish mode:` in `AGENTS.md` still reads `commit-branch-merge`.

## Notes

Text task: the lead writes it, per AGENTS.md. Existing repositories refresh the block through
`loom-update`, because the version changes. The check is the suite run in task 05; a failure in
`loom-init` folder tests is fixed here, not by changing the test.
Run: `diff` of the two blocks between the markers shows only the `Finish mode:` line (commit-branch in the
template, commit-branch-merge in AGENTS.md), and both markers read v:14.
