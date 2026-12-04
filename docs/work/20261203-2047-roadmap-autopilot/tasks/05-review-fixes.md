---
id: 05
status: done
blocked_by: []
owns: [skills/loom-autopilot, skills/loom-review-proposed, .claude/skills/loom-autopilot, .claude/skills/loom-review-proposed, .agents/skills/loom-autopilot, .agents/skills/loom-review-proposed]
verify: node -e "const s=require('fs').readFileSync('skills/loom-autopilot/SKILL.md','utf8');for(const w of ['| stop <reason or none>','the status line shows a stop','written for the harness in use'])if(!s.includes(w))process.exit(1)"
---

# Fix the review findings of the autopilot skills

## Goal

The status line of the autopilot can show a stop, so that the goal judge sees the run end. The two skill
sources have no contradiction and the Next step blocks follow the repository's wording.

## Acceptance

- [x] The status line in the autopilot skill has four fields in this order: `autopilot: done <ids> | blocked <ids or none> | next <id or none> | stop <reason or none>`.
- [x] Section 7 defines `stop`, and says that `next` is `none` when `stop` is not `none`.
- [x] Section 0 gives the goal text that names the stop field: every named row is done or blocked, or the status line shows a stop.
- [x] Section 7 no longer says that every status line restates the three rules.
- [x] The autopilot Next step says the commands are written for the harness in use.
- [x] The review skill's Next step recommends `/loom-implement <id>` only when a follow-up task file was written in the turn, and `/loom-roadmap` otherwise.
- [x] After the edits, `node scripts/sync-skills.mjs` is run, and the two skills' copies under the agent folders are identical to their sources.

## Notes

Edit the sources under `skills/` only. Then run the sync command, which rewrites the copies. Check with
`diff -r` that each copy equals its source. Do not change any other skill.

The task 02 acceptance wording about the finish value stays as it was recorded: the skill's stricter
behaviour (stop and ask when the config says otherwise) is kept, and the review file records the difference.

## Evidence

```
$ node -e "const s=require('fs').readFileSync('skills/loom-autopilot/SKILL.md','utf8');for(const w of ['| stop <reason or none>','the status line shows a stop','written for the harness in use'])if(!s.includes(w))process.exit(1)"
exit 0
```

The sync printed `synced 10 skills and the validator`, and the copies are identical to their sources.
