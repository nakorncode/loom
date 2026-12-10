---
id: 20261210-0735-guided-flow-and-setup-skills
status: active
created: 2026-12-10T07:35:00+07:00
kind: feature
---

# loom shows where you are, what to run next, and how to start a new repository

## Problem

A user can read which skills exist, but not which path fits their situation. The guide names one command
and says nothing about the steps after it or where the path ends. Outside a skill, a session gives no
direction at all.

A new repository has no step that records what it is for or which stack it uses, so an agent starts work
without knowing the goal.

## Decisions

| # | Decision | Why | Source |
|---|---|---|---|
| D1 | A response in a loom repository ends with a lettered next-actions menu that carries the commands. | Every contributor gets the same direction. | `20261210-0735-lettered-next-actions-menu` |
| D2 | Two one-time skills are added, `loom-setup-vision` and `loom-setup-stack`. | The goal and the stack are settled before real work. | User, 2026-12-10: use these two names |
| D3 | `loom-init` keeps its name. | It is run again for updates, so it is not a one-time skill. | `20261210-0735-setup-prefix-means-run-once` |
| D4 | The README and the guide name four paths: setup (init, vision, stack, roadmap), unattended (roadmap, autopilot, review-proposed), attended (interview, implement) and small (implement alone). `loom-spec` is an optional step for reading a spec before work. | These are the paths the skills already support. | User, 2026-12-10: all that was recommended |
| D5 | The guide answers with four lines, Path, Now, Next and Ends, then the menu. Ends comes from the finish mode. | The user sees the current step and how far the path goes. | User, 2026-12-10: the router explains the steps |
| D6 | The guide recommends a setup skill only for a repository with no source code. A repository with code may get them as an alternative. | A running project is not pushed back to setup. | assistant |
| D7 | The vision is one file, `docs/VISION.md`, with the goal, the users, the kind of project, what is in and out of scope, and constraints. The loom block says to read it when it exists. | An agent learns the goal in any session. | assistant |
| D8 | The vision skill asks its questions in one round, with a proposal for each, and writes only after the answers. When the file exists it changes only what the user asks. | It is a one-time step, and the goal is the owner's to set. | assistant |
| D9 | The stack skill needs a vision first. For a repository with code it records the stack in use and proposes no change. For a new one it checks facts with `loom-research`, offers two or three options, recommends one and waits for the owner's choice. | A stack is costly to change, so the owner chooses it. | assistant |
| D10 | Options are ranked by fit to the goal and constraints, then the owner's experience, then how well the current model knows the stack, which the skill labels as its own estimate. | A model's familiarity helps but does not show the stack is right. | User, 2026-12-10: what the model is good at or recommends; order by assistant |
| D11 | The chosen stack is a decision record whose file name ends in `-stack`. The skill creates no application code. | The guide can tell the step is done, and scaffolding belongs to the first work item. | assistant |
| D12 | Each setup skill commits the files it wrote, names the paths instead when other changes are staged, and never pushes. | The same rule as `loom-init`. | assistant |

Withdrawn: renaming `loom-init` to `loom-setup-init` or `loom-setup-repo`; a script that picks the path;
writing the vision into the instruction file.

## Acceptance

- [ ] The loom block, version 11, states the menu rule of the decision and says to read `docs/VISION.md`
  when it exists, and this repository's instruction file carries that block.
- [ ] Every skill's ending asks for the lettered menu, and no skill still asks for the old unlettered form.
- [ ] `loom-guide` prints Path, Now, Next and Ends, recommends `loom-setup-vision` or `loom-setup-stack`
  for a new repository missing that step, and changes nothing.
- [ ] `loom-setup-vision` and `loom-setup-stack` exist and follow D7 to D12.
- [ ] After a first setup `loom-init` recommends `loom-setup-vision`, and both its install commands name
  every skill except `loom-init`, checked by a test.
- [ ] The README shows the four paths of D4 and lists both new skills.
- [ ] `node --test tests/*.test.mjs` passes after the copies are synced.
- [ ] A person runs the setup path once in an empty repository.

## Out of scope

- Renaming any existing skill.
- Creating application code, build files or CI in a target repository.
- Trying the menu in a harness other than Claude Code.

## Technical shape

All behaviour is Markdown in skill files and templates. The two new skills are folders of the pack, marked
internal like every skill but `loom-init`; the vision skill carries a template for its file, and the stack
skill uses the decision template of the spec skill. The only test added is structural: the install commands
against the skill folders. The work is not small: it was sized for a lead that writes the text itself.

## Registration points

- README skill table and paths: task 03.
- Install lines of `loom-init`: task 03.
- Managed block of the instruction file and its template: task 03.
- Copies and lock file from the sync: task 03.
- CHANGELOG: task 03.
- GLOSSARY.md, terms vision and next-actions menu: task 03.
- Tests that name skills: task 03.

## Risks and unverified facts

- Not verified that a bare letter reply runs the skill in every harness. The command beside it is the
  fallback.
- A user whose own instructions also ask for a menu may see theirs win in some harnesses.
- A menu on every response adds a little output to every session.

## Provenance

- `20261210-0735-lettered-next-actions-menu`
- `20261210-0735-setup-prefix-means-run-once`
- `20261208-2045-consent-for-loom-block-change`
- `20261209-0951-test-command-and-ci`
