---
name: loom-init
description: Set up the loom workflow in a git repository. Use when the user wants to initialize, reconfigure, upgrade or repair loom in this repository.
license: MIT
---

# loom-init

Interview briefly in the user's chat language, install the skills, write a few files, report what
changed, then welcome the owner in chat. loom installs nothing but Markdown into a repository: no
script, hook, CI check or config file. Paths below are relative to the folder holding this file unless
they start with `docs/`, `.agents/`, `.claude/`, `.kiro/` or name `AGENTS.md`, which are in the target
repository.

## 1. Look

Work from the root of the target repository. Read its `AGENTS.md` for a loom block (between
`<!-- loom:start` and `<!-- loom:end -->`) and the line `Finish mode:` in it: that is the current
setup, and it becomes your recommendation. In a 2.x repository the saved mode is the `finish` value of
`.loom/config.json`: map it as section 5 says and use it as the Q1 recommendation when the block has no
`Finish mode:` line. Look at which of `.claude/skills/`, `.agents/skills/` and
`.kiro/skills/` already hold loom skills. Without a block, recommend the harnesses whose folders or
instruction files the repository already has, or all three when there is no sign.

This run is a 2.x upgrade when the repository has the folder `.loom/`, a `core.hooksPath` setting equal to
`.loom/hooks`, or a loom CI file (`.github/workflows/loom.yml` or `.gitlab/loom.yml`). Then tell the owner
that this run upgrades the repository to 3.0, and follow section 5 together with sections 2 to 4. Without
one of these signs, skip section 5.

## 2. Ask

Post both questions in one plain-text message, in the order below, then wait. Each question uses the
layout of the interview skill: a numbered title, one paragraph, the options on their own lines, and a
recommendation.

**Q1 - How is finished work handled?**

Each mode says what happens after a work item's tasks are done and reviewed. Choose one.

- **A:** do-nothing - leaves the finished code uncommitted on the work branch, so you can look before
  any commit.
- **B:** commit-branch (default) - commits the work on its branch and leaves the branch; it asks before
  pushing or opening a pull request.
- **C:** commit-branch-merge - after a passing review, fast-forwards the default branch, stops on
  anything unsafe and never pushes.

Recommend: B - it keeps a person on every push and merge. Choose C when one maintainer works alone and
trusts the review.

---

**Q2 - Which harnesses do contributors use?**

Setup installs the loom skills into each harness's folder and writes the shared instructions file that
all of them read. Choose one or several.

- **A:** Claude Code - skills in `.claude/skills/` and `CLAUDE.md`. Claude Code does not read
  `.agents/skills/`, so it needs its own copy.
- **B:** Agents - skills in `.agents/skills/`, the folder many harnesses share. It covers Codex,
  Antigravity, OpenCode, Hermes, GitHub Copilot, Gemini CLI, Kilo Code, Warp, Windsurf, Qwen Code and
  Mistral Vibe, and Cursor (not verified). Cline reads other folders, so it is not covered. Say this list
  to the owner when asking.
- **C:** Kiro - skills in `.kiro/skills/`.

Recommend: the harnesses from the Look step, or all three when there is no sign. Most owners need B alone
when they use no Claude Code or Kiro.

Accept loose answers such as `A B`, `all`, `recommended` or a sentence. Ask again only for a question
left unanswered.

## 3. Install

Run this from the target repository. It needs Node 22.20 or later and network access, and the target
repository itself needs neither afterwards.

```bash
DO_NOT_TRACK=1 npx --yes skills@1.10.0 add nakorncode/loom --skill loom-roadmap loom-interview loom-spec loom-implement loom-guide loom-prune-roadmap loom-research loom-handoff loom-equip loom-autopilot loom-review-proposed loom-review -a codex claude-code kiro-cli --copy -y
```

Adjust the `-a` list to the answers: `codex` always (it writes the shared `.agents/skills/` folder),
`claude-code` for Claude Code and `kiro-cli` for Kiro. The source is the default branch of loom, an
alpha without releases. The CLI writes copies of the skills and
the lock file `skills-lock.json`; commit both. In PowerShell, set the variable first:

```powershell
$env:DO_NOT_TRACK = '1'
npx --yes skills@1.10.0 add nakorncode/loom --skill loom-roadmap loom-interview loom-spec loom-implement loom-guide loom-prune-roadmap loom-research loom-handoff loom-equip loom-autopilot loom-review-proposed loom-review -a codex claude-code kiro-cli --copy -y
```

The list names the twelve skills of the pack other than `loom-init`, which the owner installs for
their own agent and which never goes into the repository. A rerun updates the copies; the CLI overwrites a copy that
was edited in the repository, so tell the owner which copies differ (`git status`) before running it,
and keep their edit when they ask.

Then write these files, creating only what is missing and leaving everything else as it is:

- `AGENTS.md`. Without the file, create it with the title `# <repository name>`. Copy
  `templates/agents-block.md` into it, with the line `Finish mode:` set to the answer to Q1
  (`do-nothing`, `commit-branch` or `commit-branch-merge`). When the file already holds a loom block,
  replace only that block and keep its finish mode line unless the owner chose another. When the old
  block has no `Finish mode:` line, use the value mapped from `.loom/config.json` (section 5) unless
  the owner chose another.
- `CLAUDE.md`, only for Claude Code: a file holding the one line `@AGENTS.md`; when the file exists and
  lacks that import, add the line at the end.
- `GLOSSARY.md` from `templates/glossary.md`, only when it does not exist.
- The folders `docs/work/`, `docs/decisions/`, `docs/research/` and `docs/handoff/`, each kept in Git by
  an empty `.gitkeep`; leave a folder that already exists as it is. Create no roadmap: that notebook is
  optional.

Commit the files you wrote, the installed skill folders and `skills-lock.json` as `chore: set up loom`.
In a 2.x upgrade, first make the agreed changes of section 5, then commit the removed and edited files
together with these paths as one commit, `chore: upgrade loom to 3.0`, instead.
When other changes are already staged, commit nothing and name the paths to commit. Do not push.

## 4. Report

For each harness, read its advice file in `references/` and give its setup advice:
`harness-claude-code.md`, `harness-agents.md` or `harness-kiro.md`. Show `git status` and the setup
commit. Mention that the repository's `AGENTS.md` should name the command that checks a change (for
example its test command): loom runs no check of its own, and the review step uses that command.

## 5. Upgrade from 2.x

A repository set up with loom 2.x holds files that 3.0 does not use. After Q1 and Q2 are answered and
before the install of section 3, list the ones that exist and ask about each group. Make the agreed
changes after the install succeeds and before its commit, so that a failed install leaves the 2.x setup
working. Remove none that the owner keeps.

- Read `.loom/config.json` first. Its `finish` value becomes the `Finish mode:` line: `do-nothing`,
  `commit-branch` and `commit-branch-merge` stay as they are, and for `commit-branch-merge-push` use
  `commit-branch-merge` (a push now always waits for the owner); the older `branch` and `merge` become
  `commit-branch` and `commit-branch-merge`.
- The commands under `suite` and `typecheck` in `.loom/config.json`, when it has them: before the file is
  removed, offer to name them in `AGENTS.md`, outside the loom block, as the command that checks a change.
- The folder `.loom/` with `validate.mjs`, `hooks/`, `config.json`, `allow`, `worktrees/` and
  `merge.lock`. A worktree folder that still holds work is not removed until its branch is merged or the
  owner agrees; then run `git worktree remove <path>` for each folder in `.loom/worktrees/`, and
  `git worktree prune` after the folder is gone.
- The setting `core.hooksPath` when it equals `.loom/hooks`: unset it. A kept hook runs the old
  validator on every commit, and refuses the commit once `validate.mjs` or a generated page below is
  removed, so say that when the owner wants to keep it.
- The line `node .loom/validate.mjs check --staged` in a pre-commit hook of the owner's own, which 2.x
  asked for when the clone already had hooks: remove that line only. A kept line fails every commit once
  `validate.mjs` is removed.
- The CI check: `.github/workflows/loom.yml`, or `.gitlab/loom.yml` together with its `include` entry in
  `.gitlab-ci.yml`. A kept check runs the old validator, and fails once `validate.mjs` or a generated page
  below is removed, so say that when the owner wants to keep it.
- The ignore lines `.loom/worktrees/` and `.loom/merge.lock` in `.gitignore`.
- The generated pages `docs/work/INDEX.md` and `docs/decisions/INDEX.md`.
- The sentence in `docs/ROADMAP.md` saying that status is written by `node .loom/validate.mjs roadmap`:
  replace it with `Status follows each row's Work and is written by hand.` and leave the rest of the file.
- Old loom copies the install does not replace: a `loom-init` folder inside the repository's skill
  folders, with its `skills-lock.json` entry, and the loom skills in `.claude/skills/` or `.kiro/skills/`
  when Q2 leaves out that harness. `.agents/skills/` is always installed, so it is never one of these.

Two leftovers need no question, because section 3 replaces them: the old loom block of `AGENTS.md`, and
the folders of the skills it installs, including their old `scripts/` folders.

Closed work items keep their `report.md`, and an `evidence/` folder inside one may stay. A `reports_since`
key is gone with the config file.

## 6. Welcome

After the install succeeds and the commit is reported, give the welcome message in chat only. Write no
file for it. The message says:

- what setup did: the harnesses it configured, the skills it installed and the saved finish mode;
- that a new repository has no plans yet, so the owner starts with one of two steps: `loom-interview`
  to settle the first piece of work, or `loom-roadmap` to lay out several plans first;
- that the owner chooses which to start with.

## Next step

End with one recommended command and at most two alternatives, each on its own line in a code block
written for the harness in use: `/name` in Claude Code, `$name` in Codex, `@name` in OpenCode. For Kiro,
name the skill as its skill loading expects, as the Kiro advice file describes. Start none of them
yourself.

Recommended, for the first piece of work (shown for Claude Code):

```
/loom-interview
```

Alternative, when there are many plans to lay out first:

```
/loom-roadmap
```
