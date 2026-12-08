---
id: 01
status: open
blocked_by: []
owns: [skills/loom-spec/SKILL.md, skills/loom-implement/SKILL.md, skills/loom-autopilot/SKILL.md]
---

# Write the unanswered-round rule into three skills

## Goal

loom-spec, loom-implement and loom-autopilot say that a choice taken from an unanswered interview round gets a
source starting with `proposed`.

## Acceptance

- [ ] loom-spec section 1 gets one paragraph after the one that ends "Send the user to `loom-interview` instead
  when the choices form a tree": a choice from a round the owner has not answered, decided by the writer, gets a
  source starting with `proposed`, such as `proposed by assistant`, never `assistant`, because the owner did not
  see it decided. The phrase `unanswered round` appears in it.
- [ ] loom-implement section 3, step 2 gets one sentence after "and wait.": a choice from an earlier round that
  the owner has not answered takes a source starting with `proposed`, not `assistant`. The phrase
  `unanswered round` appears in it.
- [ ] loom-autopilot section 3, step 3 gets one bullet under the default-mode bullet: in the default mode, a choice
  from an unanswered round gets a source starting with `proposed`, whatever the run's certainty. The phrase
  `unanswered round` appears in it. The full-mode bullet and the full-mode section stay unchanged.
- [ ] Nothing else in the three files changes.

## Notes

Text only. The lead writes this task. Keep the wording of the surrounding sections; add, do not rewrap.
