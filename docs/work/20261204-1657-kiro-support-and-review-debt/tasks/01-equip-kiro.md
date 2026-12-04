---
id: 01
status: done
blocked_by: []
owns: [skills/loom-equip, tests/equip.test.mjs]
verify: node --test tests/equip.test.mjs && node -e "if(!require('fs').readFileSync('tests/equip.test.mjs','utf8').includes('Kiro'))process.exit(1)"
---

# Teach the skill helper and the equip skill about Kiro

## Goal

A repository skill reaches Kiro's project folder, and the helper reports when it does not.

## Acceptance

- [x] With `kiro` among the configured harnesses, `sync <name>` copies the skill from `.agents/skills` to
      `.kiro/skills`, and also to `.claude/skills` when `claude-code` is configured.
- [x] With neither configured, `sync` still says that there is nothing to copy.
- [x] With `kiro` configured, `check` reports a skill with no copy in `.kiro/skills`, and one whose copy differs from
      `.agents/skills` in its files or content. Line endings alone are not a difference.
- [x] The personal folders that `shadows` and `check` look at include `.kiro/skills`.
- [x] The equip skill names `.kiro/skills` wherever it speaks of the copies of a repository skill, including check and
      remove.
- [x] Tests named with the word Kiro cover the items above, and the whole test file passes.

## Notes

Decisions D2 and P1 of the spec. The helper is `skills/loom-equip/scripts/equip.mjs`. The validator is not changed.
`metadata.json` files are left out of a comparison, as the validator leaves them out. Tests set the home folder of a
spawned helper to a temporary folder when they check personal folders.

## Evidence

```
$ node --test tests/equip.test.mjs && node -e "if(!require('fs').readFileSync('tests/equip.test.mjs','utf8').includes('Kiro'))process.exit(1)"
ℹ tests 15
ℹ pass 15
ℹ fail 0
ℹ duration_ms 9349.779
exit 0
```
