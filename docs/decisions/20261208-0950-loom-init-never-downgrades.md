---
id: 20261208-0950-loom-init-never-downgrades
status: in-force
superseded_by: none
created: 2026-12-08T09:50:00+07:00
work_item: 20261208-0950-init-version-guard
---

# The block number says how new a repository is, and loom-init never lowers it

## Decision

The number in the marker that opens the loom block is the version of a repository's set of skills.
`loom-init` changes nothing in a repository whose number is higher than the one in its own template.
Every change to the block template raises the number.

## Why

`loom-init` is installed per person and can be older than the repository it runs in. The number is
already there and needs no tool. Rejected: tags or releases before the beta; comparing the commit in the
lock file, which needs the history of the source.

## Consequences

A change to the block without a higher number escapes the guard, so review checks it. A change to a skill
that leaves the block alone is not detected.
