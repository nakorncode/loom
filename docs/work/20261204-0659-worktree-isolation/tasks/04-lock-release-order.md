---
id: 04
status: done
blocked_by: []
owns: [skills/loom-implement/SKILL.md, .agents/skills/loom-implement, .claude/skills/loom-implement, skills-lock.json]
verify: node -e "const s=require('fs').readFileSync('skills/loom-implement/SKILL.md','utf8');for(const w of ['on every exit after step a','before the failure is reported','does not delete it'])if(!s.includes(w))process.exit(1)" && node scripts/sync-skills.mjs && node .loom/validate.mjs check && node --test tests/skills.test.mjs
---

# Release the merge lock on every exit after it is taken

## Goal

After the merge takes the lock, the lock file is removed on every exit, including a stop at a failing
step, and before the failure is reported. A stop at the lock step itself does not remove the lock.

## Acceptance

- [x] The merge steps say the lock file is removed on every exit after step a, including each stop in
      steps b and c, and that this happens before the failure is reported.
- [x] The paragraph that reports a failed step names the lock release before the report.
- [x] A stop at step a does not remove the lock, because that lock belongs to another run.
- [x] A stop at step c is recoverable: the owner cleans the worktree, then removes the worktree folder
      and the work branch by hand.
- [x] The installed copies match the source, and the verify command passes.

## Notes

Review finding B1 (blocking): step e is skipped when an earlier step stops, because the steps run only
while each succeeds. Review finding B2 (blocking): the failure paragraph comes after step e and does not
mention the lock. Review note N1: a stop at step c leaves the work branch held by a worktree; give the
owner the recovery command sequence.

Only the merge steps and the failure paragraph of the loom-implement source change. Edit the source,
never a copy; the sync command refreshes the copies in the verify command.

## Evidence

```
$ node -e "const s=require('fs').readFileSync('skills/loom-implement/SKILL.md','utf8');for(const w of ['on every exit after step a','before the failure is reported','does not delete it'])if(!s.includes(w))process.exit(1)" && node scripts/sync-skills.mjs && node .loom/validate.mjs check && node --test tests/skills.test.mjs
synced 10 skills and the validator
loom: documents ok
ℹ tests 33
ℹ pass 33
ℹ fail 0
exit 0
```
