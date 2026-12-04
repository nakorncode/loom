# loom

[![test](https://github.com/nakorncode/loom/actions/workflows/test.yml/badge.svg)](https://github.com/nakorncode/loom/actions/workflows/test.yml)
[![npm](https://img.shields.io/npm/v/@nakorncode/loom.svg)](https://www.npmjs.com/package/@nakorncode/loom)

loom is a small spec-driven workflow for coding agents. It gives a repository fixed-format
documents and a full decision history, and the same skills for every contributor, whichever agent
they use.

**Status: early release.** It has been tried in Claude Code. Codex, OpenCode and Kiro support follows
their documentation and has not yet been run with a model.

## Why

When several people work on one repository, each with a different agent, files appear that nobody
asked for. The reasons behind a change are lost with the chat that made it. loom gives each kind of
record a fixed place and shape, and states what proves a task is done.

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

With loom, plans and decisions have fixed places. This is the layout with Claude Code, Codex and
OpenCode selected:

```text
repo/
├── AGENTS.md
├── CLAUDE.md
├── GLOSSARY.md
├── skills-lock.json
├── .loom/
├── .agents/skills/
├── .claude/skills/
└── docs/
    ├── ROADMAP.md
    ├── work/
    │   └── <id>/
    │       ├── interview.md
    │       ├── spec.md
    │       ├── tasks/
    │       │   └── NN-slug.md
    │       └── review.md
    ├── decisions/
    │   └── INDEX.md
    ├── research/
    └── handoff/
```

Setup creates the empty document folders, and documents appear only when a piece of work needs them. loom never moves or deletes files that a
repository already has.

## Install

You need Git, Node 22.20 or later, and network access.

1. Install `loom-init`, the only skill the pack lists, for your own agent:

```bash
npx skills@1.10.0 add nakorncode/loom -g
```

2. Open a git repository with your agent and run `loom-init`. It asks four questions, then adds
   the other skills, a document checker and the shared instructions, and commits them as
   `chore: set up loom`. With other changes already staged it commits nothing and names the paths. The
   commit check is on by default. A CI job for GitHub or GitLab is optional.
3. Share that commit. Everyone who clones the repository gets the skills with no setup. Each clone
   turns on the commit check once:

```bash
git config core.hooksPath .loom/hooks
```

## First run

Settle one change, then build it. In Claude Code, the shortest path is:

```text
/loom-init
/loom-interview
/loom-spec-and-implement <id>
```

- `/loom-init` runs once per repository.
- `/loom-interview` settles the open decisions for one change.
- `/loom-spec-and-implement <id>` writes the spec and does the work in one run. The alternative is
  `/loom-spec`, then `/loom-implement <id>`.

Codex writes skill names as `$name`, and OpenCode writes them as `@name`. In Kiro, ask for the skill by
its name.

Each skill ends by recommending the next command to type. A run stops and asks you when:

- a question is undecided, or a task is blocked;
- a claimed task may be your own, or a change falls outside a task's paths;
- a path that must change already has uncommitted changes you did not make;
- a merge is not safe, or before anything is pushed or a pull request is opened. The one exception is
  the `commit-branch-merge-push` mode below, which pushes the default branch without asking.

### How finished work ends

Setup saves the choice as `finish` in `.loom/config.json`:

- `do-nothing`: the finished code stays uncommitted in the work item's worktree, so you can look at
  it before any commit.
- `commit-branch` (the default): the work is committed on its branch for a person to merge. loom
  asks before pushing or opening a pull request.
- `commit-branch-merge`: after a passing review, the work branch is fast-forwarded into the default
  branch and deleted, without asking. Conflicts that do not overlap are resolved, then the checker and
  each task's verify command run. Any other conflict or a failed check stops the run and asks. Nothing
  is pushed.
- `commit-branch-merge-push`: as `commit-branch-merge`, and then the default branch is pushed without
  asking. The run stops with the reason when there is no remote, the default branch holds commits that
  were never pushed, a check fails or a conflict remains.

Saying otherwise in a run changes it for that run.

### The roadmap is optional

The roadmap is a notebook of what may come next, including what will not be done and why. It lives
in `docs/ROADMAP.md`. This repository's roadmap is [docs/ROADMAP.md](docs/ROADMAP.md). Refresh its
status column with `node .loom/validate.mjs roadmap`.

## Skills

| Skill | Job |
|---|---|
| `loom-init` | Sets up a repository; the only skill listed when installing the pack |
| `loom-roadmap` | Optional notebook of plans; starts one item at a time |
| `loom-interview` | Interviews you until the open decisions are settled |
| `loom-spec` | Turns settled decisions into a spec and its tasks |
| `loom-implement` | Works one task at a time, with one commit per task |
| `loom-review` | Reviews finished work against the standards and the spec, and fixes what the spec covers |
| `loom-spec-and-implement` | Writes the spec and does the work in one run |
| `loom-research` | Investigates one question against primary sources |
| `loom-handoff` | Records a session so another one can continue it |
| `loom-equip` | Manages the skills a repository shares with its contributors |

loom targets Claude Code, Codex, OpenCode and Kiro.

### What is checked

The checker reads only loom's own documents: `docs/work/`, `docs/decisions/`, `docs/research/`,
`docs/handoff/` and `docs/ROADMAP.md`. It checks file names, frontmatter, status values, links to
superseded decisions, the roadmap, evidence on finished tasks, passing reviews on finished work, and
whether copies of repository skills still match their sources. Every other file is left alone. A
file already inside those folders is listed in `.loom/allow` at setup.

CI is off unless you ask for it. Any CI with Git and Node can run the same check:
`node .loom/validate.mjs check`. The GitHub and GitLab jobs that setup can write have not been tried
on those services in their current form.

## Contributing

Changes are welcome as issues and pull requests. The skill sources are in `skills/`. Never edit the
copies in `.agents/skills` and `.claude/skills` by hand. After changing a source, refresh the
copies, the lock file and the checker:

```bash
node scripts/sync-skills.mjs
```

Then run the tests:

```bash
node --test tests/*.test.mjs
```

The design spec for loom is this repository's first work item:
[docs/work/20261203-0801-build-loom/spec.md](docs/work/20261203-0801-build-loom/spec.md).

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
