---
id: 04
status: done
blocked_by: []
owns: [skills/loom-equip/scripts, tests/equip.test.mjs]
verify: node --test tests/equip.test.mjs
---

# Equip helper: findings 9 and 10

## Goal

The helper reports truthfully from any folder and never hides requested permissions.

## Acceptance

- [x] `check` and `sync` act on the repository root when run from a subfolder.
- [x] `inspect` shows the frontmatter of a file starting with a byte order mark, and fails when it can
      read none.

## Notes

`inspect` keeps resolving a relative source against the folder it was called from. Tried while
working: version 1.10.0 of the `skills` CLI installs a file starting with a byte order mark and
refuses one with spaces after the opening marker, so that case ends in a failed download.

## Evidence

```
$ node --test tests/equip.test.mjs
ℹ tests 5
ℹ pass 5
ℹ fail 0
exit 0
```
