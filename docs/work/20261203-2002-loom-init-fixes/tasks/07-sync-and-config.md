---
id: 07
status: done
blocked_by: [06, 08]
owns: [.agents/skills, .claude/skills, skills-lock.json, .loom/config.json]
verify: node scripts/sync-skills.mjs && node .loom/validate.mjs check && node --test tests/*.test.mjs && node -e "const c=JSON.parse(require('fs').readFileSync('.loom/config.json','utf8'));if(c.finish!=='commit-branch-merge'||'profiles' in c)process.exit(1)"
---

# Refresh the installed copies, set this repository's finish value, and run the full check

## Goal

The installed copies and the lock file match the sources, this repository's saved config uses the new finish value,
the validator and the full suite pass, and a setup run with Kiro is checked in a scratch repository.

## Acceptance

- [x] The sync command runs to completion and rewrites the installed copies of every shared skill, including loom-review,
      and the lock file.
- [x] `git status` after the sync shows changes only in the owned paths.
- [x] The repository's saved config has finish commit-branch-merge and no profiles key. Its harnesses, ci, hook and model
      values stay as they are.
- [x] The validator passes, and the full suite passes.
- [x] A setup run with Kiro, in a new scratch repository outside this repository, writes Kiro's skills and makes the setup
      commit with only its own paths. Its output is reported. If the package runner cannot be reached, the run is reported
      as not run, and this task still closes on the other checks.

## Notes

Decisions D9 and D5, and P7 of the spec.

- The sync command rewrites every installed copy and the validator. The validator's source has not changed in this work item,
  so its copy must not change either. A change outside the owned paths stops the task: ask before committing.
- The sync command needs the package runner. If it fails, stop, report its output, and do not edit the copies by hand.
- Set the config by editing its finish value and removing its profiles key, keeping the other values as they are.
- For the scratch run, create a new empty folder in the session's scratchpad, run git init there, and run the setup script
  from this repository with the source option pointing at this repository's root. Use the harness list claude-code, codex,
  opencode and kiro, the ci option off, the hook option off and the finish option commit-branch. Then list the Kiro folder
  and show the last commit with its changed paths. Report the output. Do not commit anything in this repository for the
  scratch run.

## Evidence

```
$ node scripts/sync-skills.mjs && node .loom/validate.mjs check && node --test tests/*.test.mjs && node -e "const c=JSON.parse(require('fs').readFileSync('.loom/config.json','utf8'));if(c.finish!=='commit-branch-merge'||'profiles' in c)process.exit(1)"
synced 11 skills and the validator
loom: documents ok
ℹ tests 140
ℹ pass 140
ℹ fail 0
exit 0
```

Scratch run with Kiro: setup exit 0, 11 skills in .kiro/skills, last commit "chore: set up loom" with only setup paths.

The first full run failed one test because loom-implement no longer named its review template; the fix is a separate commit.
