---
name: loom-init
description: Set up the loom workflow in a git repository. Use when the user wants to initialize, reconfigure or repair loom in this repository.
license: MIT
---

# loom-init

Interview briefly in the user's chat language, run one script, report what changed, then welcome the
owner in chat. Paths below are relative to the folder holding this file.

## 1. Look

Read `.loom/config.json` in the target repository if it exists: its values are the current setup and
become your recommendations. A saved `finish` of `branch` or `merge` converts to `commit-branch` or
`commit-branch-merge`; recommend the converted value. Without the file, recommend the harnesses whose
folders or instruction files the repository already has, or all four when there is no sign.

## 2. Ask

Post all four questions in one plain-text message, in the order below, then wait. Each question uses
the layout of the interview skill: a numbered title, one paragraph, the options on their own lines,
and a recommendation.

**Q1 - Which CI check should run?**

Setup can write a CI check that runs the loom validator on each change. It spends the owner's CI
allowance, so it is worth turning on only when changes arrive from several people or from outside
contributors. Choose whether to run it on GitHub, on GitLab, or not at all.

- **A:** off - no CI check is written. Setup prints the command to run the check in another CI.
- **B:** github - writes a GitHub workflow named `loom`.
- **C:** gitlab - writes a GitLab job and includes it in the pipeline.

Recommend: A - a lone owner gains little from CI yet. For another CI provider, choose A.

---

**Q2 - Which extras should setup add?**

The only extra is the local commit hook. It runs the validator before each commit in clones that enable
it. Choose whether to add it.

- **A:** local commit hook (default on) - runs `node .loom/validate.mjs check --staged` before each commit.

Recommend: A - it catches broken documents before they reach the repository. Answer no to leave it off.

---

**Q3 - How is finished work handled?**

Each mode says what happens after a work item's tasks pass. Choose one.

- **A:** do-nothing - leaves the finished code uncommitted in the work item's worktree, so you can look
  before any commit.
- **B:** commit-branch (default) - commits the work and leaves the work branch; it asks before pushing
  or opening a pull request.
- **C:** commit-branch-merge - after a passing review, fast-forwards the default branch, resolves only
  non-overlapping text conflicts and never pushes.
- **D:** commit-branch-merge-push - as commit-branch-merge, then pushes the default branch without asking.

Recommend: B - it keeps a person on every push and merge. Choose C when one maintainer works alone and
trusts the review. Choose D only for an automated project with no one to check the push.

---

**Q4 - Which harnesses do contributors use?**

Setup installs the loom skills into each harness's folder and writes the shared instructions file that
all of them read. Choose one or several.

- **A:** Claude Code - skills in `.claude/skills/` and `CLAUDE.md`.
- **B:** Codex - skills in `.agents/skills/`.
- **C:** OpenCode - reads the same `.agents/skills/` folder as Codex.
- **D:** Kiro - skills in `.kiro/skills/`.

Recommend: the harnesses from the Look step, or all four when there is no sign.

Accept loose answers such as `A B`, `all`, `recommended` or a sentence. Ask again only for a question
left unanswered.

## 3. Run

From inside the target repository, adjusting each value to the answers:

```bash
node <this folder>/scripts/init.mjs --harnesses claude-code,codex,opencode,kiro --ci off --hook on --finish commit-branch
```

Harness values are `claude-code`, `codex`, `opencode` and `kiro`, comma-separated. `--ci` takes `off`,
`github` or `gitlab`. `--hook` takes `on` or `off`. `--finish` takes `do-nothing`, `commit-branch`,
`commit-branch-merge` or `commit-branch-merge-push`, and is saved for the repository. The script
installs the loom skills with the `skills` CLI, so it needs Node 22.20 or later and network access. It
is safe to run again, and a rerun upgrades an older `.loom/validate.mjs`.

It also creates the places for loom's records, `docs/work/`, `docs/decisions/`, `docs/research/` and
`docs/handoff/`, each kept in Git by an empty `.gitkeep`, and leaves a folder that already exists as it
is. It creates no roadmap, because that notebook is optional.

The script commits the paths it wrote, removed or installed, as `chore: set up loom`. When other changes
were already staged, it commits nothing and says so. When nothing needed changing, it makes no commit.

## 4. Report

Read the `harness` lines the script prints and tell the owner which files each harness received.

- For each harness, read its advice file in `references/` and give its setup advice: `harness-claude-code.md`,
  `harness-codex.md` or `harness-kiro.md`.

When CI is on, read `references/protect.md` and recommend its protection for the chosen provider, with the
limits it states. When CI is off, pass on the command the script prints and recommend no protection.

Relay the script's `note:` lines as they are: they name hooks left untouched and personal copies that
shadow repository skills, and acting on them is the user's choice. List the paths added to `.loom/allow`
so the owner can prune it.

Then show `git status`, and report the setup commit. When the script printed `committed: chore: set up
loom`, say that it was made and show its short hash. When the script printed a note that it committed
nothing, relay that note instead. When the script fails, quote the error and stop; do not run the
welcome step.

## 5. Welcome

After the script succeeds and the commit is reported, give the welcome message in chat only. Write no
file for it. The message says:

- what setup did: the harnesses it configured, the skills it installed, the validator, the saved finish
  mode and whether the CI check and the commit hook were written;
- that a new repository has no plans yet, so the owner starts with one of two steps: `loom-interview`
  to settle the first piece of work, or `loom-roadmap` to lay out several plans first;
- that the owner chooses which to start with.

## Next step

End with one recommended command and at most two alternatives, each on its own line in a code block and written
for the harness in use: `/name` in Claude Code, `$name` in Codex, `@name` in OpenCode. For Kiro, name
the skill as its skill loading expects, as the Kiro advice file describes. Start none of them yourself.

Recommended, for the first piece of work (shown for Claude Code):

```
/loom-interview
```

Alternative, when there are many plans to lay out first:

```
/loom-roadmap
```
