---
id: 20261206-0926-prefixed-pack-skills-live-in-the-repository
status: in-force
superseded_by: none
created: 2026-12-06T09:26:00+07:00
work_item: none
---

# Prefixed pack skills live in the target repository

## Decision

Every skill of the pack carries the `loom-` prefix. Installing the pack lists only `loom-init`, which
installs the others into the repository, where they are committed. Setup is a short text interview.
The skill folders under `skills/` are the list of the pack. There is no router skill.

## Why

A contributor who clones needs no setup, and a prefix makes a personal skill unlikely to shadow a
repository one. A record that repeats the skill names goes stale when a skill is added.

## Consequences

A new pack skill carries the prefix, is hidden from listing and is installed by `loom-init`. The
combined skill points at its siblings and repeats none of their instructions.
