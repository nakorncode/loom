---
id: 20261210-0844-loom-update-skill
status: done
created: 2026-12-10T08:44:00+07:00
kind: feature
---

# Updating loom has its own skill, and loom-init only sets a repository up

## Problem

`loom-init` both sets a repository up and updates it, so its name does not say what a second run does. A
person whose copy is old also has to update it by hand before they can update a repository.

## Decisions

| # | Decision | Why | Source |
|---|---|---|---|
| D1 | `loom-update` is a second skill a person installs. `loom-init` is for first setup only. | Each name says one behaviour. | `20261210-0844-two-global-skills-init-and-update` |
| D2 | `loom-init` in a repository that holds a loom block writes nothing, recommends `loom-update` and stops. | A wrong call must not change anything. | User, 2026-12-10: limit loom-init to first setup |
| D3 | `loom-update` in a repository with no block recommends `loom-init` and stops. | The same, the other way. | assistant |
| D4 | The setup steps and templates stay in `loom-init`; `loom-update` follows them. | One place to change. | `20261210-0844-two-global-skills-init-and-update` |
| D5 | `loom-update` first offers to update the person's own two skills, asks before doing it, then reads them again from disk. A request that already says so needs no second question. | It changes files outside the repository, and an old copy would write an old block. | User, 2026-12-10: all that was recommended |
| D6 | The version guard moves to `loom-update`. | Only an update can lower a number. | `20261210-0844-block-number-never-lowered` |
| D7 | The loom block gains a row for `loom-update`, as version 12. | A contributor who clones learns how to update. | assistant |
| D8 | The install command stays as it is: it lists both skills. | The CLI installs every listed skill. | research `20261210-0844-skills-cli-two-listed-skills` |
| D9 | The link script of a clone links only the two personal skills and removes links to the others. | A linked repository skill shadows every repository copy. | User, 2026-12-10: reply A |

Withdrawn: one skill with two modes; copying the setup steps into the updater.

## Acceptance

- [x] Listing the pack shows `loom-init` and `loom-update` and no other skill.
- [x] `loom-init` follows D2, and `loom-update` follows D3 to D6.
- [x] Neither command of `loom-init` nor the sync script installs `loom-update` into a repository.
- [x] The block template is version 12 with a row for `loom-update`, and this repository carries it.
- [x] The README, the guide and the equip skill name `loom-update` where they meant a second run of
  `loom-init`.
- [x] `node --test tests/*.test.mjs` passes.
- [ ] A person updates one real repository with `loom-update`.

## Out of scope

- Renaming `loom-init`.
- Updating several repositories at once.

## Technical shape

The new skill is Markdown that points at its sibling folder, which sits beside it in a personal skills
folder. The tests that treated `loom-init` as the only skill outside the repository treat the two alike, and
the version guard test reads the new skill. Sized for a lead that writes the text itself.

## Registration points

- README: task 01.
- Install lines of `loom-init`: not touched, the list of repository skills is the same.
- Managed block and its template: task 01.
- Copies and lock file from the sync: task 01.
- CHANGELOG: task 01.
- GLOSSARY.md: not touched, no new term.
- Tests that name skills: task 01.

## Risks and unverified facts

- Not verified that the install command from GitHub behaves as the local run did.
- A person who only has `loom-init` gets `loom-update` by running the install command again.

## Provenance

- `docs/research/20261210-0844-skills-cli-two-listed-skills.md`
- `20261210-0844-two-global-skills-init-and-update`, `20261210-0844-block-number-never-lowered`
