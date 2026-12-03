---
id: 03
status: open
blocked_by: [02]
owns: [skills/loom-init/assets, tests/validate.test.mjs]
verify: node --test tests/validate.test.mjs
---

# Validator and tests

## Goal

One dependency-free Node file refuses stray and malformed documents.

## Acceptance

- [ ] Every validator item of the spec's acceptance list has a passing and a failing test on Windows.

## Evidence
