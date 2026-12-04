---
id: 07
status: done
blocked_by: []
owns: [docs/work/20261204-1657-kiro-support-and-review-debt/spec.md, docs/work/20261204-0659-worktree-isolation/spec.md, docs/work/20261203-2002-loom-init-fixes/spec.md, docs/work/20261203-0801-build-loom/spec.md]
verify: node -e "const r=i=>require('fs').readFileSync('docs/work/'+i+'/spec.md','utf8');for(const i of ['20261204-1657-kiro-support-and-review-debt','20261204-0659-worktree-isolation','20261203-2002-loom-init-fixes'])if(/\| proposed[^|\n]*\|\s*$/m.test(r(i))||!r(i).includes('reviewed by the user'))process.exit(1);if(r('20261203-0801-build-loom').includes('| proposed; review, approved'))process.exit(1)"
---

# Record the rows that were already answered

## Goal

No review shows a row the owner already answered.

## Acceptance

- [x] The 27 proposed rows of the three work items have the source `reviewed by the user, 2026-12-05`.
- [x] The 3 rows of the build work item whose source says approved begin with `reviewed by the user`
      and keep the rest of their history.
- [x] No other row changes.

## Notes

Decision S6. Only the Source column changes.

## Evidence

```
$ node -e "const r=i=>require('fs').readFileSync('docs/work/'+i+'/spec.md','utf8');for(const i of ['20261204-1657-kiro-support-and-review-debt','20261204-0659-worktree-isolation','20261203-2002-loom-init-fixes'])if(/\| proposed[^|\n]*\|\s*$/m.test(r(i))||!r(i).includes('reviewed by the user'))process.exit(1);if(r('20261203-0801-build-loom').includes('| proposed; review, approved'))process.exit(1)"
exit 0
```
