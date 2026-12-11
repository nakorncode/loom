---
id: 06
status: done
blocked_by: [01, 02, 03, 04, 05]
owns: [.claude/skills/, .agents/skills/, skills-lock.json]
---

# Sync the skill copies and run the test suite

## Goal

After the source edits of tasks 01 to 04, the copies in `.claude/skills/` and `.agents/skills/` match the
sources, and the full test suite passes.

## Acceptance

- [ ] `node scripts/sync-skills.mjs` runs without error.
- [ ] `node --test tests/*.test.mjs` passes, with the totals shown.
- [ ] `git status` after the sync shows only the copies the sync wrote and nothing under `skills/`.

## Notes

Run the sync once and the full suite once in the foreground with a 600000 ms timeout, sending output to a
file under the scratchpad directory and reading the totals from it. Check: the two acceptance commands.
