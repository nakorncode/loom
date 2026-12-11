---
id: 02
status: open
blocked_by: [01]
owns: [skills/loom-implement/SKILL.md]
---

# Restore commit-branch-merge-push in loom-implement section 5

## Goal

`skills/loom-implement/SKILL.md` names four finish modes. The value is no longer retired. Its section 5
bullet follows the spec's D2: it merges as `commit-branch-merge` does, then asks the owner in chat before
any push, and pushes the default branch only on a yes given in that run.

## Acceptance

- [ ] Section 1 (`Read the finish mode now`) and section 5 name the four values.
- [ ] Section 5 has a bullet for `commit-branch-merge-push` that merges by the rules of `commit-branch-merge`, then asks, then pushes only on yes, and prints the push command if the owner says no.
- [ ] The sentence that calls `commit-branch-merge-push` retired is removed.
- [ ] `grep -n "retired" skills/loom-implement/SKILL.md` prints nothing.

## Notes

Text only, so the lead edits it directly. Do not change section 4 or any other rule. Check: the grep lines above.
