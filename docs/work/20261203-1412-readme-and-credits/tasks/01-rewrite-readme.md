---
id: 01
status: done
blocked_by: []
owns: [README.md]
verify: node -e "const s=require('fs').readFileSync('README.md','utf8');for(const t of ['## Why','## Before and after','## Install','## First run','## Skills','## Contributing','## Credits','## Licence','actions/workflows/test.yml/badge.svg','Matt Pocock'])if(!s.includes(t))throw new Error('missing '+t);console.log('readme ok')"
---

# Rewrite the README as a quick start

## Goal

A newcomer can see what loom changes, install it, do a first run and see whom it credits.

## Acceptance

- [x] Sections appear in this order: Why, Before and after, Install, First run, Skills, Contributing,
      Credits, Licence. The title and the status note stay at the top.
- [x] The skill table lists all nine skills.
- [x] Before and after is two short text folder trees in code blocks.
- [x] Credits name Matt Pocock, link mattpocock/skills, state MIT, list `loom-interview`,
      `loom-spec`, `loom-implement`, `loom-research` and `loom-handoff` as adapted, and name surveyed
      tools on a separate line.
- [x] One badge for the test workflow sits under the title.
- [x] The install command, Node 22.20 or later and the note that Codex and OpenCode are untried with a
      model are kept.
- [x] Every relative link resolves.

## Notes

- Keep it a quick start. English only, plain wording, no marketing filler, no emoji. Wrap prose at
  about 100 columns. Do not claim anything the current README or the skill sources do not support.
- Badge: `https://github.com/nakorncode/loom/actions/workflows/test.yml/badge.svg`, linking to the
  same workflow page without `/badge.svg`.
- Why: keep the substance of the current section.
- Before tree: an illustrative repository with stray files such as a root to-do file, a versioned
  plan file, a notes folder and a scratch spec. Label it as an example.
- After tree: `AGENTS.md`, `CLAUDE.md`, `GLOSSARY.md`, `.loom/`, `.agents/skills/`,
  `.claude/skills/`, and under `docs/`: `ROADMAP.md`, `work/<id>/` with `interview.md`, `spec.md`,
  `tasks/NN-slug.md`, `review.md`, plus `decisions/`, `research/`, `handoff/`. Say that documents
  appear only when a piece of work needs them, and that other files in the repository are left alone.
- Install: keep the current three steps.
- First run, in Claude Code notation: `/loom-init`, then `/loom-interview` for one change, then
  `/loom-spec-and-implement <id>` (or `/loom-spec` followed by `/loom-implement`). Say that each
  skill ends by recommending the next command, and when a run stops to ask: an undecided question, a
  blocked task, work outside a task's paths, and before anything is pushed. Say Codex writes
  `$name` and OpenCode `@name`.
- Skills: keep the current table and the line naming the three harnesses.
- Keep a short subsection under Skills or First run covering what is checked (loom's own documents
  only, the commit check on by default, CI opt-in, the CI jobs untried in their current shape,
  `node .loom/validate.mjs check`) and the optional roadmap with its link to `docs/ROADMAP.md`.
- Contributing: say changes are welcome through issues and pull requests; skill sources are in
  `skills/` and the copies are never edited; run `node scripts/sync-skills.mjs` after a change and
  `node --test tests/*.test.mjs`; link the design spec
  `docs/work/20261203-0801-build-loom/spec.md`.
- Credits: parts are adapted from https://github.com/mattpocock/skills by Matt Pocock, MIT. Also
  looked at while designing loom, with no material taken as adapted:
  https://github.com/Fission-AI/OpenSpec, https://github.com/github/spec-kit,
  https://github.com/microsoft/apm. loom is installed with https://github.com/vercel-labs/skills.
- Licence: keep the link to `LICENSE`.

## Evidence

```
$ node -e "const s=require('fs').readFileSync('README.md','utf8');for(const t of ['## Why','## Before and after','## Install','## First run','## Skills','## Contributing','## Credits','## Licence','actions/workflows/test.yml/badge.svg','Matt Pocock'])if(!s.includes(t))throw new Error('missing '+t);console.log('readme ok')"
readme ok
exit 0
```
