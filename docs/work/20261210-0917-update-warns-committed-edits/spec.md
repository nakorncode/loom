---
id: 20261210-0917-update-warns-committed-edits
status: active
created: 2026-12-10T09:17:00+07:00
kind: fix
---

# loom-update warns about committed edits to repository skills

## Problem

`loom-update` looks for edited skill copies with `git status`, which shows nothing once the edit is
committed, so the update overwrites it without a word. The roadmap note of R38 also still names `loom-init`
as the way to update a repository.

## Decisions

| # | Decision | Why | Source |
|---|---|---|---|
| D1 | A local edit of a skill folder is an uncommitted change, or a commit newer than the newest setup or update commit that touched the folder. | Git alone shows it, with no script or hash. | assistant |
| D2 | A kept edit is put back after the update commit and committed under its own subject. | It then stays newer than the update, so the next run still sees it. | assistant |
| D3 | The R38 note names `loom-update`. | `loom-init` is for first setup only. | `20261210-0844-two-global-skills-init-and-update` |

Withdrawn: comparing the hashes of the lock file, which line ending conversion can make wrong.

## Acceptance

- [ ] `loom-update` finds committed and uncommitted edits as D1 says, names them and asks before installing.
- [ ] It keeps an edit as D2 says.
- [ ] The R38 note names `loom-update`.
- [ ] `node --test tests/*.test.mjs` passes.

## Out of scope

- Edits to the loom block or other files that setup writes.

## Technical shape

Text in one skill and one note. Small: one task, sized for a lead that writes it.

## Registration points

- CHANGELOG: task 01.
- README: not touched, it already says that `loom-update` warns first.
- The other places: not touched, no skill is added or renamed.

## Risks and unverified facts

- An update committed by hand under another subject is reported as a local edit.

## Provenance

- `20261210-0844-two-global-skills-init-and-update`
