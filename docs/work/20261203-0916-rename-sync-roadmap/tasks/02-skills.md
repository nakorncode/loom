---
id: 02
status: done
blocked_by: []
owns: [skills/loom-shape, skills/loom-interview, skills/loom-do, skills/loom-implement, skills/loom-spec-and-do, skills/loom-spec-and-implement, skills/loom-spec, skills/loom-roadmap, skills/loom-research, skills/loom-handoff, skills/loom-equip/SKILL.md, skills/loom-equip/templates, skills/loom-init/SKILL.md, skills/loom-init/references, skills/loom-init/templates, tests/skills.test.mjs, tests/fixtures.test.mjs]
verify: node --test --test-name-pattern="nine skills|frontmatter and visibility|own files resolve|recommending commands|search tool|template|empty or holds" tests/skills.test.mjs tests/fixtures.test.mjs
---

# Skills: new names, explicit endings, roadmap skill, findings 11 and 12

## Goal

The pack holds nine skills with the new names and one common ending, including `loom-roadmap`.

## Acceptance

- [x] The three skills are renamed and no file under `skills/` text owned here uses an old name.
- [x] Every skill ends with one recommended command and at most two alternatives for the harness in use.
- [x] `loom-roadmap` exists with its template and is named in the managed block.
- [x] `loom-implement` says how to resume a claimed task, and the glossary template drops `frontier`.

## Notes

Setup script, equip script and installed copies belong to other tasks.

## Evidence

```
$ node --test --test-name-pattern="nine skills|frontmatter and visibility|own files resolve|recommending commands|search tool|template|empty or holds" tests/skills.test.mjs tests/fixtures.test.mjs
ℹ tests 23
ℹ pass 23
ℹ fail 0
exit 0
```
