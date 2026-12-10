---
name: loom-init
description: Set up the loom workflow in a git repository. Use when the user wants to initialize, reconfigure, update or repair loom in this repository.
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
`<!-- loom:start` and `<!-- loom:end -->`) and the line `Finish mode:` in it. A repository with that block
is already set up, and this run is an update; without it, this run is a first setup. When
`skills-lock.json` records a local path as the source of the loom skills, install from that path again
unless the owner says otherwise. Look at which of `.claude/skills/`, `.agents/skills/` and
`.kiro/skills/` already hold loom skills.

When the repository has a loom block, compare the number in its marker with the number in
`templates/agents-block.md` (`v:N` in both), before anything else. A marker without a number counts as
older. When the repository's number is higher, this `loom-init` is older than the repository: install
nothing, write nothing and commit nothing, and ask no question. Give both numbers, say that running would
take the repository backwards, and tell the owner to update `loom-init` and run it again. A copy installed
by the skills CLI is updated with `npx skills@1.10.0 add nakorncode/loom -g`; a copy linked from a clone
of loom is updated with `git pull` in that clone. Then end the run, recommending `loom-init` after the
update.

An update keeps the saved answers and asks nothing: the finish mode is the one in the block
(`commit-branch` when the line is missing), and the harnesses are those whose folders hold loom skills.
Say both in one line, then go to section 3. Ask only the question the owner wants to change, or Q2 when no
folder holds a loom skill.

In a first setup, recommend the harnesses whose folders or instruction files the repository already has,
or all three when there is no sign.

## 2. Ask

In a first setup, post both questions in one plain-text message, in the order below, then wait. Each question uses the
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
DO_NOT_TRACK=1 npx --yes skills@1.10.0 add nakorncode/loom --skill loom-setup-vision loom-setup-stack loom-roadmap loom-interview loom-spec loom-implement loom-guide loom-prune-roadmap loom-research loom-handoff loom-equip loom-autopilot loom-review-proposed loom-review loom-release loom-retro -a codex claude-code kiro-cli --copy -y
```

Adjust the `-a` list to the answers: `codex` always (it writes the shared `.agents/skills/` folder),
`claude-code` for Claude Code and `kiro-cli` for Kiro. The source is the default branch of loom, an
alpha without releases. When the owner works on loom itself and names a local clone, put the path of that
clone in place of `nakorncode/loom`, and say that `skills-lock.json` records that path. The CLI writes
copies of the skills and the lock file `skills-lock.json`; commit both. In PowerShell, set the variable
first:

```powershell
$env:DO_NOT_TRACK = '1'
npx --yes skills@1.10.0 add nakorncode/loom --skill loom-setup-vision loom-setup-stack loom-roadmap loom-interview loom-spec loom-implement loom-guide loom-prune-roadmap loom-research loom-handoff loom-equip loom-autopilot loom-review-proposed loom-review loom-release loom-retro -a codex claude-code kiro-cli --copy -y
```

The list names the sixteen skills of the pack other than `loom-init`, which the owner installs for
their own agent and which never goes into the repository. A rerun updates the copies; the CLI overwrites a copy that
was edited in the repository, so tell the owner which copies differ (`git status`) before running it,
and keep their edit when they ask.

Then write these files, creating only what is missing and leaving everything else as it is:

- `AGENTS.md`. Without the file, create it with the title `# <repository name>`. Copy
  `templates/agents-block.md` into it, with the line `Finish mode:` set to the answer to Q1
  (`do-nothing`, `commit-branch` or `commit-branch-merge`). When the file already holds a loom block,
  replace only that block and keep its finish mode line unless the owner chose another.
- `CLAUDE.md`, only for Claude Code: a file holding the one line `@AGENTS.md`; when the file exists and
  lacks that import, add the line at the end.
- `GLOSSARY.md` from `templates/glossary.md`, only when it does not exist.
- The folders `docs/work/`, `docs/decisions/`, `docs/research/` and `docs/handoff/`, each kept in Git by
  an empty `.gitkeep`; leave a folder that already exists as it is. Create no roadmap: that notebook is
  optional.

Commit the files you wrote, the installed skill folders and `skills-lock.json`, as `chore: set up loom` in
a first setup and `chore: update loom` in an update. When nothing changed, commit nothing and say that the
repository is current. When other changes are already staged, commit nothing and name the paths to commit. Do not push.

## 4. Report

For each harness, read its advice file in `references/` and give its setup advice:
`harness-claude-code.md`, `harness-agents.md` or `harness-kiro.md`. Show `git status` and the commit. Mention that the repository's `AGENTS.md` should name the command that checks a change (for
example its test command): loom runs no check of its own, and the review step uses that command.

## 5. Welcome

After the install succeeds and the commit is reported, give the closing message in chat only. Write no
file for it. After an update, say in a few lines which files changed, the harnesses and the finish mode,
and nothing about starting out. After a first setup, give the welcome, which says:

- what setup did: the harnesses it configured, the skills it installed and the saved finish mode;
- the setup path: `loom-setup-vision` to say what the repository is for, `loom-setup-stack` to choose or
  record its stack, then `loom-roadmap` to lay out the plans;
- that the owner may skip it and start a piece of work with `loom-interview`.

## Next step

End with the next-actions menu: A is the recommended command, and B and C are at most two alternatives.
Put each command in a code block under its label, written for the harness in use: `/name` in Claude Code,
`$name` in Codex, `@name` in OpenCode. For Kiro, name the skill as its skill loading expects, as the Kiro
advice file describes. A reply with the letter is the user's order to run that item. Start none until the
user picks one.

After an update, recommend `loom-guide`, which reads what the repository already holds.

After a first setup, recommend the setup path (shown for Claude Code):

```
/loom-setup-vision
```

Alternatives, to start a piece of work at once or to lay out plans first:

```
/loom-interview
```

```
/loom-roadmap
```
