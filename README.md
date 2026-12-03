# loom

A small spec-driven workflow skill pack for coding agents. It gives a repository fixed-format
documents, a full decision history, and the same skills for every contributor, whichever agent
harness they use.

**Status: early release. Tried by running it in Claude Code; Codex and OpenCode support follows
their documentation and has not been exercised with a model yet.**

## Why

When several people work on one repository, each driving a different agent, files appear and change
that nobody asked for, and the reasons behind a change are lost with the chat that produced it. loom
fixes where evidence lives, what shape it has, and what proves a task is done.

## Install

You need Git, Node 22.20 or later and network access.

1. Install `loom-init`, the only skill the pack lists, for your own agent:

```bash
npx skills@1.10.0 add nakorncode/loom -g
```

2. Open a git repository with your agent and run `loom-init`. It asks two questions, then installs
   the other skills, a document validator and the shared instructions into that repository. The commit
   check is on by default; a CI job for GitHub or GitLab is opt-in.
3. Commit the result. Contributors who clone the repository get the skills with no setup. Each clone
   enables the commit check once:

```bash
git config core.hooksPath .loom/hooks
```

## What is checked

The validator judges only loom's own documents: `docs/work/`, `docs/decisions/`, `docs/research/`,
`docs/handoff/` and `docs/ROADMAP.md`. It checks file names, frontmatter, status values, superseded
links, the decision index, the roadmap, evidence on finished tasks and a passing review on finished
work, and that copies of repository skills have not drifted. Every other file in your repository is
left alone. A file inside those folders that predates loom is listed in `.loom/allow` at setup.

CI is off unless you ask for it. The same check runs in any CI with Git and Node:
`node .loom/validate.mjs check`. The GitHub and GitLab jobs setup can write have not been tried on
those services in their current shape.

## Skills

| Skill | Job |
|---|---|
| `loom-init` | Sets up a repository; the only skill listed when installing the pack |
| `loom-roadmap` | Optional notebook of plans; starts one item at a time |
| `loom-interview` | Interviews you until the open decisions are settled |
| `loom-spec` | Turns settled decisions into a spec and its tasks |
| `loom-implement` | Works one task at a time, with one commit per task |
| `loom-spec-and-implement` | Writes the spec and does the work in one run |
| `loom-research` | Investigates one question against primary sources |
| `loom-handoff` | Records a session so another one can continue it |
| `loom-equip` | Manages the skills a repository shares with its contributors |

loom targets Claude Code, Codex and OpenCode.

## The flow

Settle a piece of work with `loom-interview`, then either run
`loom-spec-and-implement`, or `loom-spec` followed by `loom-implement`. Each skill ends by
recommending the next command to type. A run stops only for an undecided question, a blocked task,
work outside a task's paths, and before anything is pushed.

The roadmap is optional: a notebook of what may come next, including what will not be done and why,
kept in `docs/ROADMAP.md`. Its status column follows the work items; refresh it with
`node .loom/validate.mjs roadmap`. This repository's own is [docs/ROADMAP.md](docs/ROADMAP.md).

## Developing loom

The skill sources are in `skills/`. This repository also uses them, through copies in `.agents/skills`
and `.claude/skills`. After editing a source, refresh the copies, the lock file and the validator:

```bash
node scripts/sync-skills.mjs
```

Then run the tests:

```bash
node --test tests/*.test.mjs
```

## Design

The spec for loom is the first work item of this repository:
[docs/work/20261203-0801-build-loom/spec.md](docs/work/20261203-0801-build-loom/spec.md).

## Credits

Parts are adapted from [mattpocock/skills](https://github.com/mattpocock/skills) (MIT).

## Licence

[MIT](LICENSE)
