---
id: 20261214-2104-test-command-and-ci
status: in-force
superseded_by: none
created: 2026-12-14T21:04:00+07:00
work_item: 20261214-2104-general-user-loom
---

# The test command runs the structural tests, and CI runs the same command on every push

## Decision

The repository checks a change with `node --test tests/*.test.mjs`, and CI runs that command on every push to
`main` and on every pull request, on Ubuntu with Node 22. The suite keeps the tests that check what a user
notices: that the pack installs with every skill, that each skill is well formed and its references resolve,
that the LOOM.md template names every skill, that the link script is safe, and that the changelog and package
are sound. It keeps no test that only pins the wording of a skill.

## Why

Wording tests break on any edit of a sentence. Rejected: testing each sentence; no local command.

## Consequences

A change to a skill's sentence needs no test edit.
