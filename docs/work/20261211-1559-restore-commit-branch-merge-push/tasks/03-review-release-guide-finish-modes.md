---
id: 03
status: open
blocked_by: [01]
owns: [skills/loom-review/SKILL.md, skills/loom-release/SKILL.md, skills/loom-guide/SKILL.md]
---

# Name the fourth finish mode in loom-review, loom-release and loom-guide

## Goal

The three skills list the finish modes with the fourth value, `commit-branch-merge-push`, where they list
the others. In `loom-review` the rule for an unknown mode still applies to values outside the four.

## Acceptance

- [ ] `skills/loom-review/SKILL.md` line about the finish mode names the four values and says "the four known modes" where it said "three".
- [ ] `skills/loom-release/SKILL.md` line about the finish mode names the four values.
- [ ] `skills/loom-guide/SKILL.md` Ends line names `commit-branch-merge-push` with the push waiting for the owner's yes.
- [ ] `grep -c "commit-branch-merge-push"` is at least 1 in each of the three files.

## Notes

Text only, the lead edits it directly. Check: the grep lines above.
