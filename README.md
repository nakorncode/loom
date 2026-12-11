# loom

[![test](https://github.com/nakorncode/loom/actions/workflows/test.yml/badge.svg)](https://github.com/nakorncode/loom/actions/workflows/test.yml)

loom is a small spec-driven workflow for coding agents. It gives a repository fixed-format
documents and a full decision history, and the same skills for every contributor, whichever agent
they use. It is Markdown only: no script, hook or CI check is installed into your repository.

**Status: experimental alpha.** The author is testing it on their own machine, anything may change
without notice, and nothing is released or published. It has been tried in Claude Code. Support for the
other harnesses follows their documentation and has not yet been run with a model.

## Why

When several people work on one repository, each with a different agent, files appear that nobody
asked for. The reasons behind a change are lost with the chat that made it. loom gives each kind of
record a fixed place and shape, and the agent follows the instructions of the skills; you set the
bounds in your repository's instruction file and fix a mistake with Git.

## Before and after

Before loom, a repository often collects loose files. This tree is an example, not a real
repository:

```text
repo/
├── TODO.md
├── PLAN-v2.md
├── notes/
│   └── ideas.md
└── spec-scratch.md
```

With loom, plans and decisions have fixed places. This is the layout with Claude Code and Agents
selected:

```text
repo/
├── AGENTS.md
├── CLAUDE.md
├── GLOSSARY.md
├── skills-lock.json
├── .agents/skills/
├── .claude/skills/
└── docs/
    ├── VISION.md
    ├── ROADMAP.md
    ├── RELEASE.md
    ├── work/
    │   └── <id>/
    │       ├── interview.md
    │       ├── spec.md
    │       ├── tasks/
    │       │   └── NN-slug.md
    │       ├── review.md
    │       ├── questions.md
    │       └── report.md
    ├── decisions/
    ├── research/
    └── handoff/
```

Setup creates the empty document folders, and documents appear only when a piece of work needs them.
loom never moves or deletes files that a repository already has.

## Install

You need Git, and Node 22.20 or later with network access on the machine that installs the skills.
The repository itself, and every contributor, needs no Node.

1. Install `loom-init` and `loom-update`, the two skills the pack lists, for your own agent:

```bash
npx skills@1.10.0 add nakorncode/loom -g
```

2. Open a git repository with your agent and run `loom-init`. It asks two questions (how finished
   work ends, and which harnesses you use), installs the other skills as copies with the skills CLI,
   writes the loom block into `AGENTS.md`, and commits them as `chore: set up loom`. With other
   changes already staged it commits nothing and names the paths.
3. Share that commit. Everyone who clones the repository gets the skills with no setup.

The install command and setup both take the skills from the default branch. Changes are listed in
[CHANGELOG.md](CHANGELOG.md).

Name the command that checks a change in your repository (for example its test command) in your
`AGENTS.md`. loom runs no check of its own, and the review step runs that command.

## Update

The copies committed in the repository are the set that counts. Install only `loom-init` and `loom-update` globally, not the
whole pack: Claude Code prefers a personal skill over the repository copy of the same name, so an old
global set would stay in use. Update a repository when you start work in it.

To refresh the skills of a repository, run `loom-update` in it. It first offers to update your own two
skills, keeps the saved finish mode and harnesses without asking, and commits as `chore: update loom`; name
a setting to change it. A skill you edited in the repository is overwritten by the skills CLI:
`loom-update` warns you first, and keeps your edit when you ask. It changes nothing in a repository whose
loom block is newer than its own. `loom-init` is for first setup only. If you installed loom before
`loom-update` existed, run the install command once more.

## Try changes from a local clone

This is only for working on loom itself. While loom is an alpha, work on it from a clone and use that
clone directly, in Claude Code:

1. Remove the copies that the skills CLI installed for you:

```bash
npx skills@1.10.0 remove loom-init loom-update -g -y
```

2. In the clone, link `loom-init` and `loom-update` into `~/.claude/skills/`:

```bash
node scripts/link-skills.mjs
```

3. In a test repository, run `/loom-init`, or `/loom-update` when it has loom, and tell it to install from
   the path of the clone.

The two links point at `skills/` in the clone, so an edit or a `git pull` there applies to them at once. The
other skills are never linked, because Claude Code prefers your personal skills over a repository's copies:
run `loom-update` in a repository to give it a change. Running the script again removes links that an
earlier version made, and `--remove` undoes all of them.

## Which path to take

| Your situation | Path |
|---|---|
| A repository that is starting | `/loom-init`, `/loom-setup-vision`, `/loom-setup-stack`, `/loom-roadmap` |
| Several plans, and you want to leave | `/loom-roadmap`, `/loom-autopilot R1 R2`, then `/loom-review-proposed` for unsure choices |
| You want to settle the choices yourself | `/loom-interview`, `/loom-implement <id>` |
| A small or clear change | `/loom-implement <what you want>` |

`/loom-implement` writes the spec, reviews and closes the work, so `/loom-spec` is an extra step only when
you want to read a spec before work. The two setup skills run once. `/loom-guide` shows the path you are on,
the command to run now and where it ends. Every response in a loom repository ends with a lettered menu of
next actions: reply with the letter, or paste its command.

## First run

Settle one change, then build it. The interview is optional. An owner who stays can run, in Claude Code:

```text
/loom-init
/loom-interview
/loom-implement <id>
```

- `/loom-init` runs once per repository.
- `/loom-interview` settles the open decisions for one change. Skip it and the model settles them.
- `/loom-implement <id>` writes the spec when the work item has none, then does the work. The
  alternative is `/loom-spec`, then `/loom-implement <id>`. `/loom-guide` says which skill to run now.

An owner who leaves gives the order and waits:

```text
/loom-autopilot <a plain sentence>
```

Codex writes skill names as `$name`, and OpenCode writes them as `@name`. In Kiro, ask for the skill by
its name.

Each skill ends with that menu. Without an interview, the model settles each
open choice and marks an unsure one `proposed`, or `noted` when it binds nothing else, so the run goes on. Serious matters still stop it. A run
stops and asks you when:

- a question is undecided in a work item with an interview, or a task is blocked;
- a claimed task may be your own, or a change falls outside a task's paths;
- a path that must change already has uncommitted changes you did not make;
- a merge is not safe, or before anything is pushed or a pull request is opened.

An unattended run differs: it asks about no open choice, sets a blocked item aside and never pushes.

### Giving an order

`loom-autopilot` takes one of these, and runs it unattended:

- a plain sentence, which becomes one new roadmap row under `## Orders`;
- roadmap row ids, such as `R3 R4`;
- a work item id.

Arguments that are all row or work item ids are read as ids; anything else is one order. One order runs
under any finish mode. Several rows or ids need `commit-branch-merge`, because each is merged before the
next starts. The run never pushes: it prints the push command and the commits it would publish.

A blocked item does not end the run. Its work branch is kept unmerged, a `Set aside:` note is written in
the roadmap, and the run goes on with the rows that do not depend on it. To resume, run the same
command again when it named row or work item ids; after a plain sentence, run it with the row id the
report names, because the same sentence would add a second row. Each row continues from its stage.
Advice for keeping a run going in Claude Code, Codex, OpenCode and Kiro is in
[skills/loom-autopilot/references/long-runs.md](skills/loom-autopilot/references/long-runs.md). None of
that advice has been tried in this repository.

### Reading the result

A finished work item has a `report.md` with seven headings: Result, Try it, Checked, Unsure choices,
Undo, Needs you and Lessons. Its Checked list gives each acceptance item one label:

- `ran`: a run showed it;
- `read`: it was checked by reading only;
- `person`: a person still has to check it.

A closed work item with `proposed` decisions also has a `questions.md`, under every finish mode that
commits. Review those decisions with `/loom-review-proposed`, which reverts a work item only on your yes.

### How finished work ends

The loom block of `AGENTS.md` has one line, `Finish mode:`, chosen at setup:

- `do-nothing`: the finished code stays uncommitted on the work branch, so you can look at it before any
  commit.
- `commit-branch` (the default): the work is committed on its branch for a person to merge. loom asks
  before pushing or opening a pull request.
- `commit-branch-merge`: after a passing review, the work branch is fast-forwarded into the default
  branch and deleted, without asking. When the default branch has moved, the work branch is rebased;
  any conflict that is not plain document text stops the run and asks. Nothing is pushed.
- `commit-branch-merge-push`: the same merge as `commit-branch-merge`, then loom asks before pushing the
  default branch and pushes only on a yes. An unattended run such as `loom-autopilot` merges and prints
  the push command, and never pushes.

Saying otherwise in a run changes it for that run.

### The roadmap is optional

The roadmap is a notebook of what may come next, including what will not be done and why. It lives
in `docs/ROADMAP.md`. This repository's roadmap is [docs/ROADMAP.md](docs/ROADMAP.md). The skill that
changes a row's Work writes its Status by hand. Naming an item, as `loom-roadmap <Rn>`, writes nothing
and recommends the command to start it, such as `loom-autopilot <Rn>` or `loom-interview <Rn>`.

## Skills

| Skill | Job |
|---|---|
| `loom-init` | Sets up a repository for the first time; installed on your own machine |
| `loom-update` | Updates, repairs or reconfigures a repository that is set up; installed on your own machine |
| `loom-setup-vision` | Says what the repository is for, once, in `docs/VISION.md` |
| `loom-setup-stack` | Chooses the stack from the vision, or records the one in use or the one you are moving to, once, as a decision |
| `loom-roadmap` | Optional notebook of plans; recommends how to start one item |
| `loom-interview` | Interviews you until the open decisions are settled; optional |
| `loom-spec` | Turns settled decisions into a spec and its tasks |
| `loom-implement` | Writes the spec when there is none, then works one task at a time, with one commit per task |
| `loom-review` | Reviews finished work against the standards, a smell baseline and the spec, and fixes what the spec covers; a work item of several tasks, or one that touches auth, data, migrations or payments, gets two readers side by side |
| `loom-guide` | Shows the path you are on, the skill to run now and where the path ends; changes nothing |
| `loom-prune-roadmap` | Removes finished rows, emptied sections and finished notes from `docs/ROADMAP.md`, and keeps every open idea |
| `loom-autopilot` | Runs an order, roadmap rows or a work item unattended, for an owner who leaves |
| `loom-review-proposed` | Reviews the decisions an unattended run marked `proposed`, and reverts one on your yes |
| `loom-release` | Works out how the project releases and records it in `docs/RELEASE.md`, recommends the next version (Semantic Versioning by default, with alpha, beta and rc for a young project) and performs a release, asking before anything leaves your machine |
| `loom-research` | Investigates one question against primary sources, in a background sub-agent when the harness can |
| `loom-retro` | Re-checks the whole project against its decisions and specs and advises on large stack changes; writes research records only |
| `loom-handoff` | Records a session so another one can continue it, with a Recheck list that the next session runs before it starts |
| `loom-equip` | Manages the skills a repository shares with its contributors |

loom targets three choices at setup: Claude Code (`.claude/skills/`), Agents (`.agents/skills/`, read by
Codex, Antigravity, OpenCode, Hermes, GitHub Copilot, Gemini CLI, Kilo Code, Warp, Windsurf, Qwen Code,
Mistral Vibe and, unverified, Cursor) and Kiro (`.kiro/skills/`).

### What is not checked

loom has no checker. The skills tell the agent how to write each document, and the review reads the
result against the spec and your repository's own rules. A spec, a task, a review, a decision and a
report follow the headings of their templates and stay short (a spec of at most 2,500 words, a task
1,200, a review 1,500 and a report 1,200); these are advice, not a rule. A record that a newer one
replaces is deleted when the newer one is written. A closed work item keeps its spec and its report;
closing deletes its interview, task files and review, and git history keeps them. You may add fields of
your own to the frontmatter of your documents.

## Contributing

Changes are welcome as issues and pull requests. The skill sources are in `skills/`. Never edit the
copies in `.agents/skills` and `.claude/skills` by hand. After changing a source, refresh the copies
and the lock file:

```bash
node scripts/sync-skills.mjs
```

Then run the tests:

```bash
node --test tests/*.test.mjs
```

The changelog is written at release time from the commits since the last release, in
[CHANGELOG.md](CHANGELOG.md).

The design of loom is recorded in this repository's decisions under `docs/decisions/`.

## Credits

Parts of loom are adapted from the
[mattpocock/skills](https://github.com/mattpocock/skills) repository by Matt Pocock, under the MIT
licence. The adapted skills are `loom-interview`, `loom-spec`, `loom-implement`, `loom-research` and
`loom-handoff`. Each adapted file keeps the line "Adapted from mattpocock/skills (MIT)."

Also looked at while designing loom, with no material taken as adapted:
[OpenSpec](https://github.com/Fission-AI/OpenSpec), [spec-kit](https://github.com/github/spec-kit),
[BMAD-METHOD](https://github.com/bmad-code-org/BMAD-METHOD) and
[microsoft/apm](https://github.com/microsoft/apm).

loom is installed with [vercel-labs/skills](https://github.com/vercel-labs/skills).

## Licence

[MIT](LICENSE)
