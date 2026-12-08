---
id: 01
status: open
blocked_by: []
owns: [skills/loom-retro/SKILL.md]
---

# Write the loom-retro skill instructions

## Goal

The skill's instructions exist, in the shape of the other pack skills, and state the steps of decisions
D3 to D9 of the spec.

## Acceptance

- [ ] The frontmatter has `name: loom-retro`, a `description` that says when to use the skill, `license: MIT`
  and `metadata` with `internal: true`, as the research skill has.
- [ ] The body states: the scope, and the definition of a stack change (D7); the reading order and the use
  of sub-agents for code reading (D3, D5); the verdict rule and thin evidence (D5, D8); one research record
  per judgment, written through the research skill and its template (D6); the outside-query rule (D9); and
  that the skill writes nothing else and changes no stack (D2).
- [ ] It ends with a `Next step` section: one recommended command and at most two alternatives, each on its
  own line in a code block, as decision `20261205-1546-recommend-commands-and-start-no-interview` requires.
- [ ] `node --test tests/skills.test.mjs` passes.

## Notes

The lead writes this text task. Keep the file to about 100 lines. Add no other file under the skill's
folder. Run the check once with the output sent to a file, then read the totals from that file.
