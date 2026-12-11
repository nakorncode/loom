---
id: 01
status: done
blocked_by: []
owns: [skills/loom-init/SKILL.md]
---

# Offer commit-branch-merge-push as option D in loom-init Q1

## Goal

loom-init Q1 lists four finish modes, A to D, with D `commit-branch-merge-push` described as in the spec's D2.
Option B stays the recommendation. Every mention of the three-value list in the file names four.

## Acceptance

- [ ] Q1 has option D `commit-branch-merge-push` with one line: fast-forward as C does, then asks before any push and pushes only on a yes.
- [ ] The line about the finish mode in the instruction file (around line 95) names `do-nothing`, `commit-branch`, `commit-branch-merge` or `commit-branch-merge-push`.
- [ ] `grep -n "commit-branch-merge-push" skills/loom-init/SKILL.md` shows both places.

## Notes

Text only. Keep the existing lettered style of options A to C. Check: `grep -n "commit-branch-merge-push" skills/loom-init/SKILL.md`.
