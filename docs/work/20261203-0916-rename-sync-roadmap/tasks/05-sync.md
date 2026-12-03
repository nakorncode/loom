---
id: 05
status: open
blocked_by: [01, 02, 03, 04]
owns: [scripts, tests/sync.test.mjs, .agents, .claude, skills-lock.json, .loom/validate.mjs]
verify: node --test tests/*.test.mjs
---

# One sync command, and refreshed installed copies

## Goal

One command brings the installed copies, the lock file and the installed validator up to date.

## Acceptance

- [ ] `node scripts/sync-skills.mjs` refreshes both skill folders, the lock and the validator.
- [ ] Copies of skills that left the pack are removed, and other repository skills are left alone.
- [ ] The whole test suite passes, including the comparison of copies with sources.

## Notes

Only locked skills whose name starts with `loom-` and whose source is the local one count as the
pack's.

## Evidence
