---
id: 04
status: done
blocked_by: []
owns: [skills/loom-review, skills/loom-spec-and-implement]
verify: node -e "const f=require('fs');const a=f.readFileSync('skills/loom-spec-and-implement/SKILL.md','utf8'),b=f.readFileSync('skills/loom-review/SKILL.md','utf8');if(!a.includes('stale merge lock')||!b.includes('holds uncommitted work')||!b.includes('writes no task'))process.exit(1)"
---

# Answer the three open review and hand-over cases

## Goal

The stop list is complete, and the review skill says what to do with uncommitted work, a failing direct run and a
work branch that is checked out elsewhere.

## Acceptance

- [x] The stop list of loom-spec-and-implement names a stale merge lock and a worktree that is not clean when it must
      be removed.
- [x] loom-review says that a direct run whose worktree holds uncommitted work reads it, commits nothing and says so.
- [x] loom-review says that a failing direct run writes no task, and that loom-implement reviews again and writes it.
- [x] loom-review says that when another checkout already holds the work branch, the run works in that checkout.

## Notes

Decisions P5, P6 and P7 of the spec.

## Evidence

```
$ node -e "const f=require('fs');const a=f.readFileSync('skills/loom-spec-and-implement/SKILL.md','utf8'),b=f.readFileSync('skills/loom-review/SKILL.md','utf8');if(!a.includes('stale merge lock')||!b.includes('holds uncommitted work')||!b.includes('writes no task'))process.exit(1)"
exit 0
```
