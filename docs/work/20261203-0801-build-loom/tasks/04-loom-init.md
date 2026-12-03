---
id: 04
status: done
blocked_by: [03]
owns: [skills/loom-init/SKILL.md, skills/loom-init/scripts, tests/init.test.mjs]
verify: node --test tests/init.test.mjs
---

# loom-init

## Goal

loom-init sets up a repository and is safe to repeat.

## Acceptance

- [x] It initializes a scratch repository, and a second run changes nothing.

## Evidence

```
$ node --test tests/init.test.mjs
loom: documents ok
loom: documents ok
ℹ tests 4
ℹ pass 4
ℹ fail 0
exit 0
```
