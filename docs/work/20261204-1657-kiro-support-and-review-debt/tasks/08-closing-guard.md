---
id: 08
status: open
blocked_by: [07]
owns: [skills/loom-review, skills/loom-implement, .agents/skills, .claude/skills, skills-lock.json]
verify: node scripts/sync-skills.mjs && node .loom/validate.mjs check && node --test tests/skills.test.mjs && node -e "const f=require('fs');if(!f.readFileSync('skills/loom-implement/SKILL.md','utf8').includes('beyond the review record')||!f.readFileSync('skills/loom-review/SKILL.md','utf8').includes('commit them first'))process.exit(1)"
---

# Never close a work item over uncommitted work

## Goal

No finish mode that commits can merge or push a state that leaves out work a review read.

## Acceptance

- [ ] Before loom-implement commits the passing verdict, or closes an item that a direct review passed, it stops and
      asks when the worktree holds uncommitted changes beyond the review record: the review file, the spec and the
      roadmap. It names those paths. A `do-nothing` run is exempt.
- [ ] After a passing direct run that read uncommitted work, loom-review names the uncommitted paths and does not
      recommend closing until the owner has had them commit them first, unless the owner finishes with `do-nothing`.
- [ ] The installed copies match their sources, and the validator and the skill tests pass.

## Notes

Finding F2 of the review. Decision P9 of the spec.

## Evidence
