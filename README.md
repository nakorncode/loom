# loom

[![test](https://github.com/nakorncode/loom/actions/workflows/test.yml/badge.svg)](https://github.com/nakorncode/loom/actions/workflows/test.yml)

loom is a set of skills for AI coding agents that keeps a project's goal, plans, knowledge and history as
documents. It is made for one person who may not be a developer: say what you want, let the agent do the
work, and follow it on GitHub. loom adds no script, hook or check of its own to your project; one
read-only script that checks the documents stays inside the installed skills.

**Status: experimental alpha.** The author is testing it, anything may change without notice, and nothing is
released. It has been tried in Claude Code. Support for the other agents follows their documentation and has
not been run with a model.

## Install

You need an AI agent such as Claude Code, Codex or Kiro, [Git](https://git-scm.com), and
[Node](https://nodejs.org) 22.20 or later. A GitHub account is optional.

Run this once to install every skill for your own user:

```bash
npx skills@1.10.0 add nakorncode/loom -g -a claude-code codex kiro-cli --skill '*' -y
```

Name only the agents you use after `-a`. To update later:

```bash
npx skills update -g
```

## Start

Open your agent in the folder of your project and run:

```text
/loom-init
```

It asks which language to talk to you in and where to keep the project on GitHub, then sets the folder up.
After that:

```text
/loom-goal
/loom-plan
/loom-autopilot P1 P2
/loom-confirm
```

To get one thing done, say it, or run `/loom-do <what you want>`. To talk a large or unclear piece of work
through first, run `/loom-interview`. Every reply ends with a menu of next actions: answer with its letter.

Codex writes skill names as `$name`, and OpenCode writes them as `@name`.

## Skills

| Skill | Job | Starts |
|---|---|---|
| `loom-init` | Sets a folder up, or refreshes its instructions | you |
| `loom-github` | Installs the GitHub tool, guides the sign-in, creates or links a repository | you or the agent |
| `loom-goal` | Says what the project is for | you or the agent |
| `loom-tools` | Chooses the tools and keeps notes on how to use them | you or the agent |
| `loom-skill-creator` | Turns a repeated way of working into a skill of your project | you or the agent |
| `loom-plan` | Keeps the plan | you or the agent |
| `loom-interview` | Asks you until a large or unclear piece of work is settled | you or the agent |
| `loom-do` | Does a piece of work from start to finish | you or the agent |
| `loom-autopilot` | Runs several plan rows while you are away | you |
| `loom-confirm` | Shows the choices made for you; keep, change or undo them | you |
| `loom-spec` | Writes the plan of one large piece of work for you to read first | you |
| `loom-review` | Checks finished work and fixes it | you or the agent |
| `loom-audit` | Finds documents that no longer match what was built, and puts them right | you or the agent |
| `loom-improve` | Improves the structure and quality of a codebase, or one area of it | you |
| `loom-research` | Looks facts up and keeps them | you or the agent |
| `loom-handoff` | Passes work to another session | you or the agent |
| `loom-next` | Says what to do next | you or the agent |

"You" means that the agent does not start it by itself. Some agents may ignore that setting.

## What your project gets

```text
project/
├── AGENTS.md          points to docs/LOOM.md
├── CLAUDE.md          points to AGENTS.md and docs/LOOM.md
└── docs/
    ├── LOOM.md        how the agent works here
    ├── GOAL.md
    ├── PLAN.md
    ├── IDEAS.md      what you thought of, used or not
    ├── ideas/         detail of the bigger ideas
    ├── CHOICES.md    choices waiting for you
    ├── GLOSSARY.md
    ├── work/          one file for each large piece of work
    ├── decisions/
    ├── research/
    ├── tools/
    └── handoff/       temporary, never uploaded
```

A skill you make for one project lives in `.agents/skills/`, with a short pointer in `.claude/skills/` (and
in `.kiro/skills/` when the project uses Kiro).

A file appears only when the work needs it.

## How work goes

- **Small work** gets a task list, is checked, committed and uploaded. No extra document.
- Work of any size is compared with your goal and decisions before it closes, and what it made untrue is
  corrected with it. Each commit says why you wanted the change.
- **Large work** gets one file in `docs/work/`, its own branch and its own Git worktree. Each task is
  reviewed, then the whole, and the branch is merged.
- **Other sessions** are left alone: when the project folder holds unfinished work, small work moves to a
  worktree too.
- The agent commits and uploads **without asking**. It does not force-push, does not commit secrets and does
  not make a repository public unless you choose it. Undo anything with a revert.
- A choice the agent had to make for you, and was not sure of, is written in `docs/CHOICES.md` until you
  answer it with `/loom-confirm`.

These are instructions to a model, not a lock: nothing forces the agent to follow them. The script reports
problems when the agent runs it, and blocks nothing.

## Coming from the earlier layout

Projects set up before this layout kept copies of the skills inside the project. Remove the old personal
skill, install as above, and run `/loom-init` in the project; it offers to move the old documents.

```bash
npx skills@1.10.0 remove loom-update -g -y
```

## Working on loom

Skill sources are in `skills/`. To try them from a clone in Claude Code, remove the installed copies, then
link the clone into `~/.claude/skills/`:

```bash
node scripts/link-skills.mjs
```

Check a change with:

```bash
node --test tests/*.test.mjs
```

Design choices are recorded in `docs/decisions/`, and changes in [CHANGELOG.md](CHANGELOG.md).

## Credits

`loom-interview`, `loom-spec`, `loom-do`, `loom-research`, `loom-handoff` and `loom-review` are adapted from
[mattpocock/skills](https://github.com/mattpocock/skills) by Matt Pocock, under the MIT licence. Each adapted
file keeps the line "Adapted from mattpocock/skills (MIT)."

`loom-improve` is written for loom from methods of several MIT-licensed skill collections, named in
`skills/loom-improve/LICENSE.md`.

Skills are installed with [vercel-labs/skills](https://github.com/vercel-labs/skills).

## Licence

[MIT](LICENSE)
