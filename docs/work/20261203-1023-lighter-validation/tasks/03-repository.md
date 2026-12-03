---
id: 03
status: open
blocked_by: [01, 02]
owns: [README.md, AGENTS.md, GLOSSARY.md, .github/workflows/loom.yml, .loom/config.json, .loom/allow, .agents, .claude, skills-lock.json, tests/skills.test.mjs, docs/work/20261203-0801-build-loom/spec.md]
verify: node --test tests/*.test.mjs
---

# Bring this repository up to the new rules

## Goal

This repository runs what it ships and its documents say what loom now does (spec L16).

## Acceptance

- [ ] Installed skill copies, the lock file, the managed block, the config and the workflow match the
      sources, and a test holds the block and workflow to that.
- [ ] The README describes what is checked and that CI is opt-in.
- [ ] The build work item notes what this work changed.

## Notes

Refresh copies with `node scripts/sync-skills.mjs`. This repository keeps its GitHub CI.

## Evidence

<Empty until the task closes.>
