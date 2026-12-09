---
id: 05
status: done
blocked_by: [4]
owns: [tests/lean-skills.test.mjs]
---

# Stop pinning the block version in the lean-skills test

## Goal

The test that checks the managed block describes the leaner records no longer pins the block version `v:9`, so that the
block of task 04 at `v:10` passes, and so that the next block bump does not break the test again.

## Acceptance

- [x] In `tests/lean-skills.test.mjs`, the test `the managed block describes the leaner records` checks the block start
  marker with a version-free pattern, `loom:start v:\d+`, and keeps its check of the closing sentence.
- [x] `node --test tests/lean-skills.test.mjs` passes.
- [ ] The full suite `node --test tests/*.test.mjs` passes; the lead runs it after this task.

## Notes

The only line to change is the `assert.match` on `loom:start v:9`, at about line 33 of the test file. Change no other
test. Run `node --test tests/lean-skills.test.mjs` while working, and send its output to a file if it is long.
