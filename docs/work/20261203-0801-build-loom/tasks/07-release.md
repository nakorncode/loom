---
id: 07
status: done
blocked_by: [08, 09]
owns: [README.md]
verify: npx --yes skills add nakorncode/loom --list
---

# Publish and install from GitHub

## Goal

loom is public and installable.

## Acceptance

- [x] The user saw the personal-data scan and approved publishing, and installation from GitHub lists loom-init only.

## Notes

The publish task no longer waits for the fresh-clone task: on 2026-12-03 the user deferred the
second-harness run to their own trial and asked for the rest of the work.

Publishing also waits for the work item `20261203-0916-rename-sync-roadmap`. The lock file keeps its
local source afterwards, because loom develops itself from its own sources.

## Evidence

```
$ npx --yes skills add nakorncode/loom --list
◇  Source: https://github.com/nakorncode/loom.git
◇  Repository cloned
◇  Found 1 skill
◇  Available Skills
│    loom-init
exit 0
```

Personal-data scan of the tracked files and history, run before the repository was created:

```
$ git grep -n -I -i -E 'C:[\\/]Users|G:[\\/]NakornCode|gmail|password|BEGIN [A-Z ]*PRIVATE|gho_|ghp_|api[_-]?key' -- .
(no output)
$ git grep -n -I -o -E '[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}' | sort | uniq -c
   1 docs/work/20261203-0801-build-loom/tasks/01-repository-and-spec.md:25:5706431+nakorndev@users.noreply.github.com
   1 tests/init.test.mjs:33:test@example.invalid
   1 tests/init.test.mjs:127:t@example.invalid
   1 tests/init.test.mjs:128:t@example.invalid
   1 tests/validate.test.mjs:238:t@example.invalid
   1 tests/validate.test.mjs:254:t@example.invalid
$ git log --all --format='%an <%ae>' | sort | uniq -c
     56 nakorndev <5706431+nakorndev@users.noreply.github.com>
$ git log --all --format=%B | grep -i -E 'nakorn|C:|G:|gmail'
(no output)
```

Only noreply and example.invalid addresses appear. `docs/handoff/` is git-ignored and is not published.
