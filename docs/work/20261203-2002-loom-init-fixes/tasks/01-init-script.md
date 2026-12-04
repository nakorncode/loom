---
id: 01
status: done
blocked_by: []
owns: [skills/loom-init/scripts/init.mjs, skills/loom-init/templates/profiles, tests/init.test.mjs]
verify: node --test tests/init.test.mjs
---

# Teach the setup script Kiro, the four finish modes, the setup commit and the ignore lines

## Goal

The setup script accepts Kiro, saves one of the four finish values after a one-time conversion, writes
no agent profiles, commits only the paths it wrote, and adds the worktree and lock lines to the ignore
file of a new repository.

## Acceptance

- [x] The harness values are claude-code, codex, opencode and kiro. Any other value is refused with the list.
- [x] Kiro is installed through the skills CLI with the kiro-cli target, into Kiro's project folder. The
      harness report names that folder, the instructions file and Kiro's advice file.
- [x] The profile option is removed: passing it is refused as an unknown option. No profile file is written,
      the profile templates folder is deleted, and the harness report names no profile folder.
- [x] The finish option takes commit-branch, commit-branch-merge, commit-branch-merge-push or do-nothing.
      A saved `branch` becomes `commit-branch` and a saved `merge` becomes `commit-branch-merge`, once, and
      the new value is saved. A missing file or key means commit-branch. Any other value is refused.
- [x] After writing, setup stages only the paths it wrote, copied, removed or installed, and commits them as
      `chore: set up loom`. If other changes are already staged, it commits nothing and prints the paths
      to commit by hand. If it changed nothing, it makes no commit.
- [x] A setup with no worktree lines in the ignore file gets both `.loom/worktrees/` and `.loom/merge.lock`.
      A rerun adds no duplicate.
- [x] loom-review is in the shared skill list. Its folder comes in task 05, and setup runs for real only in task 07.
- [x] tests/init.test.mjs covers each point above in temporary repositories, and it passes.
- [x] No other file changes.

## Notes

Decisions D2, D3, D5, D7, D8, D9 and D10 of the spec, and P1 for the unknown-value case. Read the
decision table of the spec first.

- Harness map: claude-code installs to the Claude folder; codex and opencode share the agents folder; kiro
  installs to Kiro's folder through the kiro-cli target. The install step needs a third shared folder and
  must copy an existing folder the way it does now.
- The finish conversion happens when the options are read. The converted value is written to the saved
  config in the same run.
- The setup commit tracks every path the script writes, copies, removes or installs: the installed skill
  folders, the skills lock file, the validator, the config, the instructions files and the ignore file.
  Check the index for other staged changes before staging anything. Stage and commit an explicit path
  list. The repository's pre-commit hook may run on this commit; that is expected.
- Ignore lines: the worktree folder and the merge lock. Create the ignore file when it is missing, and append
  only the lines it lacks.
- Keep the script's header comment in step with the options.
- Removing profiles also removes the profile constant, the profile writer, the profile lines of the harness
  report, and the profile folders in the shadow check. The shadow check's list of names covers the shared
  skill list only.
- The skill install needs network access. The tests must not depend on the public source; the existing
  test file shows how the source is pointed at a local copy. Keep that approach.
- Old tests that expect the old finish names and the profile option must change with the code.

## Evidence

```
$ node --test tests/init.test.mjs
ℹ tests 38
ℹ suites 0
ℹ pass 38
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
exit 0
```

