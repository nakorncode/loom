# loom

[![test](https://github.com/nakorncode/loom/actions/workflows/test.yml/badge.svg)](https://github.com/nakorncode/loom/actions/workflows/test.yml)

A small spec-driven workflow skill pack for coding agents. It gives a repository fixed-format
documents, a full decision history, and the same skills for every contributor, whichever agent
harness they use.

**Status: early release. Tried by running it in Claude Code; Codex and OpenCode support follows
their documentation and has not been exercised with a model yet.**

## Why

When several people work on one repository, each driving a different agent, files appear and change
that nobody asked for, and the reasons behind a change are lost with the chat that produced it. loom
fixes where evidence lives, what shape it has, and what proves a task is done.

## Before and after

Before loom, a repository often collects loose files. The tree below is an illustrative example, not
a real repository:

```text
repo/
├── TODO.md
├── PLAN-v2.md
├── notes/
│   └── ideas.md
└── spec-scratch.md
```

With loom, planning and decisions have fixed places. This is the layout with Claude Code, Codex and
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

Documents appear only when a piece of work needs them. loom does not move or delete the files a
repository already has.

## Install

You need Git, Node 22.20 or later and network access.

1. Install `loom-init`, the only skill the pack lists, for your own agent:

```bash
npx skills@1.10.0 add nakorncode/loom -g
```

2. Open a git repository with your agent and run `loom-init`. It asks three questions, then installs
   the other skills, a document validator and the shared instructions into that repository. The
   commit check is on by default; a CI job for GitHub or GitLab is opt-in.
3. Commit the result. Contributors who clone the repository get the skills with no setup. Each clone
   enables the commit check once:

```bash
git config core.hooksPath .loom/hooks
```

## First run

Settle one change, then build it. In Claude Code, the shortest path through the flow is:

```text
/loom-init
/loom-interview
/loom-spec-and-implement <id>
```

Run `/loom-init` once per repository. `/loom-interview` settles the open decisions for one change.
`/loom-spec-and-implement <id>` writes the spec and does the work in one run. The alternative is
`/loom-spec` followed by `/loom-implement <id>`.

Each skill ends by recommending the next command to type. A run stops to ask you for an undecided
question, a blocked task or a claimed task that may be your own, work outside a task's paths,
uncommitted changes it did not make on those paths, a merge that is not safe, and before pushing or
opening a pull request.
Codex writes skill names as `$name` and OpenCode writes them as `@name`.

Setup also asks how finished work is handled, saved as `finish` in `.loom/config.json`. With
`branch`, the default, the work stays on its branch for a person to merge, and loom asks before
pushing or opening a pull request. With `merge`, a passing review fast-forwards the default branch
and deletes the work branch without asking; nothing is pushed, and no person checks the work before
the merge. Saying otherwise in a run changes it for that run.

The roadmap is optional. It is a notebook of what may come next, including what will not be done and
why, kept in `docs/ROADMAP.md`. This repository's own is [docs/ROADMAP.md](docs/ROADMAP.md). Refresh
its status column with `node .loom/validate.mjs roadmap`.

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

### What is checked

The validator judges only loom's own documents: `docs/work/`, `docs/decisions/`, `docs/research/`,
`docs/handoff/` and `docs/ROADMAP.md`. It checks file names, frontmatter, status values, superseded
links, the decision index, the roadmap, evidence on finished tasks, a passing review on finished
work, and that copies of repository skills have not drifted. Every other file is left alone. A file
already inside those folders is listed in `.loom/allow` at setup.

CI is off unless you ask for it. The same check runs in any CI with Git and Node:
`node .loom/validate.mjs check`. The GitHub and GitLab jobs that setup can write have not been tried
on those services in their current shape.

## Contributing

Changes are welcome through issues and pull requests. The skill sources are in `skills/`. The copies
in `.agents/skills` and `.claude/skills` are never edited by hand. After changing a source, refresh
the copies, the lock file and the validator:

```bash
node scripts/sync-skills.mjs
```

Then run the tests:

```bash
node --test tests/*.test.mjs
```

The design spec for loom is the first work item of this repository:
[docs/work/20261203-0801-build-loom/spec.md](docs/work/20261203-0801-build-loom/spec.md).

## Credits

Parts of loom are adapted from the
[mattpocock/skills](https://github.com/mattpocock/skills) repository by Matt Pocock, under the
MIT licence. The adapted skills are `loom-interview`, `loom-spec`, `loom-implement`,
`loom-research` and `loom-handoff`. Each adapted file keeps the line
"Adapted from mattpocock/skills (MIT)."

Also looked at while designing loom, with no material taken as adapted:
[OpenSpec](https://github.com/Fission-AI/OpenSpec), [spec-kit](https://github.com/github/spec-kit),
[BMAD-METHOD](https://github.com/bmad-code-org/BMAD-METHOD) and
[microsoft/apm](https://github.com/microsoft/apm).

loom is installed with [vercel-labs/skills](https://github.com/vercel-labs/skills).

## Licence

[MIT](LICENSE)
