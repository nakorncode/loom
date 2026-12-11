---
id: 02
status: done
blocked_by: []
owns: [skills/loom-spec/templates/spec.md, skills/loom-spec/SKILL.md]
---

# Drop the CHANGELOG from the spec's registration points

## Goal

The spec skill and its template no longer list the CHANGELOG as a place a change must touch.

## Acceptance

- [x] In `skills/loom-spec/templates/spec.md`, the Registration points text no longer names "the CHANGELOG" in its list.
- [x] In `skills/loom-spec/SKILL.md`, the sentence that lists registration points no longer names "the CHANGELOG".
- [x] `grep -n CHANGELOG skills/loom-spec/templates/spec.md skills/loom-spec/SKILL.md` finds nothing.

## Notes

Change only the paths in `owns`. Keep the rest of each list as it is. Run the full suite once at the end; it runs the copies only after task 05's sync. Record the totals.

Run: the full suite `node --test tests/*.test.mjs` gave 86 tests, 86 pass, 0 fail (one test was removed in task 01).
