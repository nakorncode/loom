---
name: loom-update
description: Update, repair or reconfigure loom in a repository that is already set up. Use when the user wants to update loom, refresh its repository skills, or change the finish mode or the harnesses.
license: MIT
---

# loom-update

For a repository that loom already set up. Chat in the user's language. The setup steps and templates live
in `../loom-init/SKILL.md`, beside this skill; follow them from there. Without that folder, tell the owner to
run `npx skills@1.10.0 add nakorncode/loom -g` and stop.

## 1. Update your own copies first

An old copy writes an old loom block, so offer to update the owner's two skills before anything else. It
changes files outside the repository, so ask in one line and wait; do not ask when their request already
said so. On no, go on with the copies as they are.

On yes, for copies installed by the skills CLI run this, with the harness's agent name after `-a` (for
example `claude-code` or `codex`):

```bash
npx --yes skills@1.10.0 add nakorncode/loom -g -a claude-code -y
```

For copies linked from a clone of loom, run `git pull` in that clone. Then read this file and
`../loom-init/SKILL.md` again from disk and follow what they say now, without asking this again.

## 2. Look

Work from the root of the target repository. Its `AGENTS.md` must hold a loom block (between
`<!-- loom:start` and `<!-- loom:end -->`). Without one, loom is not set up here: recommend `loom-init` and
stop.

Before anything is written, compare the number in its marker with the number in
`../loom-init/templates/agents-block.md` (`v:N` in both). A marker without a number counts as older. When
the repository's number is higher, these skills are older than the repository: install nothing, write
nothing and commit nothing, and ask no question. Give both numbers, say that running would take the
repository backwards, and tell the owner to update their own copies and run this again. A copy installed by
the skills CLI is updated with `npx skills@1.10.0 add nakorncode/loom -g`; a copy linked from a clone of
loom is updated with `git pull` in that clone. Then end the run, recommending `loom-update`.

An update keeps the saved answers and asks nothing: the finish mode is the one in the block
(`commit-branch` when the line is missing), and the harnesses are those whose folders (`.claude/skills/`,
`.agents/skills/`, `.kiro/skills/`) hold loom skills. Say both in one line. Ask only what the owner wants to
change, or the harnesses when no folder holds a loom skill, in the words of section 2 of loom-init. When
`skills-lock.json` records a local path as the source of the loom skills, install from that path again unless
the owner says otherwise.

## 3. Install

The skills CLI overwrites a copy that was edited in the repository, so look for local edits before running
it. For each loom skill folder, an edit is either of these:

- an uncommitted change that `git status` shows;
- a commit that touched the folder after the newest commit `chore: set up loom` or `chore: update loom` that
  touched it, as `git log --format="%h %s" -- <folder>` lists them, newest first. When it lists neither
  subject, every commit it lists counts.

When there is one, name the folders and commits, show what changed, ask whether to keep or overwrite each,
and wait. A copy of uncommitted work that is to be kept is saved before installing.

Then follow section 3 of loom-init: install, and write its files. Commit them as `chore: update loom`. Put
each kept edit back on top of the new copy and commit it separately as `chore: keep local edit of <skill>`,
so that the next update finds it again; when it no longer applies cleanly, ask. Put it back even when the
install left nothing to commit. When nothing changed, commit nothing and say that the repository is current.
Do not push.

## 4. Report

Follow section 4 of loom-init. Then say in a few lines which files changed, the harnesses and the finish
mode.

## Next step

End with the next-actions menu: A is the recommended command, and B and C are at most two alternatives.
Put each command in a code block under its label, written for the harness in use: `/name` in Claude Code,
`$name` in Codex, `@name` in OpenCode. For Kiro, name the skill as its skill loading expects. A reply with
the letter is the user's order to run that item. Start none until the user picks one. While a question
waits, no menu follows.

Recommend `loom-guide`, which reads what the repository holds. In a repository with no loom block, recommend
`loom-init`.
