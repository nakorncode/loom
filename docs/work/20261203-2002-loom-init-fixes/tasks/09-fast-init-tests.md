---
id: 09
status: done
blocked_by: [07]
owns: [tests/init.test.mjs]
verify: node --test tests/init.test.mjs
---

# Make the setup tests fast with a stand-in package runner

## Goal

Most setup tests run without the real package runner, so the file finishes in a fraction of its earlier time. A few
tests still run the real skills CLI, so its behaviour stays checked.

## Acceptance

- [x] The test file writes a stand-in `npx` into a temporary folder at load time (a Node script plus a `npx.cmd` and a
      POSIX `npx` launcher) and removes that folder on exit. No other file is added.
- [x] The default run helper puts that folder first on the search path, so setup finds the stand-in.
- [x] The stand-in copies each requested skill from `<source>/skills/<name>` into the folder of each requested agent
      (codex and opencode: `.agents/skills`; claude-code: `.claude/skills`; kiro-cli: `.kiro/skills`), and merges an
      entry into `skills-lock.json` (version 2) whose `computedHash` follows `skillHash` of
      `skills/loom-init/assets/validate.mjs`. It exits non-zero for a missing skill or an unknown agent.
- [x] These tests still use the real package runner: the empty-repository initialization, the Kiro installation, the
      setup after loom-init was installed into the repository, and the planted-program test. The helper that adds a
      third-party skill stays real too.
- [x] The list of skills in the test file includes loom-review.
- [x] No test is removed or weakened, and the whole file passes.

## Notes

Decision P9 of the spec.

- On Windows the environment key may be spelled `Path`; prefix whichever key is present instead of adding a second one.
- On Windows the stand-in is reached through a shell, so `npx.cmd` must forward every argument to the Node script.
- Report the file's `duration_ms` before and after. Do not edit the setup script.

## Evidence

```
$ node --test tests/init.test.mjs
loom: documents ok
ℹ tests 38
ℹ pass 38
ℹ fail 0
ℹ duration_ms 61129.6987
exit 0
```

The same file took 183923 ms before this task and 136203 ms with the stand-in alone. The lead then made the cases run side by side (8 at a time), which gave the duration above.
