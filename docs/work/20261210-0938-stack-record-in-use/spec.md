---
id: 20261210-0938-stack-record-in-use
status: active
created: 2026-12-10T09:38:00+07:00
kind: feature
---

# Agents read the stack record, and the setup skills handle a change of direction

## Problem

The loom block tells agents to read the vision before planning, but nothing points them to the stack
record. In a repository with code, `loom-setup-stack` records the stack in use even when the owner states a
different target. After a change of vision, decisions made for the dropped product stay in force.

## Decisions

| # | Decision | Why | Source |
|---|---|---|---|
| D1 | The loom block says to read the stack record, when there is one, before planning or changing code. The block number goes to 13. | A record nobody reads binds nothing. | the order of 2026-12-10; `20261210-0844-block-number-never-lowered` |
| D2 | In a repository with code, a target stack that the owner states is the recorded choice. The record says how the code differs and names the migration as a work item to start. The skill creates no work item and does not judge the change. | The record then says what to build with, and the old code is not mistaken for it. | the order of 2026-12-10 |
| D3 | When a recorded vision changes, `loom-setup-vision` lists the decisions in force that conflict with it and offers to remove them. It changes none without the owner's yes, and keeps what still binds in a successor. | A decision for a dropped product would steer later work. | the order of 2026-12-10 |

Withdrawn: a separate stack document, which the order rules out.

## Acceptance

- [ ] The block template and the block in `AGENTS.md` carry D1 under number 13.
- [ ] `loom-setup-stack` describes D2.
- [ ] `loom-setup-vision` describes D3.
- [ ] The repository's skill copies match their sources.
- [ ] `node --test tests/*.test.mjs` passes.

## Out of scope

- Changing a stack that is already recorded, which `loom-retro` still judges.

## Technical shape

Text in three skill sources, the repository's instruction file, README and changelog. One task, sized for a
lead that writes it.

## Registration points

- Managed block and its template: task 01.
- Copies and lock file from the sync: task 01.
- README skill table: task 01.
- CHANGELOG: task 01.
- Install lines of loom-init, GLOSSARY.md, tests that name skills: not touched, no skill or term is added.

## Risks and unverified facts

- none

## Provenance

- `20261206-0925-delete-replaced-decisions`
- `20261210-0844-block-number-never-lowered`
