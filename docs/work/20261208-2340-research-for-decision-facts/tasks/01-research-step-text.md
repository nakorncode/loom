---
id: 01
status: open
blocked_by: []
owns: [skills/loom-spec/SKILL.md]
---

# Add the research step for facts to the spec step

## Goal

The gather section of the spec step runs loom-research for a choice that rests on a fact the writer does not reliably
know, and cites the record as the source.

## Acceptance

- [ ] One paragraph in section 1 of the spec step, placed after the paragraph that starts "Weigh each choice the user
  has not made" and before the paragraph that starts "With an `interview.md`". It says: when a choice rests on facts
  you do not reliably know, such as how an outside tool behaves today or how the options compare, run
  `../loom-research/SKILL.md` for it without being asked, and cite its record as the source of the choice, as
  `../loom-interview/SKILL.md` does. The phrase `rests on facts you do not reliably know` appears in it.
- [ ] Nothing else in the file changes.

## Notes

Text only. The lead writes this task. Keep the wording of the surrounding paragraphs, and wrap the new paragraph at
about 110 columns.
