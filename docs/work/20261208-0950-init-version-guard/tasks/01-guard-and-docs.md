---
id: 01
status: open
blocked_by: []
owns: [skills/loom-init/SKILL.md, README.md, CHANGELOG.md, tests/init-guard.test.mjs, docs/decisions/20261208-0950-loom-init-never-downgrades.md]
---

# loom-init refuses a newer repository, and the README says where skills live

## Goal

The guard of D1 is in `loom-init`, the README states D3, and the changelog records both.

## Acceptance

- [ ] `tests/init-guard.test.mjs` was written first, failed, and now passes.
- [ ] A model run on a repository with a higher block number leaves it untouched and says why.
- [ ] `node --test tests/*.test.mjs` passes.

## Notes

Put the check at the end of section 1 of the skill. A marker without a number counts as older. The
message gives `npx skills@1.10.0 add nakorncode/loom -g`, or `git pull` in the clone for a linked copy.
The roadmap row (D4) is a work item document, written with the spec.
