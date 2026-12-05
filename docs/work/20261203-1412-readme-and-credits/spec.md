---
id: 20261203-1412-readme-and-credits
status: done
created: 2026-12-03T14:12:43+07:00
kind: feature
---

# A quick-start README with clear credits

## Problem

The repository is about to become public. A newcomer finds no picture of what loom changes in a
repository, no first run to follow after installing, and no short answer on how to take part.

The credit for adapted work is a single line that names neither its author nor which skills it
covers.

## Decisions

| # | Decision | Why | Source |
|---|---|---|---|
| D1 | The README is a quick start: what and why, install, a first run, the skill table and credits. Detail stays in linked documents. | A newcomer installs fast, and the planned landing page carries the longer pitch. | interview round 1, Q1 |
| D2 | Two short text folder trees show a repository before and after loom. | They render on the hosting site with no image to maintain. | interview round 1, Q2 |
| D3 | Credits name Matt Pocock and the mattpocock/skills repository under MIT, list the five adapted loom skills, and name surveyed tools on a separate line. | Credit is specific and states only what the repository records. | interview round 1, Q3 |
| D4 | The README is English only. | One document stays correct for everyone. | interview round 1, Q4 |
| D5 | The README has a short Contributing section and one badge for the test workflow. | Enough for a first release. | interview round 1, Q5 |
| D6 | The first run is: run loom-init, settle one change with loom-interview, then run loom-spec-and-implement. | It is the shortest path that shows the whole flow. | reviewed by the user, 2026-12-05 |
| D7 | The notes on what is checked and on the roadmap stay in short form, and the link to the design spec moves under Contributing. | A quick start still has to say what setup will enforce. | reviewed by the user, 2026-12-05 |
| D8 | The surveyed tools named are OpenSpec, spec-kit, BMAD-METHOD, microsoft/apm and vercel-labs/skills. | They are the tools the repository records as looked at. | reviewed by the user, 2026-12-05 |
| D9 | The badge points at the future public repository and shows nothing until it is published. | Publishing follows this work and owns no second edit for the badge. | reviewed by the user, 2026-12-05 |

Withdrawn: a long showcase README; an image or diagram; a single credit line; a Thai README; a
separate contributing file and issue templates.

## Acceptance

- [x] The README has sections for the reason to use loom, before and after, install, a first run, the
      skills, contributing, credits and licence, and its skill table lists all nine skills.
- [x] Before and after is shown as two text folder trees whose after tree matches the document layout
      loom checks.
- [x] Credits name Matt Pocock, link mattpocock/skills, state MIT, list the interview, spec,
      implement, research and handoff skills as adapted, and name surveyed tools separately.
- [x] One badge shows the test workflow.
- [x] The install command, the Node requirement and the note that Codex and OpenCode are untried with a
      model are still stated.
- [x] Every relative link in the README resolves to a file in the repository.
- [x] `node --test tests/*.test.mjs` and `node .loom/validate.mjs check` pass.

## Out of scope

- A Thai README, a contributing file, issue templates and images.
- A link to the landing page, which does not exist yet.
- Naming the upstream skill behind each adapted skill.
- Publishing the repository.

## Technical shape

One document changes. A single check reads it for the required sections, the badge and the credit
names; the rest of the acceptance list is checked by reading in the review.

## Risks and unverified facts

- Installing from the hosting site as the README states is unproven until the repository is public;
  the publish task of the build work item settles it.

## Provenance

- Interview: `interview.md` in this work item.
