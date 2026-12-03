---
id: 20261203-0940-prefixed-skills-installed-into-the-repository
status: superseded
superseded_by: 20261203-0844-eight-prefixed-skills
created: 2026-12-03T09:40:00+07:00
work_item: 20261203-0801-build-loom
---

# Seven prefixed skills live in the target repository

## Decision

The pack is `loom-init`, `loom-shape`, `loom-spec`, `loom-do`, `loom-research`, `loom-handoff` and `loom-equip`. Installing it lists only `loom-init`, which installs the others into the repository, where they are committed. Setup is a short text interview.

## Why

A contributor who clones needs no setup, and a prefix makes a personal skill unlikely to shadow a repository one. Rejected: a router skill and a combined spec-and-do skill.

## Consequences

A new pack skill carries the prefix, is hidden from listing and is installed by `loom-init`.
