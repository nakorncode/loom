---
id: 20261208-0950-init-version-guard
status: active
created: 2026-12-08T09:50:00+07:00
kind: fix
---

# An old loom-init no longer takes a newer repository backwards

## Problem

`loom-init` carries the skill list and the loom block in itself, while the skills it installs come from the
default branch. An old copy run on a newer repository installs its shorter list and writes its older
block over the newer one, without saying so. This was found by reading, not by a run.

It is also not stated where the skills should live. A person who installs the whole pack globally keeps
using that old set after their repository has moved on.

## Decisions

| # | Decision | Why | Source |
|---|---|---|---|
| D1 | `loom-init` compares the block number of the repository with the one in its own template before it installs or writes anything. When the repository's is higher, it changes nothing, says why and says how to update `loom-init`. | A downgrade is silent and mixes two versions of the pack. | `20261208-0950-loom-init-never-downgrades` |
| D2 | The command to update an installed `loom-init` is the install command run again. A copy linked from a clone is updated with `git pull` there. | In a trial with the pinned CLI, running the install again replaced the copy, while its update command left a locally changed copy as it was. | assistant |
| D3 | The README says that the repository copies are the set that counts, that only `loom-init` is installed globally, that linking the whole pack is for working on loom, and that a repository is updated when work starts there. | The owner's choice. | user's words, 2026-12-08: no double install, no sync script |
| D4 | The read-only script that reports which repositories are behind becomes a roadmap row, to start when several repositories use loom. | Useful only then. | user's words, 2026-12-08: later, when there are several repositories |
| D5 | The version locking stays as it is, and nothing is tagged. | The block number is enough until the beta. | user's words, 2026-12-08, with `20261207-1540-local-alpha-without-releases` |

Withdrawn: a script that syncs many repositories; tags before the beta; comparing the lock commit, which
needs the source history.

## Acceptance

- [ ] `skills/loom-init/SKILL.md` states the comparison before the install step, and that a higher number in the repository ends the run with nothing changed.
- [ ] A model run of the new `loom-init` on a repository whose block number is higher leaves it untouched and says why.
- [ ] The README states the four points of D3.
- [ ] The roadmap has a row for the report script with its trigger.
- [ ] `CHANGELOG.md` has an entry under Unreleased, and `node --test tests/*.test.mjs` passes.

## Out of scope

- Building the report script.
- Updating any other repository, such as one still on an older block.
- Changing the block or its number.

## Technical shape

Instruction text only, pinned by a test that reads the skill, as the other skill tests do. `loom-init` is
not copied into this repository, so no copy changes.

Size: not small by path count; one task, written by the lead because it is text.

## Risks and unverified facts

- A copy of `loom-init` older than this guard still downgrades; current users update it once.
- The number rises only when the block changes, so a newer skill set with the same number is not caught.
- How other harnesses than Claude Code rank a personal skill against a repository one was not tested.

## Provenance

- `docs/handoff/20261208-0948-sync-and-version-guard.md`
- `20261208-0950-loom-init-never-downgrades`
