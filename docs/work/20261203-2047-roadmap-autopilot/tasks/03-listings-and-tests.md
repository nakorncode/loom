---
id: 03
status: done
blocked_by: [01, 02]
owns: [skills/loom-init/templates/agents-block.md, AGENTS.md, tests/skills.test.mjs, tests/init.test.mjs, skills/loom-init/scripts/init.mjs]
verify: node -e "if(!require('fs').readFileSync('tests/skills.test.mjs','utf8').includes('eleven skills'))process.exit(1)" && node --test --test-name-pattern="eleven skills|frontmatter and visibility" tests/skills.test.mjs
---

# Name both new skills in the managed table and the tests

## Goal

The managed skill table and the tests name the two new skills, so that a user finds them where the
other skills are listed.

## Acceptance

- [x] The managed skill table in the agent-instructions template lists `loom-autopilot` and `loom-review-proposed`, each with a one-line purpose.
- [x] The repository's agent instructions carry the same managed table, identical to the template's block.
- [x] The skill list in the skills test is extended with both names, and the test that says the pack holds exactly the skills is renamed to `the pack holds exactly the eleven skills`.
- [x] The skill list in the init test is extended only where that test asserts the skill names.
- [x] The verify command passes.

## Notes

Read the managed block first and keep its table format. The table is written by the init script from the
template; the repository copy must match the template exactly.

The init test lists skills to check installation; add the two names there only if the test asserts
them. If the init test asserts a count, update the count and say so in the evidence.

Do not change any other line of `AGENTS.md`.

## Owned paths widened

The install list in the init script (the SKILLS constant of `skills/loom-init/scripts/init.mjs`) did not
name the two new skills. The init test failed on the empty-repository case, and users of loom-init would
not receive the new skills. The user agreed to widen this task's owned paths to that one file, changing
only the SKILLS constant. The verify command does not cover the init test; the acceptance item does.

## Evidence

```
$ node -e "if(!require('fs').readFileSync('tests/skills.test.mjs','utf8').includes('eleven skills'))process.exit(1)" && node --test --test-name-pattern="eleven skills|frontmatter and visibility" tests/skills.test.mjs
ℹ tests 12
ℹ pass 12
ℹ fail 0
exit 0
```

The init test file passes: 26 of 26. The copy check in the skills test still fails until the installed copies are synced by the next task.
