---
id: 07
status: open
blocked_by: [08, 09]
owns: [README.md]
verify: npx --yes skills add nakorncode/loom --list
---

# Publish and install from GitHub

## Goal

loom is public and installable.

## Acceptance

- [ ] The user saw the personal-data scan and approved publishing, and installation from GitHub lists loom-init only.

## Notes

The publish task no longer waits for the fresh-clone task: on 2026-12-03 the user deferred the
second-harness run to their own trial and asked for the rest of the work.

Publishing also waits for the work item `20261203-0916-rename-sync-roadmap`. The lock file keeps its
local source afterwards, because loom develops itself from its own sources.

## Evidence
