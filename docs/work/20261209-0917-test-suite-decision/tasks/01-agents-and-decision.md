---
id: 01
status: done
blocked_by: []
owns: [AGENTS.md, docs/decisions/20261209-0951-test-command-and-ci.md]
---

# Keep the test command in AGENTS.md and point it to the decision

## Goal

Line 21 of `AGENTS.md` keeps the one-line test command and points to the decision record that says what the tests are for and what CI keeps. The decision record exists, is in force, and names this work item.

## Acceptance

- [x] `AGENTS.md` lines 21 and 22 keep `node --test tests/*.test.mjs` and point to `docs/decisions/20261209-0951-test-command-and-ci.md`; proof: read.
- [x] The decision record has `status: in-force`, `superseded_by: none` and `work_item: 20261209-0917-test-suite-decision` in its frontmatter; proof: read.

## Notes

Done by the lead, which is allowed for text in a loom run. The two lines sit above `<!-- loom:start v:10 -->` (line 24), so the managed block is not changed. CI runs on push to `main` and on pull request, as `.github/workflows/test.yml` lines 2 to 6 show.
