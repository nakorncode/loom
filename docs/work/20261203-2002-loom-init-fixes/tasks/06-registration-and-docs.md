---
id: 06
status: done
blocked_by: [05]
owns: [AGENTS.md, skills/loom-init/templates/agents-block.md, tests/skills.test.mjs, README.md]
verify: node -e "const f=require('fs');for(const p of ['AGENTS.md','skills/loom-init/templates/agents-block.md','README.md'])if(!f.readFileSync(p,'utf8').includes('loom-review'))process.exit(1);if(!f.readFileSync('README.md','utf8').includes('Kiro'))process.exit(1)" && node --test --test-name-pattern="managed block" tests/skills.test.mjs
---

# Register loom-review and the new harness and modes in the managed block, the table and the README

## Goal

The managed block that setup writes, the repository's own table, the skill test and the README name loom-review,
the Kiro harness and the four finish modes.

## Acceptance

- [x] The managed block template and the table in the repository's AGENTS file each list loom-review with one line
      on what it does, in the same wording. The managed-block test passes.
- [x] The skill test lists loom-review among the skills, and its count reads twelve.
- [x] The README names Kiro among the supported harnesses, in its status line and its harness list.
- [x] The README's finish section names the four saved values and says what each does, in the order of the decision.
- [x] The README's skill list names loom-review.
- [x] No other README text changes.
- [x] The managed-block test passes, and so does the verify command.

## Notes

Decisions D2, D5 and D14 of the spec.

- The managed block in the setup template and the block in the repository's AGENTS file must match exactly. The
  managed-block test checks it, so edit both the same way.
- The README sections to change are the status line that names the harnesses, the harness sentence, the sentence that
  names the skill prefix for each harness, and the finish section. Leave the rest.
- The skill test's name list is the source of the count; add loom-review there and set the count.

## Evidence

```
$ node -e "const f=require('fs');for(const p of ['AGENTS.md','skills/loom-init/templates/agents-block.md','README.md'])if(!f.readFileSync(p,'utf8').includes('loom-review'))process.exit(1);if(!f.readFileSync('README.md','utf8').includes('Kiro'))process.exit(1)" && node --test --test-name-pattern="managed block" tests/skills.test.mjs
ℹ tests 1
ℹ pass 1
ℹ fail 0
exit 0
```

