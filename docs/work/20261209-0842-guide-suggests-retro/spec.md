---
id: 20261209-0842-guide-suggests-retro
status: done
created: 2026-12-09T08:42:00+07:00
kind: feature
---

# Let loom-guide offer loom-retro as an alternative once the repository holds decisions

## Problem

`loom-retro` is installed but nothing points to it. `loom-guide` recommends the next command from the state of the
repository, and it does not know the retro skill exists, so a project that has decisions and specs has no way to find
the check the skill makes. The owner asked for the guide to suggest it, with conditions that keep the suggestion small.

## Decisions

| # | Decision | Why | Source |
|---|---|---|---|
| D1 | `loom-guide` names `loom-retro` as one of its alternatives only when `docs/decisions/` holds a record, and says that it is never the recommended command. | A project without a decision has nothing for the retro check to compare, and the first recommendation of the guide should stay the next step of the work. | changed by the user, 2026-12-09: decision D4 of 20261208-1953-loom-retro-skill, in its spec. |
| D2 | `loom-guide` reads `docs/decisions/` as a new step of its Read section, and still changes nothing. | The condition of D1 needs that read; the guide already reads the other records it chooses from. | assistant: the Read section of `loom-guide` lists the records it reads for its choice. |
| D3 | The table of states in `loom-guide` keeps its rows and their order. | The first-match rule and the tests that pin the table depend on it. | assistant: `tests/lean-skills.test.mjs` pins a row of that table. |

Withdrawn: a state row that recommends `loom-retro` first; a suggestion in the README or the managed block; a suggestion
for a repository without any decision.

## Acceptance

- [x] The Read section of `loom-guide` has a step for `docs/decisions/`; proof: `node --test tests/lean-skills.test.mjs` passes.
- [x] `loom-guide` names `loom-retro` as an alternative only when `docs/decisions/` holds a record, and says that it is never the recommended command; proof: the same test passes.
- [x] The table of states is unchanged; proof: `node --test tests/lean-skills.test.mjs` passes, including the existing row pin.
- [x] The Unreleased section of the changelog has an entry for the change; proof: `node --test tests/changelog.test.mjs` passes.
- [x] The installed copies and the lock file match the sources after the sync; proof: `node --test tests/sync.test.mjs` passes.
- [x] The full suite passes; proof: the tester runs `node --test tests/*.test.mjs` and reports no failure: 170 pass, 0 fail.

## Out of scope

- The retro skill itself and its instructions.
- The README, the managed block and the install lines of loom-init: a guide line is the only change.

## Technical shape

Wording in the guide's skill text, one new assertion group in the lean-skills test file, the changelog entry, and the
copies that the sync regenerates. No code changes.

## Registration points

- README skill table: not touched; no skill is added or renamed, and the README line for `loom-guide` stays true.
- Install lines of loom-init: not touched; no skill is added.
- Managed block of the instruction file and its template: not touched; the block names `loom-guide` and `loom-retro`
  already, and the change adds no routing row.
- Copies and lock file from the sync: task 02 owns `.agents/skills/loom-guide`, `.claude/skills/loom-guide` and
  `skills-lock.json`.
- CHANGELOG: task 02 owns it.
- GLOSSARY.md: not touched; no term is settled here.
- Tests that name skills: `tests/lean-skills.test.mjs` names `loom-guide`; task 01 owns it, and its existing pinned
  sentence keeps its words. `tests/link-skills.test.mjs`, `tests/order-flow.test.mjs` and `tests/skills.test.mjs` name the
  guide and are not touched.

## Risks and unverified facts

- A repository with decisions but no specs also gets the alternative. That is intended, since D1 names decisions only.

## Provenance

- Decision D4 of the work item 20261208-1953-loom-retro-skill, changed by the owner on 2026-12-09.
