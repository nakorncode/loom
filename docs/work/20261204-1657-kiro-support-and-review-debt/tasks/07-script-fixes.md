---
id: 07
status: done
blocked_by: [06]
owns: [skills/loom-init/scripts/init.mjs, tests/init.test.mjs, skills/loom-equip/scripts, tests/equip.test.mjs]
verify: node --test tests/init.test.mjs tests/equip.test.mjs && node -e "if(!require('fs').readFileSync('tests/init.test.mjs','utf8').includes('hook that edits a file'))process.exit(1)"
---

# Make setup's unstaging reliable and its Git answers checked

## Goal

Setup never claims to have unstaged paths that are still staged, a failing Git query stops it, and the skill helper
compares copies byte for byte apart from line endings.

## Acceptance

- [x] In a repository without a commit, after a pre-commit hook that appends to `AGENTS.md` and fails, nothing is staged.
- [x] When unstaging itself fails, setup's message says that its paths may still be staged and quotes Git, and does not
      claim that it unstaged them.
- [x] A failing list of files, or a failing ignore check (a status other than "some ignored" or "none ignored"), stops
      setup with Git's message instead of being read as an empty answer.
- [x] The helper's comparison of copies treats two files with different bytes as different, also for binary files, and
      still treats a difference in line endings alone as none.
- [x] A test whose name contains the words `hook that edits a file` covers the first item, a test covers the fourth, and
      both test files pass.

## Notes

Findings F1, F3 and F5 of the review. Do not change what setup commits.

## Evidence

```
$ node --test tests/init.test.mjs tests/equip.test.mjs && node -e "if(!require('fs').readFileSync('tests/init.test.mjs','utf8').includes('hook that edits a file'))process.exit(1)"
loom: documents ok
loom: documents ok
loom: documents ok
loom: documents ok
ℹ tests 73
ℹ pass 73
ℹ fail 0
ℹ duration_ms 69574.8757
exit 0
```
