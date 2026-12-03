---
id: 01
status: done
blocked_by: []
owns: [skills/loom-init/assets/validate.mjs, .loom/validate.mjs, tests/validate.test.mjs]
verify: node --test tests/validate.test.mjs
---

# Judge only loom's own documents

## Goal

The validator follows spec decisions L1 to L4, L11, L12 and L15.

## Acceptance

- [x] Files outside loom's folders and the roadmap are never refused for where they are.
- [x] The content checks dropped by L2 and L11 are gone with their dead code, and the kept ones remain.
- [x] The version is 0.3.0 and tests cover both the new acceptances and the kept refusals.

## Notes

`.loom/validate.mjs` is a byte copy of the source in `skills/loom-init/assets/`.

## Evidence

```
$ node --test tests/validate.test.mjs
ℹ tests 54
ℹ pass 54
ℹ fail 0
exit 0
```
