---
id: 20261210-0944-open-stack-parts
status: done
created: 2026-12-10T09:44:00+07:00
kind: fix
---

# A stack record that lost parts gets them chosen again

## Problem

After a change of vision, only part of the stack record may still bind. The successor record counts as a
recorded stack, so `loom-setup-stack` stops and `loom-guide` treats the step as done, and nothing chooses
the dropped parts.

## Decisions

| # | Decision | Why | Source |
|---|---|---|---|
| D1 | A successor of the stack record holds one line starting with `open:` for each part it drops. | A plain marker can be found by reading, as `undecided:` is in a spec. | assistant |
| D2 | `loom-setup-stack` chooses only the open parts, offering options even when the repository has code, and replaces the record. | The code still shows the dropped parts, so recording what is in use would bring them back. | assistant |
| D3 | `loom-guide` recommends `loom-setup-stack` for a record with an open part. | The setup step is not done. | assistant |
| D4 | A dropped stack record always gets a successor, with every dropped part open. | Without one, `loom-setup-stack` records the code's old stack again. | assistant, from review finding F3 |

Withdrawn: reopening the whole stack, which would discard what still binds.

## Acceptance

- [x] `loom-setup-vision` describes D1.
- [x] `loom-setup-stack` describes D2.
- [x] `loom-guide` describes D3.
- [x] The repository's skill copies match their sources.
- [x] `node --test tests/*.test.mjs` passes.

## Out of scope

- A recorded stack with no open part, which `loom-retro` still judges.

## Technical shape

Text in three skill sources and the changelog. One task, sized for a lead that writes it.

## Registration points

- Copies and lock file from the sync: task 01.
- CHANGELOG: task 01.
- Managed block, README, install lines, GLOSSARY.md, tests: not touched, no skill, term or block line changes.

## Risks and unverified facts

- none

## Provenance

- `20261210-0938-stack-record-in-use`
