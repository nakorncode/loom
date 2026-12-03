---
name: loom-init
description: Set up the loom workflow in a git repository. Use when the user wants to initialize, reconfigure or repair loom in this repository.
license: MIT
---

# loom-init

Interview briefly in the user's chat language, run one script, report what changed. Paths below are
relative to the folder holding this file.

## 1. Look

Read `.loom/config.json` in the target repository if it exists: its values are the current setup and
become your recommendations. Without it, recommend the harnesses whose folders or instruction files
the repository already has, or all three when there is no sign.

## 2. Ask

Post all three questions in one plain-text message, then wait.

**Q1. Which harnesses do contributors use?** A: Claude Code. B: Codex. C: OpenCode. Several letters
are fine. State your recommendation and why.

**Q2. Which extras?** A: local commit hook (default on). B: CI check, naming `github` or `gitlab`
(default off, since it spends the owner's CI allowance). C: agent profiles `loom-implementer` and
`loom-reviewer` (default off). Recommend A; add B when changes arrive from several people or from
outside contributors. For another CI provider leave B off: setup prints the command to add. If the
user picks C, ask in the same reply thread whether to name a model; without an answer, name none.

**Q3. How is finished work handled?** A: `branch` (default) leaves the work branch and asks before
pushing or opening a pull request. B: `merge` fast-forwards the default branch after a passing review,
deletes the work branch and never pushes; suited to someone working alone, since no person checks
before the merge. Recommend the saved value, otherwise A; B suits a single maintainer.

Accept loose answers such as `A C`, `all`, `recommended` or a sentence. Ask again only for a
question left unanswered.

## 3. Run

From inside the target repository:

```bash
node <this folder>/scripts/init.mjs --harnesses claude-code,codex,opencode --ci off --hook on --profiles off --finish branch
```

Harness values are `claude-code`, `codex`, `opencode`. `--ci` takes `off`, `github` or `gitlab`.
`--finish` takes `branch` or `merge` and is saved for the repository. Add `--model <name>` only when
the user chose one. The script installs the other loom skills with the `skills` CLI, so it needs Node
22.20 or later and network access. It is safe to run again, and a rerun upgrades an older
`.loom/validate.mjs`.

## 4. Report

For each `harness` line the script prints, tell the user which files that harness received, then read
its advice file (`references/harness-claude-code.md`, `references/harness-codex.md`,
`references/harness-opencode.md`) and give its setup and orchestration advice. When CI is on, read
`references/protect.md` and recommend its protection for the chosen provider, with the limits it
states. When CI is off, pass on the command the script prints and recommend no protection.

Relay the script's `note:` lines as they are: they name hooks left untouched and personal copies that
shadow repository skills, and acting on them is the user's choice. List the paths added to
`.loom/allow` so the user can prune it.

Show `git status`, then ask whether to commit. Contributors get the setup only once it is committed.
When it fails, quote the error and stop.

## Next step

End with one recommended command and at most two alternatives, each on its own line in a code block
and written for the harness in use: `/name` in Claude Code, `$name` in Codex, `@name` in OpenCode.
Add the work item id when there is one. Start none of them yourself.

Recommend `loom-interview` for the first piece of work. The alternative is `loom-roadmap` when there
are many plans to lay out first.
