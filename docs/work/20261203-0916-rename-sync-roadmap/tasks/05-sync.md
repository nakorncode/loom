---
id: 05
status: done
blocked_by: [01, 02, 03, 04]
owns: [scripts, tests/sync.test.mjs, .agents, .claude, skills-lock.json, .loom/validate.mjs]
verify: node --test tests/*.test.mjs
---

# One sync command, and refreshed installed copies

## Goal

One command brings the installed copies, the lock file and the installed validator up to date.

## Acceptance

- [x] `node scripts/sync-skills.mjs` refreshes both skill folders, the lock and the validator.
- [x] Copies of skills that left the pack are removed, and other repository skills are left alone.
- [x] The whole test suite passes, including the comparison of copies with sources.

## Notes

Only locked skills whose name starts with `loom-` and whose source is the local one count as the
pack's.

## Evidence

```
$ node --test tests/*.test.mjs
loom: documents ok
loom: documents ok
loom: documents ok
loom: documents ok
ℹ tests 96
ℹ pass 96
ℹ fail 0
exit 0
```
