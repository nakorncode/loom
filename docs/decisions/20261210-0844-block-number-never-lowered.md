---
id: 20261210-0844-block-number-never-lowered
status: in-force
superseded_by: none
created: 2026-12-10T08:44:00+07:00
work_item: 20261210-0844-loom-update-skill
---

# The block number says how new a repository is, and loom never lowers it

## Decision

The number in the marker that opens the loom block is the version of a repository's set of skills.
`loom-update` changes nothing in a repository whose number is higher than the one in the template it would
write, and `loom-init` writes nothing in a repository that already holds a block. Every change to the block
template raises the number.

## Why

The setup skills are installed per person and can be older than the repository they run in. The number is
already there and needs no tool. Rejected: tags or releases before the beta; comparing the commit in the
lock file, which needs the history of the source.

## Consequences

A change to the block without a higher number escapes the guard, so review checks it. A change to a skill
that leaves the block alone is not detected.
