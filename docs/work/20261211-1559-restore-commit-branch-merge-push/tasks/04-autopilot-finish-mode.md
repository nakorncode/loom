---
id: 04
status: done
blocked_by: [02]
owns: [skills/loom-autopilot/SKILL.md]
---

# Make loom-autopilot treat commit-branch-merge-push as a merge that never pushes

## Goal

`skills/loom-autopilot/SKILL.md` handles the fourth value as the spec's D3 says: it merges as
`commit-branch-merge` does, then prints the push command and the commits it would publish, and never
pushes. The unattended rule stays: no question during the run.

## Acceptance

- [ ] The finish-mode list around line 139-140 names the fourth value with "merges, prints the push command, never pushes".
- [ ] The check that stops an unattended run on a mode it does not know names the four values.
- [ ] `grep -n "never push" skills/loom-autopilot/SKILL.md` finds the new line.
- [ ] No other rule of the autopilot changes.

## Notes

Text only, the lead edits it directly. Check: the grep lines above.
