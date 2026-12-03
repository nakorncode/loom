---
id: 20261203-0937-nine-prefixed-skills
status: in-force
superseded_by: none
created: 2026-12-03T09:37:00+07:00
work_item: 20261203-0916-rename-sync-roadmap
---

# Nine prefixed skills live in the target repository

## Decision

The pack is `loom-init`, `loom-roadmap`, `loom-interview`, `loom-spec`, `loom-implement`, `loom-spec-and-implement`, `loom-research`, `loom-handoff` and `loom-equip`. Installing it lists only `loom-init`, which installs the others into the repository, where they are committed. Setup is a short text interview. There is no router skill.

## Why

A contributor who clones needs no setup, and a prefix makes a personal skill unlikely to shadow a repository one. The interview and building skills were renamed so their names say what happens, and a roadmap skill was added to hold plans that are not yet work items.

## Consequences

A new pack skill carries the prefix, is hidden from listing and is installed by `loom-init`. The combined skill points at its siblings and repeats none of their instructions.
