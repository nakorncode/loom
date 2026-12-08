---
id: 01
status: done
blocked_by: []
owns: [skills/loom-spec/SKILL.md, skills/loom-spec/templates/spec.md]
---

# Name the registration points in the spec, before the tasks

## Goal

loom-spec tells its writer to list the registration points of a change in the spec before the tasks are
written, and the spec template has the section for them.

## Acceptance

- [x] loom-spec section 2 says that, before the tasks are written, the spec names its registration points in
  a section called `Registration points`, and that the places are the ones of decision D2 in the spec of this
  work item.
- [x] loom-spec section 3 gets one bullet: every registration point is owned by a task, or marked not touched
  with its reason.
- [x] `skills/loom-spec/templates/spec.md` holds `## Registration points` between `## Technical shape` and
  `## Risks and unverified facts`, with an instruction in angle brackets that names the places and says
  `none` when the change touches none.
- [x] Nothing else in the two files changes.

## Notes

Text only. The lead writes this task. Keep the wording of the existing sections; add, do not rewrap.
