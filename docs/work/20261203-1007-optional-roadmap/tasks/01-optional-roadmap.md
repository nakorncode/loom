---
id: 01
status: done
blocked_by: []
owns: [skills/loom-roadmap, skills/loom-init/templates/agents-block.md, tests/skills.test.mjs, tests/validate.test.mjs, .agents, .claude, skills-lock.json, README.md, AGENTS.md, GLOSSARY.md, docs/ROADMAP.md]
verify: node --test tests/*.test.mjs
---

# Make the roadmap an optional notebook

## Goal

The roadmap is optional, records plans decided against with their reason, and lets noise be deleted.

## Acceptance

- [x] The skill, the template, the managed block and the repository documents match the spec.
- [x] Tests cover the skill's rules and the template's shape.

## Evidence

```
$ node --test tests/*.test.mjs
loom: documents ok
loom: documents ok
loom: documents ok
loom: documents ok
ℹ tests 115
ℹ pass 115
ℹ fail 0
exit 0
```
