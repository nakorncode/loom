---
id: 07
status: done
blocked_by: [06]
owns: [skills, scripts, tests, .agents, .claude, skills-lock.json, .loom/validate.mjs, docs/decisions]
verify: node --test tests/*.test.mjs
---

# Apply the review findings

## Goal

The review of this work item leaves no known problem.

## Acceptance

- [x] The roadmap command changes nothing in a table with a wrong header or inside a code fence.
- [x] The sync command refuses a lock entry name that is not a plain skill name.
- [x] The equip helper runs no Git program planted in the repository.
- [x] Wildcard ownership that cannot overlap is accepted.
- [x] Only a pattern inside a skill folder exempts a skill from the drift check.
- [x] Setup keeps an existing pack skill that is not in the lock file, and says so.
- [x] The decision in force about sequential work uses the new name, and the chaining rule names the
      roadmap start.

## Evidence

```
$ node --test tests/*.test.mjs
loom: documents ok
loom: documents ok
loom: documents ok
loom: documents ok
ℹ tests 104
ℹ pass 104
ℹ fail 0
exit 0
```
