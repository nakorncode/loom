---
id: 01
status: done
blocked_by: []
owns: [skills/loom-handoff/SKILL.md, skills/loom-handoff/templates/handoff.md, tests/handoff.test.mjs]
---

# Name the target repository and check skill claims in the handoff text

## Goal

The handoff template names the target repository in its frontmatter. The writing step sets that field to the folder name of the checkout, the picking-up step stops when it differs from this checkout, and a claim about a loom skill names its `SKILL.md` path, which the reader reads as it is now before it trusts the claim.

## Acceptance

- [x] The template's frontmatter has the line `target_repository: <name of the repository the next session works in, such as loom; never a path>` between `work_item` and `status`.
- [x] The template's Recheck placeholder reads `- <a command or a read that shows the State above still holds, one per line; for a claim about a loom skill, the path of its SKILL.md>`.
- [x] Step 1 of `skills/loom-handoff/SKILL.md` says to set `target_repository` to the folder name of the repository the next session works in, such as `loom`, never a path.
- [x] Step 3 of `skills/loom-handoff/SKILL.md` says that a claim about what a loom skill does names the path of its `SKILL.md` on a line of its own.
- [x] The picking-up section compares `target_repository` with the folder name of this checkout; when they differ it stops before any Recheck line and names the repository the record is for. Otherwise it runs the Recheck lines first, reads each loom skill file a claim names as it is now, and reports a claim that the file no longer supports as a difference.
- [x] `tests/handoff.test.mjs` pins each of these sentences, and `node --test tests/handoff.test.mjs` passes.
- [x] `node --test tests/lean-skills.test.mjs` still passes, because the Recheck sentence it pins keeps its words.

## Notes

Write `tests/handoff.test.mjs` first, in the style of `tests/lean-skills.test.mjs`: read the skill and the template with CRLF turned into LF and whitespace collapsed, and assert each sentence above with `assert.match`. Run it once and see the missing sentences fail, then edit the two files until it passes. The skill text wraps at about 110 columns, so match wrapped sentences in the test by the collapsed text, and re-read the exact lines before any Edit.

Checks: `node --test tests/handoff.test.mjs` while working, then `node --test tests/lean-skills.test.mjs`. Record in these notes what each run showed.

Run before the edits: `handoff.test.mjs` 0 pass, 6 fail. Run after: `handoff.test.mjs` 6 pass, `lean-skills.test.mjs` 8 pass.
