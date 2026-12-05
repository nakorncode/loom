---
id: 20261203-1023-lighter-validation
status: done
created: 2026-12-03T10:36:39+07:00
kind: feature
---

# Check only the documents loom owns, and leave CI to those who ask for it

## Problem

Setting up loom in someone else's repository turns ordinary files into refusals. A new community
file, a new package readme or a new documentation page fails the check, as do scratch folders that
another workflow uses in the same repository.

Setup also turns on a CI job by default. It spends the owner's pipeline allowance, runs twice for a
pushed pull request, and adds little for a team whose agents already run the check before committing.

## Decisions

| # | Decision | Why | Source |
|---|---|---|---|
| L1 | Files are judged only inside loom's own places: the work, decisions, research and handoff folders under `docs/`, and the roadmap. Scratch folders are no longer refused. | Other workflows and ordinary documents stay out of loom's way. | decision record 20261203-1036-check-only-looms-own-documents |
| L2 | Inside those places the check keeps file naming, required frontmatter, status values, superseded links, the decision index, the roadmap, task evidence and a passing review before a work item is done. It no longer requires sections, a Source column or a code-free spec, and no longer refuses blocker cycles or overlapping task ownership. | What helps sorting, searching and proof of done stays; templates and skills guide the rest. | interview Q2 |
| L3 | The skill copy drift check stays. | A repository skill runs on every contributor's machine. | interview Q4 |
| L4 | The allowlist stays for files in loom's places that do not follow the pattern, and setup records the existing ones. | Existing repositories keep passing while new files follow one pattern. | interview Q5 |
| L5 | The shared instructions ask agents to keep loom's notes inside the work item and to leave other tools' files alone, without enforcement outside loom's places. | Guidance still discourages scattered planning notes. | interview Q6 |
| L6 | Setup turns the commit check on and CI off by default. CI is chosen as GitHub, GitLab or off; other providers are given the command to add. | Checking on commit is free; CI costs the owner. | decision record 20261203-1037-ci-is-opt-in |
| L7 | An opted-in CI job runs for pull or merge requests and for pushes to the default branch, with no path filter. | One run per change, and a required check never waits on a skipped job. | interview Q10 |
| L8 | For GitLab, setup writes its own job file and creates the pipeline file that includes it only when the repository has none. | An existing pipeline is never edited. | interview Q11 |
| L9 | Branch protection advice is given only when CI is on, and states that private repositories on GitHub Free cannot use it and that a lone maintainer cannot approve their own pull request. | Advice nobody can follow is noise. | interview Q9; research 20261203-1015-loom-init-project-fit |
| L10 | There are no setup presets. | There are too few switches to bundle. | interview Q12 |
| L11 | Checks tied to the kept ones stay: duplicate task numbers, blockers that name no task, tasks finished before their blockers or under a spec not started, list-shaped `blocked_by` and `owns`, review verdict values, and records naming a missing work item. The fact-state check of interviews is dropped. | The first group guards status and frontmatter; the last is content shape. | reviewed by the user, 2026-12-05 |
| L12 | Only Markdown files are judged inside loom's folders. | Images and data kept beside a record are not documents. | reviewed by the user, 2026-12-05 |
| L13 | A saved or passed CI value of on means GitHub, so earlier setups keep their CI. | A rerun must not silently drop a check. | reviewed by the user, 2026-12-05 |
| L14 | The GitHub job names the default branch found at setup: the remote's head, else the branch already written, else a local main or master, else the current branch. | The workflow filter cannot ask the host for it, and a rerun on another branch must not change it. | reviewed by the user, 2026-12-05 |
| L15 | The change warning also covers the GitLab files, though only the GitHub job prints it. | The list of controls stays complete. | reviewed by the user, 2026-12-05 |
| L16 | The first build work item is annotated where this work changes what it promised. | An active spec must not ask for behaviour that was withdrawn. | reviewed by the user, 2026-12-05 |
| L17 | Switching away never removes a GitLab job file that a pipeline still includes, setup names every CI file it keeps, and off is saved as false. | Removing an included file breaks the whole pipeline, and an earlier setup reads the word off as on. | reviewed by the user, 2026-12-05 |

Withdrawn: allowlist packs for project shapes; checking all of `docs/`; setup presets; CI on by
default; a warning-only scratch check.

## Acceptance

- [x] After setup, new community files, package readmes, other documentation pages and scratch folders
      pass the check.
- [x] A misnamed Markdown file inside loom's folders is refused unless allowlisted, and a non-Markdown
      file there is accepted.
- [x] A task done without evidence, a work item done without a passing review, a wrong status, a
      broken superseded link, a stale index and a stale roadmap are still refused.
- [x] Missing sections, an unsourced decision, a code block in a spec, a blocker cycle and overlapping
      ownership are accepted.
- [x] Skill copy drift is still reported.
- [x] Setup with no CI option writes the commit hook and no CI file.
- [x] Choosing GitHub writes a workflow limited to pull requests and the default branch; choosing
      GitLab writes the job file and creates the pipeline file only when absent; switching off removes
      what setup wrote and the owner did not edit.
- [x] Branch protection advice is printed only with CI on, and without CI the command to add elsewhere
      is printed.
- [x] A rerun over a setup saved with CI on keeps the GitHub job.
- [x] `node --test tests/*.test.mjs` passes.

## Out of scope

- Running the GitLab or GitHub job on the hosting service.
- Templates for other CI providers.
- Several work item roots in a monorepo.
- Setup presets.

## Technical shape

The validator loses its repository-wide placement rules and several content rules; its version rises.
Setup changes its CI option from a switch to a provider choice. Both are tested through scratch
repositories. This repository's own copies are refreshed afterwards.

## Risks and unverified facts

- Neither CI job has run on a hosting service in its new shape.
- No model has run the updated setup skill.

## Provenance

- Interview: `interview.md` in this work item.
- Research record: 20261203-1015-loom-init-project-fit.
- Decision records: 20261203-1036-check-only-looms-own-documents, 20261203-1037-ci-is-opt-in.
- GitLab: https://docs.gitlab.com/ci/yaml/includes/, https://docs.gitlab.com/ci/jobs/job_rules/
