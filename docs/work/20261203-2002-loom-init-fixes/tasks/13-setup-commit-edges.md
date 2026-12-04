---
id: 13
status: done
blocked_by: [12]
owns: [skills/loom-init/scripts/init.mjs, tests/init.test.mjs]
verify: node --test tests/init.test.mjs
---

# Handle ignored paths and unfinished runs in the setup commit

## Goal

Setup finishes cleanly when Git ignores some of its paths, never commits the hook alone as the setup commit, and
reports personal Kiro skills.

## Acceptance

- [x] When Git ignores some of the paths setup wrote and the validator still passes (for example `GLOSSARY.md` or Kiro's
      folder), setup exits 0, commits the other paths, leaves nothing staged, and prints a note that names the ignored paths.
- [x] When the validator check fails, for example because a skill folder it requires is ignored, the note lists the paths
      to commit by hand and names the ignored ones.
- [x] The note that asks for a commit by hand does not list an ignored path.
- [x] When the hook is ignored, setup does not try to set its executable bit in the index.
- [x] After a run that committed nothing, a rerun does not commit the untracked hook on its own. The hook counts as a
      changed path only when setup wrote it in this run or the index already tracks it without the executable bit.
- [x] The report of personal copies that may shadow the repository's skills includes the personal Kiro skill folder.
- [x] Tests cover the ignored paths and the rerun, and the whole test file passes.

## Notes

The first version of this task named `.claude/` as an example of the first item. The validator requires that folder
for Claude Code and cannot see it when it is ignored, so the check fails before the commit step. The lead corrected the
example and added the second item.

Findings F3, F9 and the report part of F13 of the review. Decision P14 of the spec.

## Evidence

```
$ node --test tests/init.test.mjs
loom: documents ok
loom: documents ok
loom: documents ok
ℹ tests 51
ℹ pass 51
ℹ fail 0
ℹ duration_ms 105528.5037
exit 0
```
