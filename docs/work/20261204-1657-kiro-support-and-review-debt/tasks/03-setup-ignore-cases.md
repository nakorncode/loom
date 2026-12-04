---
id: 03
status: done
blocked_by: []
owns: [skills/loom-init/scripts/init.mjs, tests/init.test.mjs]
verify: node --test tests/init.test.mjs && node -e "if(!require('fs').readFileSync('tests/init.test.mjs','utf8').includes('tracked file inside an ignored folder'))process.exit(1)"
---

# Close the two ignore-rule cases of the setup commit

## Goal

Setup handles a tracked file inside an ignored folder, and its note after a failed check tells the whole truth.

## Acceptance

- [x] When setup changes a tracked file that an ignore rule matches (for example `.loom/` added to the ignore file after
      the setup files were committed, then a rerun with another finish value), setup exits 0, the change is in the setup
      commit, and nothing is left staged.
- [x] When a staging step or the commit fails, setup leaves nothing staged that it staged itself.
- [x] After a failed check, the note lists the ignored paths as ones to commit after the ignore rule is removed.
- [x] The note speaks of a skill folder the check cannot see only when an ignored path is inside a skill folder.
- [x] A test whose name contains the words `tracked file inside an ignored folder` covers the first item, further tests
      cover the note, and the whole test file passes.

## Notes

Decisions D1, P3 and P4 of the spec. The script is `skills/loom-init/scripts/init.mjs`. Setup still commits whole
files (D1): do not add any handling of an owner's uncommitted edits. Unstaging is safe because setup stages only when
nothing was staged before it began.

## Evidence

```
$ node --test tests/init.test.mjs && node -e "if(!require('fs').readFileSync('tests/init.test.mjs','utf8').includes('tracked file inside an ignored folder'))process.exit(1)"
loom: documents ok
loom: documents ok
loom: documents ok
loom: documents ok
ℹ tests 55
ℹ pass 55
ℹ fail 0
ℹ duration_ms 168267.2118
exit 0
```
