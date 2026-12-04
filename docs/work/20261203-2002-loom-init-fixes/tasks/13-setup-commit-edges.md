---
id: 13
status: open
blocked_by: [12]
owns: [skills/loom-init/scripts/init.mjs, tests/init.test.mjs]
verify: node --test tests/init.test.mjs
---

# Handle ignored paths and unfinished runs in the setup commit

## Goal

Setup finishes cleanly when Git ignores some of its paths, never commits the hook alone as the setup commit, and
reports personal Kiro skills.

## Acceptance

- [ ] When Git ignores some of the paths setup wrote (for example `.claude/` in the ignore file), setup exits 0, commits
      the other paths, leaves nothing staged, and prints a note that names the ignored paths.
- [ ] The note that asks for a commit by hand does not list an ignored path.
- [ ] When the hook is ignored, setup does not try to set its executable bit in the index.
- [ ] After a run that committed nothing, a rerun does not commit the untracked hook on its own. The hook counts as a
      changed path only when setup wrote it in this run or the index already tracks it without the executable bit.
- [ ] The report of personal copies that may shadow the repository's skills includes the personal Kiro skill folder.
- [ ] Tests cover the ignored paths and the rerun, and the whole test file passes.

## Notes

Findings F3, F9 and the report part of F13 of the review. Decision P14 of the spec.

## Evidence
