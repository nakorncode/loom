---
id: 04
status: open
blocked_by: [03]
owns: [skills/loom-init/SKILL.md, skills/loom-init/scripts, tests/init.test.mjs]
verify: node --test tests/init.test.mjs
---

# loom-init

## Goal

loom-init sets up a repository and is safe to repeat.

## Acceptance

- [ ] It initializes a scratch repository, and a second run changes nothing.

## Evidence
