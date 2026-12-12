---
name: loom-init
description: Set up the loom workflow in a git repository for the first time. Use when the user wants to initialize loom in a repository that does not have it yet; loom-update covers one that does.
license: MIT
---

# loom-init

Ask where the repository is, interview briefly in the user's chat language, install the skills, write a
few files, report what changed, then welcome the owner in chat. This skill runs from any folder on the
owner's machine. The folder the chat or the shell started in is not the repository by default: the owner
names the folder in the first question. loom installs nothing but Markdown into a repository: no
script, hook, CI check or config file. Paths below are relative to the folder holding this file unless
they start with `docs/`, `.agents/`, `.claude/`, `.kiro/` or name `AGENTS.md`, which are in the target
repository.

## 1. Locate

Post one question and wait for the answer before anything else, because every later step works in that
folder:

**Q0 - Which folder is the repository?**

Ask for the full path of the folder, and say that it may be a new folder. Then apply the first case that
fits:

- **A git repository root:** use it.
- **A folder that is not a git repository yet, or does not exist:** create the folder when it is missing,
  and run `git init` in it in the Look step, before anything else there. Say so in the report.
- **A folder inside another repository:** stop and ask whether to use that outer repository's root or to
  make this folder a repository of its own. Do not guess.

When the owner does not know the path, ask them to name one. Do not pick a folder for them.

## 2. Look

Work in the target repository, the folder from Locate. When that folder is not a git repository yet, create
it if missing and run `git init` there first. Then read its `AGENTS.md`. When it holds a loom block (between
`<!-- loom:start` and `<!-- loom:end -->`), loom is already set up: install nothing, write nothing and commit
nothing. Say so, recommend `loom-update`, and stop. A person who does not have it installs it with
`npx skills@1.10.0 add nakorncode/loom -g`; when this skill is linked from a clone of loom, they run
`git pull` in that clone instead and run its link script again, as the README of loom says.

Otherwise recommend the harnesses whose folders or instruction files the repository already has, or all
three when there is no sign.

## 3. Ask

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
- **D:** commit-branch-merge-push - does what C does, then asks before any push and pushes the default
  branch only on a yes.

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

## 4. Install

Run this with the target repository as the working directory. It needs Node 22.20 or later and network
access, and the target repository itself needs neither afterwards.

```bash
DO_NOT_TRACK=1 npx --yes skills@1.10.0 add nakorncode/loom --skill loom-vision loom-stack loom-roadmap loom-interview loom-spec loom-implement loom-guide loom-prune-roadmap loom-research loom-handoff loom-equip loom-autopilot loom-review-proposed loom-review loom-release loom-retro -a codex claude-code kiro-cli --copy -y
```

Adjust the `-a` list to the answers: `codex` always (it writes the shared `.agents/skills/` folder),
`claude-code` for Claude Code and `kiro-cli` for Kiro. The source is the default branch of loom, an
alpha without releases. When the owner works on loom itself and names a local clone, put the path of that
clone in place of `nakorncode/loom`, and say that `skills-lock.json` records that path. The CLI writes
copies of the skills and the lock file `skills-lock.json`; commit both. In PowerShell, set the variable
first:

```powershell
$env:DO_NOT_TRACK = '1'
npx --yes skills@1.10.0 add nakorncode/loom --skill loom-vision loom-stack loom-roadmap loom-interview loom-spec loom-implement loom-guide loom-prune-roadmap loom-research loom-handoff loom-equip loom-autopilot loom-review-proposed loom-review loom-release loom-retro -a codex claude-code kiro-cli --copy -y
```

The list names the sixteen repository skills. `loom-init` and `loom-update` are installed by each person for
their own agent and never go into the repository.

Then write these files, creating only what is missing and leaving everything else as it is:

- `AGENTS.md`. Without the file, create it with the title `# <repository name>`. Copy
  `templates/agents-block.md` into it, with the line `Finish mode:` set to the answer to Q1
  (`do-nothing`, `commit-branch`, `commit-branch-merge` or `commit-branch-merge-push`). When the file already holds a loom block,
  replace only that block and keep its finish mode line unless the owner chose another.
- `CLAUDE.md`, only for Claude Code: a file holding the one line `@AGENTS.md`; when the file exists and
  lacks that import, add the line at the end.
- `GLOSSARY.md` from `templates/glossary.md`, only when it does not exist.
- The folders `docs/work/`, `docs/decisions/` and `docs/research/`, each kept in Git by an empty
  `.gitkeep`; leave a folder that already exists as it is. `docs/handoff/` is not created here:
  `loom-handoff` creates it when it writes a record. Create no roadmap: that notebook is optional.

Commit, in the target repository, the files you wrote, the installed skill folders and `skills-lock.json`, as `chore: set up loom`
(`loom-update` has its own message). When other changes are already staged, commit nothing and name the paths to commit. Do not push.

## 5. Report

For each harness, read its advice file in `references/` and give its setup advice:
`harness-claude-code.md`, `harness-agents.md` or `harness-kiro.md`. Show `git status` and the commit. Mention that the repository's `AGENTS.md` should name the command that checks a change (for
example its test command): loom runs no check of its own, and the review step uses that command.

## 6. Welcome

After the install succeeds and the commit is reported, give the closing message in chat only. Write no
file for it. The welcome says:

- what setup did: the harnesses it configured, the skills it installed and the saved finish mode;
- the setup path: `loom-vision` to say what the repository is for, `loom-stack` to choose or
  record its stack, then `loom-roadmap` to lay out the plans;
- that the owner may skip it and start a piece of work with `loom-interview`.

## Next step

End with the next-actions menu: A is the recommended command, and B and C are at most two alternatives.
Put each command in a code block under its label, written for the harness in use: `/name` in Claude Code,
`$name` in Codex, `@name` in OpenCode. For Kiro, name the skill as its skill loading expects, as the Kiro
advice file describes. A reply with the letter is the user's order to run that item. Start none until the
user picks one.

In a repository that was already set up, recommend `loom-update`. After a setup, recommend the setup path (shown for Claude Code). Tell the owner to run it in a session opened in the target folder, because the skills read the repository from their working directory:

```
/loom-vision
```

Alternatives, to start a piece of work at once or to lay out plans first:

```
/loom-interview
```

```
/loom-roadmap
```
