---
id: 20261203-0941-distribute-with-the-skills-cli
status: in-force
superseded_by: none
created: 2026-12-03T09:41:00+07:00
work_item: 20261203-0801-build-loom
---

# Distribute with the skills CLI in copy mode

## Decision

Skills are installed with the `skills` CLI with copies and a committed lock file; the validator checks the copies for drift. loom ships no installer.

## Why

It worked at once. Rejected: trying or adopting microsoft/apm, known from documentation only and with a smaller community.

## Consequences

A change in the CLI's lock format has to be followed by the validator, and the CLI version is pinned.
