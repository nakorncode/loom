---
id: 01
status: done
blocked_by: []
owns: [skills, tests, .agents, .claude, .loom, skills-lock.json, AGENTS.md, README.md, docs/decisions, docs/work/20261203-0801-build-loom/spec.md]
verify: node --test tests/*.test.mjs
---

# Add loom-spec-and-do and remove the approval waits

## Goal

The skills, setup, documents and installed copies describe the shorter flow.

## Acceptance

- [x] The skill set, installed list, instruction block, README and tests include `loom-spec-and-do`.
- [x] The old decision record is superseded by a new one and the build spec cites this change.

## Evidence

```
$ node --test tests/*.test.mjs
loom: documents ok
loom: documents ok
loom: documents ok
ℹ tests 64
ℹ pass 64
ℹ fail 0
exit 0
```
