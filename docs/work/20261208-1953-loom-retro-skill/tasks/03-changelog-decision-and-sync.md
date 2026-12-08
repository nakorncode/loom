---
id: 03
status: open
blocked_by: [2]
owns: [CHANGELOG.md, GLOSSARY.md, docs/decisions/20261208-2010-retro-advises-through-research-records.md, skills-lock.json, .agents/skills/loom-retro/, .claude/skills/loom-retro/]
---

# Record the decision, the changelog and the synced copies

## Goal

The advice-only decision is recorded for later work, the changelog names the skill, the glossary has the
term, and the synced copies of the skill exist for both harnesses.

## Acceptance

- [ ] The decision record has the frontmatter of the decision template, with `work_item:
  20261208-1953-loom-retro-skill`, and states decision D2 of the spec with its consequences: later work
  must not give the skill a write other than its research records without a new decision.
- [ ] `CHANGELOG.md` has an `### Added` bullet under `## [Unreleased]` that names `loom-retro`, says what it
  does in one sentence, and says to run `loom-init` again to install it.
- [ ] `GLOSSARY.md` has the term **stack change** in alphabetical order, with one line of meaning: a change of
  the language, runtime or main framework an application is built on; a library or tooling change inside one
  framework is not one.
- [ ] `node scripts/sync-skills.mjs` has run. `git status` shows changes only under the owned paths, and the
  two copies of the skill's instruction file equal `skills/loom-retro/SKILL.md`.
- [ ] `node --test tests/changelog.test.mjs` passes.

## Notes

The lead writes this task. Run the sync script once, in the foreground. If it changes any path outside the
owned paths, stop and set the task aside as the autopilot rules say; do not revert other copies by hand.
If the sync needs the network and fails, record the failure in this task's notes and stop the task as
blocked.
