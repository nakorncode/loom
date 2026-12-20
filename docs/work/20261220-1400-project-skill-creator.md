---
status: done
created: 2026-12-20T14:00:00+07:00
---

# The owner can turn a way of working into a skill of one project

## Problem

The owner wants loom to create skills as Anthropic's `skill-creator` does, but only inside the project that
needs them, never in the global skill folders. Today no loom skill does this.

## Facts

See `docs/research/20261220-1400-project-skill-folders.md`: one folder does not serve every harness, a
personal skill outranks a project skill of the same name in Claude Code, and `skill-creator` needs Python,
sub-agents and the `claude` CLI.

## Decisions

| # | Decision | Why |
|---|---|---|
| D1 | A new loom skill creates project skills | One way that works in every harness (owner: "Q1=A") |
| D2 | The real skill lives in `.agents/skills/<name>/`; a short pointer goes in `.claude/skills/<name>/`, and in `.kiro/skills/<name>/` when the project has `.kiro/` | One copy of the content, no symlinks (owner: "Q2=A") |
| D3 | A new skill is tried once on a real task by an agent without the context, and the owner sees the result; without sub-agents the owner tries it | Evidence at a low usage cost (owner: "Q3=B") |
| D4 | The owner asks, or loom suggests at the end of work that repeats the same steps; nothing is created without a yes | Helps an owner who does not know about skills, and keeps them in control (owner: "Q4=A") |
| D5 | A project skill may carry a small script when steps must be exact; the owner is told what it does, and it runs once before it is saved | Repeated work needs exactness (owner: "Q5=B") |
| D6 | The skill is named `loom-skill-creator` | The clearest name (owner: "Q6=C") |
| D7 | It creates, improves and removes project skills, and brings in no skill that someone else published | The pointer and the real skill change together, and outside instructions stay out (owner: "Q7=A") |
| D8 | When a request fits `AGENTS.md` or `docs/tools/` better than a skill, it says so with the reason, and still makes the skill if the owner insists | An owner may not know the difference (owner: "Q8=A") |

## Done when

- [x] Following the skill in a throwaway project gives a real skill in `.agents/skills/`, a pointer in
      `.claude/skills/`, and a trial by an agent without the context.
- [x] The report of `loom-do` says when to offer the skill.
- [x] `docs/LOOM.md` v:17 names `loom-skill-creator`, and `node --test tests/*.test.mjs` passes.
- [ ] The owner creates one skill in a project of their own and uses it (a person).

## Tasks

- [x] T1 The skill and its place in loom. Files: `skills/loom-skill-creator/` (`SKILL.md`,
      `templates/skill.md`, `templates/pointer.md`), `skills/loom-init/templates/loom.md` (a row, v:17),
      `docs/LOOM.md`, `README.md`, a new decision record on project skills, and
      `docs/decisions/20261214-2104-global-skills-for-one-owner.md`. Check:
      `node --test tests/*.test.mjs`.
- [x] T2 The offer. Files: `skills/loom-do/SKILL.md`, the Report section. Check:
      `node --test tests/*.test.mjs`.
- [x] T3 The trial. An agent without the context follows the skill in a throwaway git project in a temporary
      folder, and a second one uses the skill it made. Files: `skills/loom-skill-creator/`, only where the
      trial shows a gap. Check: the name, the description, both files and the commit are as the skill says.

## Result

`loom-skill-creator` creates, improves and removes a skill that belongs to one project, and `loom-do` offers
it when work repeats.

- ran: in a throwaway project, one agent made an `add-recipe` skill by following the skill, and a second added
  a recipe with it from a request in Thai
- ran: `node --test tests/*.test.mjs`, 46 passing
- read: the offer in the report of `loom-do`; no model has made it yet
- person: making and using one skill in a real project

The trial's maker had no sub-agents, so the step that tries a new skill was done by hand from outside. The
trial also translated the recipe to English, as the project's rule for files asks.

Commits: `0f0e4ba`, `28d7eec`, `589f277`, `5132a89`.
