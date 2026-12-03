---
id: 03
status: open
blocked_by: [01, 02]
owns: [skills/loom-init/templates/agents-block.md, AGENTS.md, tests/skills.test.mjs, tests/init.test.mjs]
verify: node -e "if(!require('fs').readFileSync('tests/skills.test.mjs','utf8').includes('eleven skills'))process.exit(1)" && node --test --test-name-pattern="eleven skills|frontmatter and visibility" tests/skills.test.mjs
---

# Name both new skills in the managed table and the tests

## Goal

The managed skill table and the tests name the two new skills, so that a user finds them where the
other skills are listed.

## Acceptance

- [ ] The managed skill table in the agent-instructions template lists `loom-autopilot` and `loom-review-proposed`, each with a one-line purpose.
- [ ] The repository's agent instructions carry the same managed table, identical to the template's block.
- [ ] The skill list in the skills test is extended with both names, and the test that says the pack holds exactly the skills is renamed to `the pack holds exactly the eleven skills`.
- [ ] The skill list in the init test is extended only where that test asserts the skill names.
- [ ] The verify command passes.

## Notes

Read the managed block first and keep its table format. The table is written by the init script from the
template; the repository copy must match the template exactly.

The init test lists skills to check installation; add the two names there only if the test asserts
them. If the init test asserts a count, update the count and say so in the evidence.

Do not change any other line of `AGENTS.md`.

## Evidence

<Empty until the task closes.>
