---
id: 01
status: done
blocked_by: []
owns: [skills/loom-prune-roadmap/SKILL.md]
---

# Keep dropped rows when pruning the roadmap

## Goal

`loom-prune-roadmap` removes only `done` rows. A `dropped` row moves to `## Not doing`, keeping its
`Work` value and its note, and the phase heading is added when it is missing, as `loom-roadmap`'s
Change section says. The Prune steps agree with that section.

## Acceptance

- [x] Step 1 lists only `done` rows for removal and sends `dropped` rows to `## Not doing`.
- [x] The move keeps the `Work` value `dropped` and the note with the reason, and adds `## Not doing` before Notes when missing.
- [x] Steps 2 to 5 refer only to removed (`done`) rows, and the sentence about a note with no `### R<n>` heading still holds.
- [x] Step 6 (`Highest id used` is kept) is unchanged.
- [ ] Walking the steps by hand on a scratch copy of a roadmap with one `done` row and one `dropped` row keeps the dropped row and its note under `## Not doing` and removes only the done row. The scratch copy stays outside the repository.

## Notes

Text task: the lead writes it, per AGENTS.md. The check is the suite run in task 05, after the sync.
Run: read the edited Prune steps against the Change section of `loom-roadmap`; they agree. The last
acceptance item is open: no scratch copy of a roadmap was walked, so the review must confirm it.
