---
id: 02
status: done
blocked_by: [01]
owns: [skills/loom-init/SKILL.md, skills/loom-init/scripts, skills/loom-init/templates, skills/loom-init/references, tests/init.test.mjs]
verify: node --test tests/init.test.mjs
---

# Make CI an opt-in choice of provider

## Goal

Setup follows spec decisions L5 to L9, L13 and L14.

## Acceptance

- [x] `--ci` takes `off`, `github` or `gitlab`, defaults to `off`, and reads an old `on` as `github`.
- [x] GitHub and GitLab files are written and removed as the spec says.
- [x] The skill, the managed block, the allowlist header and the protection reference match.
- [x] Tests cover each CI choice and an upgrade from a saved boolean.

## Notes

The managed block marker version rises to 3.

## Evidence

```
$ node --test tests/init.test.mjs
ℹ tests 23
ℹ pass 23
ℹ fail 0
exit 0
```
