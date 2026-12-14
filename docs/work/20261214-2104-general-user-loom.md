---
status: done
created: 2026-12-14T21:04:00+07:00
---

# loom for one owner who is not a developer

## Problem

loom assumes a developer team: skills copied into each repository, four finish modes, document formats
heavy enough that renaming two column headers produced a spec and a report of about a hundred lines, and
choices made for the owner scattered over many files where nobody reads them.

## Decisions

| # | Decision | Why |
|---|---|---|
| D1 | All skills are installed globally with the `skills` CLI. No project holds a copy. | One owner; copies in a repository are hard to manage. |
| D2 | Fourteen skills: init, github, goal, tools, plan, interview, do, autopilot, confirm, spec, review, research, handoff, next, all prefixed `loom-`. | Plain names for a general user. |
| D3 | A project holds `docs/LOOM.md`; `AGENTS.md` and `CLAUDE.md` only point at it. | Keeps the root clean and guides sessions that invoke no skill. |
| D4 | The primary chat language is asked at setup. Files are always English. | Models write English documents better. |
| D5 | loom commits and pushes without asking. No finish mode. GitHub is set up at init, private by default, and is optional. | The owner tracks work on GitHub and decides little. |
| D6 | Small work writes no work item. Large work writes one file, `docs/work/<id>.md`. The model judges the size. | Documents in proportion to the work. |
| D7 | Choices made for the owner go to `docs/PROPOSED.md` until answered. | One place to read. |
| D8 | `loom-do` holds the only workflow; `loom-autopilot` runs it over plan rows without asking. | One workflow to maintain. |
| D9 | Large work is reviewed after each task and once as a whole. | The owner asked for repeated review. |
| D10 | No migration code for old projects. | loom is unreleased and the owner is its only user. |

## Done when

- [x] `skills/` holds the fourteen skills of D2 and no other.
- [x] No skill carries `metadata.internal`, and no copy of a skill is committed in this repository.
- [x] `loom-init` writes `docs/LOOM.md` from a template that holds language, skill routing, git rules,
      documents and an English next-actions rule.
- [x] No skill names a finish mode, a removed skill, `VISION.md` or `ROADMAP.md`.
- [x] `loom-do` describes the small and the large path, both with a task list, commit and push.
- [x] `node --test tests/*.test.mjs` passes.
- [x] README, `AGENTS.md` and the decisions in force describe the same loom.

## Tasks

- [x] T1 Record the decisions. Files: `docs/decisions/`.
- [x] T2 Rename and remove skills, drop repository copies and the sync script, link every skill.
      Files: `skills/`, `.agents/`, `.claude/`, `skills-lock.json`, `scripts/`.
- [x] T3 `loom-init`, `loom-github` and the LOOM.md template.
- [x] T4 `loom-do`, `loom-autopilot`, `loom-review`, `loom-spec` and the work file template.
- [x] T5 `docs/PROPOSED.md` and `loom-confirm`.
- [x] T6 `loom-goal`, `loom-tools`, `loom-plan`, `loom-interview`, `loom-research`, `loom-handoff`,
      `loom-next`.
- [x] T7 Tests, README, `AGENTS.md`, this repository's own loom documents.

## Result

loom now serves one owner: fourteen skills installed once for the user, a project that holds only its
documents, work that commits and pushes by itself, and open choices collected in one file.

To try it: install with the command in the README, open an empty folder and run `/loom-init`.

- The fourteen skills and no other: ran, the test suite.
- No hidden skill and no committed copy: ran, the test suite and a global install into a throwaway home.
- `loom-init` writes `docs/LOOM.md` from the template: read.
- No finish mode, removed skill or old file name in a skill: ran, the skill-name test and a search of `skills/`.
- `loom-do` small and large paths: read.
- `node --test tests/*.test.mjs` passes: ran.
- README, `AGENTS.md` and the decisions agree: read, by review.

Left for the owner: no skill has been run with a model in a real project yet (plan rows R35 and R51), and the
owner's older projects are not moved (R50).

Commits: `git log 6c595fb^..` up to the commit that closes this file.

