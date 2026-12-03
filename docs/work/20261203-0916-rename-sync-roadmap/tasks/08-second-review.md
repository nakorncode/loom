---
id: 08
status: done
blocked_by: [07]
owns: [skills/loom-init/assets, tests/validate.test.mjs, .loom/validate.mjs]
verify: node --test tests/*.test.mjs
---

# Apply the second review

## Goal

Wildcard ownership never accepts two tasks that can name the same file, and a stray backtick line
cannot switch off the roadmap check.

## Acceptance

- [x] A wildcard entry naming folders overlaps the files inside them.
- [x] A prose line starting with inline code opens no fence, and a fence left open is reported.
- [x] A test proves the validator runs no Git program planted in the repository.

## Notes

A second reviewer read the fixes of task 07 at the user's request.

## Evidence

```
$ node --test tests/*.test.mjs
loom: documents ok
loom: documents ok
loom: documents ok
loom: documents ok
ℹ tests 113
ℹ pass 113
ℹ fail 0
exit 0
```
