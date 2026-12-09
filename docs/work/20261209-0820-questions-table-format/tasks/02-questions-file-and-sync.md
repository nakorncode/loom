---
id: 02
status: open
blocked_by: [1]
owns: [docs/work/20261208-2028-owner-order-consent/questions.md, CHANGELOG.md, .agents/skills/loom-implement, .claude/skills/loom-implement, skills-lock.json]
---

# Convert the R40 questions file and sync the installed copies

## Goal

The questions file of 20261208-2028-owner-order-consent is the table that loom-review-proposed reads, the Unreleased section of the changelog says so, and the installed copies match the sources.

## Acceptance

- [ ] `docs/work/20261208-2028-owner-order-consent/questions.md` has the header line `| Decision | Work | Status |` and one row for D2, with its decision text kept, the work item id, and the status `open`; its `Commits:` line keeps its commits.
- [ ] `CHANGELOG.md` has one bullet under `### Changed` of `## [Unreleased]`, saying that a closed work item's questions file is one table, the form that the review of proposed decisions reads.
- [ ] `node scripts/sync-skills.mjs` has run after task 01, and only the loom-implement copies and `skills-lock.json` changed.
- [ ] `node --test tests/changelog.test.mjs` and `node --test tests/sync.test.mjs` pass.

## Notes

Run the sync once in the foreground, then read `git status`. If the sync changes the copy of another skill, stop and report it. Do not stage `docs/handoff/`, which is the owner's own untracked file.
