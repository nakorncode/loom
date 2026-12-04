---
id: 06
status: done
blocked_by: [03]
owns: [skills/loom-init/scripts/init.mjs, tests/init.test.mjs]
verify: node --test tests/init.test.mjs && node -e "if(!require('fs').readFileSync('tests/init.test.mjs','utf8').includes('git calls'))process.exit(1)"
---

# Keep the setup commit from calling Git once per path

## Goal

The setup commit asks Git about its paths in batches, so setup is about as fast as before task 03.

## Acceptance

- [x] The ignore check, the staging of tracked changes and the staging of new files each run at most once for all
      paths, with the behaviour task 03 added unchanged.
- [x] A test counts the git calls of a first setup run with three harnesses and fails above 130.
- [x] The whole test file passes.

## Notes

Decision P8 of the spec. Task 03 raised a first setup run from 103 git calls and 8.9 seconds to 230 calls and
16 seconds on the machine that ran this work item.

## Evidence

```
$ node --test tests/init.test.mjs && node -e "if(!require('fs').readFileSync('tests/init.test.mjs','utf8').includes('git calls'))process.exit(1)"
loom: documents ok
loom: documents ok
loom: documents ok
loom: documents ok
ℹ tests 56
ℹ pass 56
ℹ fail 0
ℹ duration_ms 57172.045
exit 0
```

A first setup run with three harnesses was measured again after the change; the numbers are in the commit message.
