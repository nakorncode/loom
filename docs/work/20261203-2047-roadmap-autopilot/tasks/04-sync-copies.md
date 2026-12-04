---
id: 04
status: done
blocked_by: [01, 02, 03]
owns: [.agents/skills/loom-autopilot, .agents/skills/loom-review-proposed, .claude/skills/loom-autopilot, .claude/skills/loom-review-proposed, skills-lock.json, .loom/validate.mjs]
verify: node -e "for(const p of ['.claude/skills/loom-autopilot/SKILL.md','.claude/skills/loom-review-proposed/SKILL.md','.agents/skills/loom-autopilot/SKILL.md','.agents/skills/loom-review-proposed/SKILL.md'])require('fs').accessSync(p)"
---

# Refresh the installed copies with the sync command

## Goal

The installed copies of the two new skills exist and match their sources, and the lock file records them.

## Acceptance

- [x] `node scripts/sync-skills.mjs` runs to the end and prints the count of synced skills.
- [x] The four copies named in the verify command exist.
- [x] No other skill copy changed. Check with `git status` and `git diff --stat` before committing.
- [x] The verify command passes.

## Notes

The sync command calls the package runner over the network. If it fails, delete the two new copy folders
under the agent folders, restore the lock file and the validator with git, leave every other copy alone,
then stop and report the failure to the lead, which asks the user. Do not edit a copy by hand.

## Evidence

```
$ node -e "for(const p of ['.claude/skills/loom-autopilot/SKILL.md','.claude/skills/loom-review-proposed/SKILL.md','.agents/skills/loom-autopilot/SKILL.md','.agents/skills/loom-review-proposed/SKILL.md'])require('fs').accessSync(p)"
exit 0
```

The sync printed `synced 10 skills and the validator`. The four copies are identical to their sources. The lock file gained the two entries; no other copy changed.
