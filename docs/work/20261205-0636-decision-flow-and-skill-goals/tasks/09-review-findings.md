---
id: 09
status: claimed
blocked_by: [08]
owns: [skills/loom-init, skills/loom-autopilot, skills/loom-review-proposed, tests/init.test.mjs, AGENTS.md, README.md, .agents/skills, .claude/skills, skills-lock.json]
verify: node scripts/sync-skills.mjs && node scripts/check.mjs main && node -e "const r=p=>require('fs').readFileSync(p,'utf8');for(const p of ['AGENTS.md','skills/loom-init/templates/agents-block.md'])if(r(p).includes('deciding open questions as proposed'))process.exit(1);if(!r('tests/init.test.mjs').includes('docs is a file'))process.exit(1)"
---

# Fix what the first review found

## Goal

No shipped text contradicts the new decision flow, and setup survives a file where a folder belongs.

## Acceptance

- [ ] The managed block, in its template and in this repository, says autopilot marks only unsure
      choices proposed, and none in full mode.
- [ ] The README says setup creates the empty document folders.
- [ ] Autopilot does a task small enough to finish directly itself.
- [ ] The review skill writes no keep or change for an item marked for revert, and says that an earlier
      review commit can cause a revert conflict.
- [ ] Setup finishes with a note when a document folder path is a file, and a test covers it.

## Notes

Findings F1 to F6 of the review.

## Evidence
