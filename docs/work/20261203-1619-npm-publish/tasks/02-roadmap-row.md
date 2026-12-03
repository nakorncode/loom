---
id: 02
status: open
blocked_by: []
owns: [docs/ROADMAP.md]
verify: grep -q "^| R9 |" docs/ROADMAP.md
---

# Record R9 in the roadmap

## Goal

`docs/ROADMAP.md` holds an R9 row for the npm publish, the `Highest id used` line reads R9, and the R2 note
no longer says that no npm package is planned.

## Acceptance

- [ ] The table under `## First release` has the row `| R9 | Publish loom to npm as @nakorncode/loom 1.0.0 | 20261203-1619-npm-publish | not started |`, placed after R5.
- [ ] The `Highest id used` line reads `Highest id used: R9`.
- [ ] The `### R2` note keeps its install text and drops the sentence "so no npm package is planned"; the new `### R9` note says the publish supersedes that R2 statement.
- [ ] `node .loom/validate.mjs roadmap` and `node .loom/validate.mjs check` both pass.

## Notes

Write the row with `not started`, then run `node .loom/validate.mjs roadmap`. The command sets the Status
cell from the work item's spec status, so keep what it writes and do not edit that cell by hand. Keep the
other rows unchanged.

## Evidence

<Empty until the task closes. Then one fenced block: the line `$ <verify command>`, its real output,
and the line `exit 0`.>
