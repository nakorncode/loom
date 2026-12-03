---
id: 20261203-0844-eight-prefixed-skills
status: superseded
superseded_by: 20261203-0937-nine-prefixed-skills
created: 2026-12-03T08:44:00+07:00
work_item: 20261203-0843-shorter-flow
---

# Eight prefixed skills live in the target repository

## Decision

The pack is `loom-init`, `loom-shape`, `loom-spec`, `loom-do`, `loom-spec-and-do`, `loom-research`, `loom-handoff` and `loom-equip`. Installing it lists only `loom-init`, which installs the others into the repository, where they are committed. Setup is a short text interview. There is no router skill.

## Why

A contributor who clones needs no setup, and a prefix makes a personal skill unlikely to shadow a repository one. The combined skill, rejected before, was asked for after the first real run.

## Consequences

A new pack skill carries the prefix, is hidden from listing and is installed by `loom-init`. The combined skill points at its siblings and repeats none of their instructions.
