---
id: 20261206-0925-delete-replaced-decisions
status: in-force
superseded_by: none
created: 2026-12-06T09:25:00+07:00
work_item: none
---

# Delete a decision record when another replaces it

## Decision

`docs/decisions/` holds only records that bind. The commit that writes a successor deletes the record
it replaces, and Git history keeps the old text. A successor states in full everything that still
binds, so no record has to be read together with a deleted one. A factual correction that changes no
choice is made in place.

## Why

An agent that searches the folder can read an old record and act on it without finding the newer one
that conflicts with it. Rejected: keeping every record with a superseded status and relying on the
index; moving replaced records to an archive folder that a search still reaches.

## Consequences

Closed work items may name records that no longer exist; they are history and bind nothing. Where a
skill of the pack still tells an agent to keep a replaced file, this record governs this repository
over that instruction.
