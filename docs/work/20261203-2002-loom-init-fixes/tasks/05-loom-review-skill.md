---
id: 05
status: done
blocked_by: [04]
owns: [skills/loom-review]
verify: node -e "const f=require('fs');const s=f.readFileSync('skills/loom-review/SKILL.md','utf8');for(const w of ['Adapted from mattpocock/skills (MIT).','review.md','Standards','Spec','Next step'])if(!s.includes(w))process.exit(1);const l=f.readFileSync('skills/loom-review/LICENSE.md','utf8');for(const w of ['MIT','Copyright (c) 2026 Matt Pocock','Permission is hereby granted'])if(!l.includes(w))process.exit(1)" && node --test --test-name-pattern="frontmatter and visibility|every skill ends|skills need no search tool" tests/skills.test.mjs
---

# Write the loom-review skill, adapted from mattpocock/skills, with its license

## Goal

A new skill reviews a branch, a diff or a work item against the repository's standards and the work item's
spec, fixes what falls within the spec, and records what it did. It runs alone or from loom-implement's review step.

## Acceptance

- [x] The frontmatter names the skill loom-review, has a description that says when to use it, and carries the
      MIT license and the internal flag that every skill except loom-init carries, as the skills test checks.
- [x] The body carries the attribution line `Adapted from mattpocock/skills (MIT).`, as loom-implement does.
- [x] The skill folder holds a license file with the MIT copyright line `Copyright (c) 2026 Matt Pocock` and the
      MIT permission notice, as the upstream license gives it.
- [x] The review checks two axes under two headings: Standards, which is the repository's written rules from its
      instruction files, and Spec, which is the acceptance items and decisions of the work item, or the change the
      owner names.
- [x] A direct run makes one pass with both headings. When loom-implement calls it, the review runs in a sub-agent.
- [x] Input: a branch or a diff. The default base is the merge base with the default branch, unless the owner names
      another commit. A work item id is also accepted.
- [x] With a work item id, the review file of that work item is written in the fields loom-implement uses:
      work_item, created, base and verdict, with `pass` or `changes-required`. It lists each finding and its outcome.
      Without an id, the report goes to chat only.
- [x] Fixes: every finding within the spec is fixed, up to two fix rounds. Each fix is one commit, and the review file
      logs it. Inside a do-nothing run, the fixes stay uncommitted. A change beyond the spec is written as a proposal
      and is not applied. Each fix is checked by its verify command and by the validator.
- [x] The verdict is `pass` when no blocking in-spec finding remains after the fix rounds, and `changes-required` otherwise.
- [x] The skill ends with a next-step block as every skill does.
- [x] The skill holds no Thai text, names no search tool, and every sibling skill it names exists.

## Notes

Decisions D14 to D18 of the spec, and P2, P4 and P5.

- Adapt the idea of the code-review skill of mattpocock/skills, which is MIT licensed, copyright 2026 Matt Pocock.
  Write the text in loom's own words. Copy the license text from the upstream MIT notice into the license file.
- The review file's fields come from the loom-implement review template, which the implementer reads. This skill
  writes the fields in its own text and does not refer to that template by path.
- Do not edit loom-implement here. Its step 4 is changed in task 03.
- Derive the Standards axis from the repository's instruction files, not from memory of other repositories.

## Evidence

```
$ node -e "const f=require('fs');const s=f.readFileSync('skills/loom-review/SKILL.md','utf8');for(const w of ['Adapted from mattpocock/skills (MIT).','review.md','Standards','Spec','Next step'])if(!s.includes(w))process.exit(1);const l=f.readFileSync('skills/loom-review/LICENSE.md','utf8');for(const w of ['MIT','Copyright (c) 2026 Matt Pocock','Permission is hereby granted'])if(!l.includes(w))process.exit(1)" && node --test --test-name-pattern="frontmatter and visibility|every skill ends|skills need no search tool" tests/skills.test.mjs
ℹ tests 13
ℹ pass 13
ℹ fail 0
exit 0
```

