---
id: 20261211-0921-handoff-records-gitignored
status: in-force
superseded_by: none
created: 2026-12-11T09:21:00+07:00
work_item: 20261211-0921-handoff-gitignore-and-prune-dropped
---

# Handoff records are gitignored

## Decision

`docs/handoff/` is listed in the project's `.gitignore`, and `loom-handoff` makes sure that line is there
before it writes a record.

## Why

A handoff record is a temporary working file for the next session, and a commit of it would only add noise.
Rejected: a `.git/info/exclude` entry, which is local to one clone; storing the records outside the project.

## Consequences

A handoff record does not reach another machine unless someone copies it there.
