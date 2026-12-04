---
id: 11
status: done
blocked_by: [10]
owns: [skills/loom-init/scripts/init.mjs, tests/init.test.mjs]
verify: node --test tests/init.test.mjs
---

# Leave the index alone when other changes are staged

## Goal

With other changes already staged, setup adds nothing to the index, including the hook's executable bit.

## Acceptance

- [x] With other changes staged before setup, the index holds the same paths after setup as before it.
- [x] In that case, when the hook is on and the index does not record it as executable, the note that names the paths to
      commit by hand also gives the command `git add --chmod=+x -- .loom/hooks/pre-commit`.
- [x] The setup commit records the hook as executable (mode 100755), in a new repository and in a repository whose
      committed hook has mode 100644.
- [x] When the validator check fails and setup commits nothing, the note gives the same command under the same condition.
- [x] A second run after a setup commit still reports nothing to change and leaves a clean status.
- [x] Tests cover the first three items, and the whole test file passes.

## Notes

Decision P11 of the spec, which completes D9.

- The hook step must not stage anything. The setup commit step sets the executable bit when it stages its paths.
- A hook that is already on disk but recorded as 100644 counts as a path setup changed.

## Evidence

```
$ node --test tests/init.test.mjs
loom: documents ok
loom: documents ok
ℹ tests 44
ℹ pass 44
ℹ fail 0
ℹ duration_ms 73843.7709
exit 0
```
