---
id: 01
status: open
blocked_by: []
owns: [skills/loom-init/assets/validate.mjs, skills/loom-init/templates/agents-block.md, tests/validate.test.mjs, tests/init.test.mjs, tests/fixtures/sample-repo/AGENTS.md, AGENTS.md, .loom/validate.mjs]
verify: node --test tests/fixtures.test.mjs tests/init.test.mjs tests/skills.test.mjs tests/validate.test.mjs
---

# Accept questions.md in a work item

## Goal

The shipped validator accepts the questions file that loom-autopilot writes, tests prove it, and this
repository runs the new validator.

## Acceptance

- [ ] The validator tests accept `questions.md` in a work item, working tree and staged, and refuse it
      under `tasks/` and in a folder with no spec.
- [ ] A setup test writes a work item with `questions.md` in a freshly set up repository and the
      installed check passes.
- [ ] The validator version is 0.3.1.
- [ ] The layout list in `AGENTS.md`, the block template and the fixture instructions names
      `questions.md`.
- [ ] `.loom/validate.mjs` matches the shipped asset.

## Notes

Add `questions.md` to the accepted file names in `skills/loom-init/assets/validate.mjs` and to the
message that lists them. The file needs no frontmatter. Write the tests first and see them fail. Run
`node scripts/sync-skills.mjs` after changing the sources.

## Evidence
