---
id: 01
status: open
blocked_by: []
owns: [skills/loom-init/assets/validate.mjs, .loom/validate.mjs, tests/validate.test.mjs]
verify: node --test tests/validate.test.mjs
---

# Judge only loom's own documents

## Goal

The validator follows spec decisions L1 to L4, L11, L12 and L15.

## Acceptance

- [ ] Files outside loom's folders and the roadmap are never refused for where they are.
- [ ] The content checks dropped by L2 and L11 are gone with their dead code, and the kept ones remain.
- [ ] The version is 0.3.0 and tests cover both the new acceptances and the kept refusals.

## Notes

`.loom/validate.mjs` is a byte copy of the source in `skills/loom-init/assets/`.

## Evidence

<Empty until the task closes.>
