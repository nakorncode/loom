---
id: 20261208-0925-loom-release-skill
status: active
created: 2026-12-08T09:25:00+07:00
kind: feature
---

# A new skill, loom-release, works out how a project releases and what version comes next

## Problem

loom takes a change from idea to a merged branch and stops there. The owner then has to work out alone
how this project releases (a CI job, a build on their machine, a registry, or nothing), which version
number the finished work deserves, and whether a young project should be on a pre-release at all.

Nothing records the answer, so each release is worked out again and two sessions can number or ship the
same project in different ways.

## Decisions

| # | Decision | Why | Source |
|---|---|---|---|
| D1 | The pack gains one skill, `loom-release`, installed by `loom-init` like its siblings. | It matches how every pack skill is shipped. | `20261206-0926-prefixed-pack-skills-live-in-the-repository` |
| D2 | The skill has two modes. Without a version it studies the project, writes the release guide when there is none and recommends the next version. With a version, or a plain request to release, it performs the release. | The explicit command is the go-ahead, so no approval step is needed. | `20261205-1546-recommend-commands-and-start-no-interview` |
| D3 | The release guide is `docs/RELEASE.md`. A release document the repository already has is the guide instead, and no second one is created. | One record of the method, beside the other loom documents. | assistant |
| D4 | The guide outranks the skill's defaults, and the skill rewrites it only when asked. The owner changes the scheme or the steps by editing it. | Copies of skills are overwritten on update, so a customization must live outside them. | `20261208-0925-releases-follow-the-repository-guide` |
| D5 | The default scheme is Semantic Versioning 2.0.0. A repository that already numbers consistently in another scheme keeps it. | Renumbering a released project breaks its users. | `20261208-0925-releases-follow-the-repository-guide` |
| D6 | The next version comes from the changes since the last release: breaking raises major, a feature raises minor, a fix raises patch. Below 1.0.0 a breaking change raises minor. Moving to 1.0.0 is never recommended as an automatic bump. | Standard SemVer practice; declaring stability is the owner's call. | assistant |
| D7 | A project with no stable release that shows early signs gets a pre-release recommendation: `alpha` while features and formats change, `beta` once they settle and others try it, `rc` when only fixes are expected. Within a stage the number counts up; changing stage is the owner's call. | The owner asked for young projects to start there, and a stage change is a promise to users. | user's words, 2026-12-08, and assistant |
| D8 | How to release is read from the project: CI workflows, release tools, manifests, build scripts, tags and changelog. A release tool that is already set up does its own part, and the skill does not edit by hand what the tool owns. | Projects differ, and a second method beside a working one causes double releases. | assistant |
| D9 | A release run does the local steps itself. Anything that leaves the machine (push, publish, hosted release, upload) is listed first and runs only on the user's yes. | Published versions often cannot be withdrawn. | `20261208-0925-releases-follow-the-repository-guide` |
| D10 | `loom-autopilot` and `loom-implement` never release. | A release is the owner's act. | assistant |
| D11 | Under `do-nothing` a release run leaves its edits uncommitted and creates no tag. Under the other finish modes it commits and tags on the default branch. | A release marks merged work; the finish mode still says whether loom may commit. | assistant |

Withdrawn: a release script installed by loom (it installs only Markdown); asking an interview at the
first run (the evidence in the repository settles most lines); releasing loom itself in this work item.

## Acceptance

- [ ] `skills/loom-release/SKILL.md` and its guide template exist, and `node --test tests/skills.test.mjs` passes.
- [ ] The skill states both modes, and the plan mode changes nothing but the release guide.
- [ ] The skill states the bump rules, the pre-release stages and the early signs of D6 and D7.
- [ ] The skill states that an existing release document and an existing scheme or release tool are kept.
- [ ] The skill states the preconditions of a release run, that outward steps wait for a yes, and what `do-nothing` changes.
- [ ] The guide template has a place for the scheme, stage, version locations, changelog, tag, local steps, outward steps, check and undo.
- [ ] `loom-init` installs the skill, the managed block names it at a raised block version, and the copies match the sources.
- [ ] The README lists the skill and `CHANGELOG.md` has an Unreleased entry.
- [ ] `node --test tests/*.test.mjs` passes.

## Out of scope

- A release of loom itself; `20261207-1540-local-alpha-without-releases` stays in force.
- Writing or changing CI workflows or release tool configuration in a target repository.
- Scripts, hooks or checks of any kind.

## Technical shape

One skill folder holding the instructions and one template for the guide. The tests read the skill text
and pin the rules above, as the other skill tests do. Registration follows the existing pack skills: the
install list of `loom-init`, the managed block template and this repository's copy of it, and the synced
copies. `loom-guide` names the skill as an alternative only; its state table is unchanged.

Size: a larger order (more than three paths), written for a lead that writes the text tasks itself.

## Risks and unverified facts

- The skill has not been run by a model on a real project; the tests pin its text, not its behaviour.
  Trying it on one repository with CI and one built locally would settle it.

## Provenance

- `20261208-0925-releases-follow-the-repository-guide`
- `20261208-0926-loom-installs-only-markdown`
- `20261206-0926-prefixed-pack-skills-live-in-the-repository`
