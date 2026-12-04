---
id: 20261203-0942-three-harnesses-and-optional-profiles
status: superseded
superseded_by: 20261204-1441-kiro-without-agent-profiles
created: 2026-12-03T09:42:00+07:00
work_item: 20261203-0801-build-loom
---

# Support Claude Code, Codex and OpenCode with optional agent profiles

## Decision

The first release supports these three. Agent profiles are off by default, prefixed `loom-`, and name no model unless the repository owner picks one.

## Why

These are best confirmed by documentation. Rejected: adding Mistral Vibe or every surveyed harness, and committing a default model.

## Consequences

Every skill works without a profile and without a particular vendor.
