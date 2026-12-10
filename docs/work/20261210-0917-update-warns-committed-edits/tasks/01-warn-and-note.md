---
id: 01
status: done
blocked_by: []
owns: [skills/loom-update/SKILL.md, docs/ROADMAP.md, CHANGELOG.md]
---

# Warn about committed edits, and fix the R38 note

## Goal

Spec D1 to D3 hold.

## Acceptance

- [x] The Install section of `loom-update` finds, names and keeps edits as D1 and D2 say.
- [x] The R38 note names `loom-update`, and CHANGELOG has an entry.

## Notes

`loom-update` is not copied into the repository, so no sync changes. Check: `node --test tests/*.test.mjs`.

Ran node --test tests/*.test.mjs: passed.
