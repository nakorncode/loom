---
id: 01
status: open
blocked_by: []
owns: [skills/loom-autopilot/SKILL.md]
---

# Write the consent rule into the autopilot instructions

## Goal

The autopilot changes the loom block only with consent, and sets a task aside when it has none.

## Acceptance

- [ ] Section 2, step 3 replaces the sentence "Never change the loom block of the instruction file." with the
  consent rule of decision D1: consent comes from the order's plain words naming the loom block, or from a
  line `Consent: the loom block of the instruction file may change.` in the row's notes.
- [ ] Section 8 gains one sentence: a task that needs the loom block without consent is set aside with its
  reason, and the run goes on, as decision D2 says.
- [ ] Nothing else in the file changes.

## Notes

The lead writes this text task. The autopilot test file pins the old sentence, so that test fails until
task 02 is done; this is expected. Run no other check here.
