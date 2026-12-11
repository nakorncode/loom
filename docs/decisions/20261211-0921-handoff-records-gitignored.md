---
id: 20261211-0921-handoff-records-gitignored
status: in-force
superseded_by: none
created: 2026-12-11T09:21+07:00
work_item: 20261211-0921-handoff-gitignore-and-prune-dropped
---

# Handoff records are gitignored, which is the one config line loom writes

## Decision

`docs/handoff/` is listed in the repository's `.gitignore`, and `loom-handoff` makes sure that line is there
before it writes a record. This is the one config line loom writes into a repository. It narrows decision
`20261208-0926-loom-installs-only-markdown`, which names no config file; the rest of that decision still holds.

## Why

A handoff record is a temporary working file for the next session, and a commit of it would only add noise
later. A line in `.gitignore` is read by git for every clone and every contributor, so it protects where a
local exclude does not.

Rejected: a `.git/info/exclude` entry, which is local to one clone and leaves other contributors unprotected;
and storing the records outside the repository, which the owner rejected because the work mostly stays inside
one repository.

## Consequences

A handoff record does not reach another machine unless someone copies it there. Later work must not add a
second config line to a repository without a new decision. The owner can reject this exception by recording a
new decision.
