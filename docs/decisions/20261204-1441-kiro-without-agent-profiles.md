---
id: 20261204-1441-kiro-without-agent-profiles
status: in-force
superseded_by: none
created: 2026-12-04T14:41:00+07:00
work_item: 20261203-2002-loom-init-fixes
---

# Support Claude Code, Codex, OpenCode and Kiro, and write no agent profiles

## Decision

Setup supports four harnesses: Claude Code, Codex, OpenCode and Kiro. Kiro's skills go to its own
project folder through the skills CLI target for Kiro, and Kiro reads the repository's instructions
file as the other harnesses do. Setup writes no agent profiles, and its option for them is removed.
Profile files that a repository already holds stay where they are.

## Why

Kiro's project skills sit in a folder that none of the other supported harnesses reads, so it needs its
own target. The profiles were optional, and every skill works without them; the owner asked for their
removal. Rejected: every harness the skills CLI supports, since each one needs its own folder check;
keeping the profile option.

## Consequences

A harness outside these four is added only with a new decision and a verified folder. Later work must
not assume that a profile exists, though the optional mention of profiles in the merge procedure stays.
This record supersedes 20261203-0942-three-harnesses-and-optional-profiles.
