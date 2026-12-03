---
id: 02
status: open
blocked_by: [01]
owns: [skills/loom-init/SKILL.md, skills/loom-init/scripts, skills/loom-init/templates, skills/loom-init/references, tests/init.test.mjs]
verify: node --test tests/init.test.mjs
---

# Make CI an opt-in choice of provider

## Goal

Setup follows spec decisions L5 to L9, L13 and L14.

## Acceptance

- [ ] `--ci` takes `off`, `github` or `gitlab`, defaults to `off`, and reads an old `on` as `github`.
- [ ] GitHub and GitLab files are written and removed as the spec says.
- [ ] The skill, the managed block, the allowlist header and the protection reference match.
- [ ] Tests cover each CI choice and an upgrade from a saved boolean.

## Notes

The managed block marker version rises to 3.

## Evidence

<Empty until the task closes.>
