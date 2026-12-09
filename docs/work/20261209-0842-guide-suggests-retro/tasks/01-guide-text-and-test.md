---
id: 01
status: done
blocked_by: []
owns: [skills/loom-guide/SKILL.md, tests/lean-skills.test.mjs]
---

# Name loom-retro as an alternative of the guide, once decisions exist

## Goal

`loom-guide` reads `docs/decisions/` and may name `loom-retro` as one of its alternatives only when that folder holds a record, never as the recommended command. The table of states keeps its rows and order.

## Acceptance

- [x] The Read section of `skills/loom-guide/SKILL.md` has a step, after the step for `docs/work/*/questions.md`, that reads whether `docs/decisions/` holds a record.
- [x] The Next step paragraph of `skills/loom-guide/SKILL.md` says that when `docs/decisions/` holds a record, `loom-retro` may be one of the alternatives, and that it is never the recommended command.
- [x] `tests/lean-skills.test.mjs` has one new test that pins both sentences, and its existing test that pins the row `a roadmap row whose Status is done` still passes.
- [x] `node --test tests/lean-skills.test.mjs` passes.

## Notes

Write the new test first in `tests/lean-skills.test.mjs`, in the style of its existing tests: read the guide with CRLF turned into LF and whitespace collapsed, then assert each sentence with `assert.match`. Run the file once and see the new test fail, then edit the guide until it passes. The guide wraps at about 110 columns, so match wrapped sentences by the collapsed text, and re-read the exact lines before any Edit. Change no row of the state table.

Checks: `node --test tests/lean-skills.test.mjs` while working. Record in these notes what each run showed.

Run before the edits: 8 pass, 1 fail (the new guide test). Run after: 9 pass, 0 fail; `node --test tests/skills.test.mjs`: 38 pass, 0 fail.
