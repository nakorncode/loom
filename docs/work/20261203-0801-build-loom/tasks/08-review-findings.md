---
id: 08
status: done
blocked_by: [05]
owns: [skills/loom-init, skills/loom-do, docs/decisions, docs/research, tests]
verify: node --test tests/*.test.mjs
---

# Apply the spec review findings

## Goal

The pack meets the rows the spec review added or changed.

## Acceptance

- [x] CI refuses a stray file on a clone with no hook and flags changes to the loom controls.
- [x] A rerun of setup upgrades an older validator and keeps a newer one.
- [x] Setup lists what each harness received and gives its advice, branch protection and code owners.
- [x] The workflow skills state who reviews, what a claim shows and what happens without the GitHub CLI.
- [x] The design interview and the decisions that bind later work are recorded.

## Evidence

```
$ node --test tests/*.test.mjs
loom: documents ok
loom: documents ok
loom: documents ok
ℹ tests 59
ℹ pass 59
ℹ fail 0
exit 0
```
