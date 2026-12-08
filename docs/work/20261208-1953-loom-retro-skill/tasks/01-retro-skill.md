---
id: 01
status: done
blocked_by: []
owns: [skills/loom-retro/SKILL.md]
---

# Write the loom-retro skill instructions

## Goal

The skill's instructions exist, in the shape of the other pack skills, and state the steps of decisions
D3 to D9 of the spec.

## Acceptance

- [x] The frontmatter has `name: loom-retro`, a `description` that says when to use the skill, `license: MIT`
  and `metadata` with `internal: true`, as the research skill has.
- [x] The body states: the scope, and the definition of a stack change (D7); the reading order and the use
  of sub-agents for code reading (D3, D5); the verdict rule and thin evidence (D5, D8); one research record
  per judgment, written through the research skill and its template (D6); the outside-query rule (D9); and
  that the skill writes nothing else and changes no stack (D2).
- [x] It ends with a `Next step` section: one recommended command and at most two alternatives, each on its
  own line in a code block, as decision `20261205-1546-recommend-commands-and-start-no-interview` requires.
- [ ] `node --test tests/skills.test.mjs` passes.

## Notes

The lead writes this text task. Keep the file to about 100 lines. Add no other file under the skill's
folder. Run the check once with the output sent to a file, then read the totals from that file.

Checked: `node --test tests/skills.test.mjs` ran 38 tests, 37 passed. The skill's own tests pass: frontmatter
and visibility, and its sibling references and templates. The one failure is the managed-block check, which
needs the skill named in the block. That belongs to task 04, which is blocked on the owner's decision, so the
last acceptance item stays open.
