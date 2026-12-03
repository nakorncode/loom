---
id: 02
status: done
blocked_by: [01]
owns: [skills/loom-init/templates, skills/loom-shape/templates, skills/loom-spec/templates, skills/loom-do/templates, skills/loom-research/templates, skills/loom-handoff/templates, tests/fixtures]
verify: node --test tests/fixtures.test.mjs
---

# Templates and one example of each record

## Goal

Every document kind has one owning template and one filled example.

## Acceptance

- [x] The sample repository holds one of each: work item, task, review, decision, research, handoff, glossary, allowlist.

## Evidence

```
$ node --test tests/fixtures.test.mjs
ℹ tests 2
ℹ pass 2
ℹ fail 0
exit 0
```
