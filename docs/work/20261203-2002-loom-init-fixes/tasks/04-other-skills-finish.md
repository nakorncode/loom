---
id: 04
status: done
blocked_by: [03]
owns: [skills/loom-autopilot/SKILL.md, skills/loom-equip/SKILL.md, skills/loom-equip/scripts/equip.mjs]
verify: node -e "const f=require('fs');const a=f.readFileSync('skills/loom-autopilot/SKILL.md','utf8');const e=f.readFileSync('skills/loom-equip/SKILL.md','utf8');if(!a.includes('commit-branch-merge')||!e.includes('kiro-cli'))process.exit(1)" && node --test tests/equip.test.mjs
---

# Move loom-autopilot and loom-equip to the new finish value and the Kiro harness

## Goal

loom-autopilot runs only under the finish value commit-branch-merge, keeps its fast-forward-only merge, and
stops on any conflict or moved base. loom-equip names the Kiro agent flag when Kiro is configured.

## Acceptance

- [x] loom-autopilot's preflight requires the finish value commit-branch-merge. Any other value stops the run and
      asks the user, as it does now.
- [x] loom-autopilot's per-item rules name commit-branch-merge where they name the finish value, and its merge stays
      fast-forward only. A conflict or a moved base is a hard stop there, not a rebase.
- [x] loom-equip's agent flags are codex always, plus claude-code, opencode and kiro-cli as the repository configures them.
- [x] equip.mjs changes only if it maps harness names to agents or folders. If it does not, the file stays as it is.
- [x] tests/equip.test.mjs passes.
- [x] No other file changes.

## Notes

Decisions D2, P6 and P8 of the spec.

- loom-autopilot lines to change: the preflight step that checks the finish value; the per-item override that
  names the finish value; and the per-item merge step, which names the merge rules of loom-implement.
- Keep loom-autopilot's subagent section and its review by loom-reviewer as they are.
- loom-equip's SKILL names the agent flags in one line near its top. Keep its wording otherwise.

## Evidence

```
$ node -e "const f=require('fs');const a=f.readFileSync('skills/loom-autopilot/SKILL.md','utf8');const e=f.readFileSync('skills/loom-equip/SKILL.md','utf8');if(!a.includes('commit-branch-merge')||!e.includes('kiro-cli'))process.exit(1)" && node --test tests/equip.test.mjs
ℹ tests 6
ℹ pass 6
ℹ fail 0
exit 0
```

