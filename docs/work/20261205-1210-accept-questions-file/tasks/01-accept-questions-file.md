---
id: 01
status: done
blocked_by: []
owns: [skills/loom-init/assets/validate.mjs, skills/loom-init/templates/agents-block.md, tests/validate.test.mjs, tests/init.test.mjs, tests/fixtures/sample-repo/AGENTS.md, AGENTS.md, .loom/validate.mjs]
verify: node --test tests/fixtures.test.mjs tests/init.test.mjs tests/skills.test.mjs tests/validate.test.mjs
---

# Accept questions.md in a work item

## Goal

The shipped validator accepts the questions file that loom-autopilot writes, tests prove it, and this
repository runs the new validator.

## Acceptance

- [x] The validator tests accept `questions.md` in a work item, working tree and staged, and refuse it
      under `tasks/` and in a folder with no spec.
- [x] A setup test writes a work item with `questions.md` in a freshly set up repository and the
      installed check passes.
- [x] The validator version is 0.3.1.
- [x] The layout list in `AGENTS.md`, the block template and the fixture instructions names
      `questions.md`.
- [x] `.loom/validate.mjs` matches the shipped asset.

## Notes

Add `questions.md` to the accepted file names in `skills/loom-init/assets/validate.mjs` and to the
message that lists them. The file needs no frontmatter. Write the tests first and see them fail. Run
`node scripts/sync-skills.mjs` after changing the sources.

## Evidence

```
$ node --test tests/fixtures.test.mjs tests/init.test.mjs tests/skills.test.mjs tests/validate.test.mjs
ℹ tests 153
ℹ suites 1
ℹ pass 153
ℹ fail 0
exit 0
```
