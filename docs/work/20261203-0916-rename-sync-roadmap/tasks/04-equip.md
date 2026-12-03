---
id: 04
status: open
blocked_by: []
owns: [skills/loom-equip/scripts, tests/equip.test.mjs]
verify: node --test tests/equip.test.mjs
---

# Equip helper: findings 9 and 10

## Goal

The helper reports truthfully from any folder and never hides requested permissions.

## Acceptance

- [ ] `check` and `sync` act on the repository root when run from a subfolder.
- [ ] `inspect` shows the frontmatter of a file starting with a byte order mark or with spaces after
      the opening marker, and fails when there is none.

## Notes

`inspect` keeps resolving a relative source against the folder it was called from.

## Evidence
