---
id: 20261211-0921-handoff-gitignore-and-prune-dropped
status: active
created: 2026-12-11T09:21+07:00
kind: fix
---

# Keep dropped roadmap rows on prune, and keep handoff records out of commits

## Problem

`loom-prune-roadmap` removes every `done` and `dropped` row with its note, while `loom-roadmap` moves a
dropped row to `## Not doing` and keeps its reason. The two skills disagree, so the reason for a dropped
row can be lost.

`loom-handoff` writes its record to `docs/handoff/` and asks whether to commit it. That record is a
temporary working file, so it must not reach a commit by accident.

## Decisions

| # | Decision | Why | Source |
|---|---|---|---|
| D1 | `loom-prune-roadmap` removes only `done` rows. A `dropped` row moves to `## Not doing`, keeping its `Work` value and its note. | `loom-roadmap`'s Change section already does this, and the reason for a dropped row is the part worth keeping. | the user's words, 2026-12-11 |
| D2 | `loom-handoff` keeps writing its record to `docs/handoff/` in the repository it runs in. | The work sits in one repository at a time, and the record is a temporary hand-over file. | the user's words, 2026-12-11 |
| D3 | `loom-handoff` makes sure `.gitignore` lists `docs/handoff/` before it writes, and no longer asks whether to commit. | A temporary file must not reach a commit by accident. | the user's words, 2026-12-11 |
| D4 | The `.gitignore` line is the one config line loom writes. It narrows decision `20261208-0926-loom-installs-only-markdown`, which names no config file, and decision `20261211-0921-handoff-records-gitignored` records the exception. | The owner asked for the ignore, and the earlier decision would otherwise forbid it. | the user's words, 2026-12-11; decision `20261208-0926-loom-installs-only-markdown` |
| D5 | `loom-handoff` deletes its record once the next session has picked it up and its Recheck holds, or the owner agrees to the state as it is. A record that differs stays. | The record is temporary, and git history does not need it. | assistant |
| D6 | The loom block moves to version `v:14` in both `AGENTS.md` and `skills/loom-init/templates/agents-block.md`. The handoff line in both says the folder is temporary and gitignored. | `loom-init` and `loom-update` compare the block version, so installed repositories refresh. | assistant |
| D7 | `loom-init` no longer keeps `docs/handoff/` with a `.gitkeep`. `loom-handoff` creates the folder when it writes a record. | A tracked `.gitkeep` inside a gitignored folder would be ignored or would hold the folder open in git. | assistant |

Withdrawn: storing handoff records outside the repository, which the user rejected on 2026-12-11; a
`.git/info/exclude` entry, because it is local to one clone, so other clones would still see the file.

## Acceptance

- [ ] Walking the Prune steps of `skills/loom-prune-roadmap/SKILL.md` by hand on a scratch copy of a roadmap with one `done` row and one `dropped` row keeps the dropped row, its `Work` value and its note under `## Not doing`, and removes only the done row. The scratch copy stays outside the repository. (task 01)
- [ ] `skills/loom-handoff/SKILL.md` writes to `docs/handoff/`, ensures `.gitignore` lists it, asks nothing about committing, and deletes the record after pickup when the Recheck holds. (task 02)
- [ ] `git check-ignore -v docs/handoff/example.md` in the loom repository prints `.gitignore` as the matching source. (task 04)
- [ ] The loom block in `AGENTS.md` and in `skills/loom-init/templates/agents-block.md` carries `v:14` in both, and the two blocks differ only on the `Finish mode:` line. (task 03)
- [ ] `skills/loom-init/SKILL.md` no longer lists `docs/handoff/` among the folders kept by an empty `.gitkeep`. (task 03)
- [ ] `docs/decisions/20261211-0921-handoff-records-gitignored.md` exists with `status: in-force` and names the decision it narrows. (task 04)
- [ ] `node scripts/sync-skills.mjs` exits 0 and the copies in `.agents/skills` and `.claude/skills` match their sources. (task 05)
- [ ] `node --test tests/*.test.mjs` passes, read from its output file. (task 05)

## Out of scope

- Refreshing the installed copies in other repositories, such as `fivehearts`. That runs `loom-update` in each repository later.
- Deleting or moving the three files already in this clone's `docs/handoff/`.
- Changing `loom-roadmap`, or the Recheck rules of `loom-handoff`.

## Technical shape

Text changes to four skill sources (`loom-prune-roadmap`, `loom-handoff`, `loom-init` and its block
template), the loom block in `AGENTS.md`, one new `.gitignore` file, one decision record, and the sync
of the copies. No code changes. The existing test suite is the check; no test is added or changed.

## Registration points

- The managed block of the instruction file and its template: `AGENTS.md` and `skills/loom-init/templates/agents-block.md`, task 03.
- The setup step that creates the handoff folder: `skills/loom-init/SKILL.md`, task 03.
- The `.gitignore` file of this repository, which does not yet exist: task 04.
- The decision records folder: `docs/decisions/20261211-0921-handoff-records-gitignored.md`, task 04.
- The copies and lock file written by the sync: `.agents/skills`, `.claude/skills` and `skills-lock.json`, task 05.
- The README skill table, the install lines of `loom-init`, and `GLOSSARY.md`: not touched. No skill is added or renamed, and no README line names `docs/handoff/`.
- Tests that name skills: not touched. The suite run confirms them.

## Risks and unverified facts

- `npx skills@1.10.0` needs network access. The sync and the test that lists the pack use it. If the run is offline, the task reports it and reruns when the network is back.
- The existing tests may pin the folder list of `loom-init`. The suite run shows it; a failure there is fixed in task 03, not by changing the test.
- The `.gitignore` edit adds a config line that decision `20261208-0926-loom-installs-only-markdown` does not list. Decision `20261211-0921-handoff-records-gitignored` records the exception; the owner can reject it.

## Provenance

- Decision `20261208-0926-loom-installs-only-markdown`, which task 04 narrows for one line.
- The handoff record `20261211-0916-prune-and-handoff-storage`, kept outside the repository. It is the order behind this work item.
- The user's words, 2026-12-11: prune keeps dropped rows; handoff stays in the repository and is gitignored.
