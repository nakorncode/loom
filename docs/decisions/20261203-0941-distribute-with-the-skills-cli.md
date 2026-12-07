---
id: 20261203-0941-distribute-with-the-skills-cli
status: in-force
superseded_by: none
created: 2026-12-03T09:41:00+07:00
work_item: none
---

# Distribute with the skills CLI in copy mode

## Decision

Skills are installed with the `skills` CLI with copies and a committed lock file. loom ships no installer program: `loom-init` is instructions that run the CLI.

## Why

It worked at once. Rejected: trying or adopting microsoft/apm, known from documentation only and with a smaller community.

## Consequences

The CLI version is pinned in the setup instructions, and a change in its behaviour has to be followed there.
