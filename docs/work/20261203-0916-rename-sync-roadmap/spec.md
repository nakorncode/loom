---
id: 20261203-0916-rename-sync-roadmap
status: done
created: 2026-12-03T09:37:18+07:00
kind: feature
---

# Clearer skill names, a roadmap, one sync command and a safer first release

## Problem

The skill names for interviewing and building do not say what they do, a run can wait on a bare word
that a harness may not turn into a skill call, and there is no one place that shows which plans are
done and which have not started. Contributors to loom itself have no command that refreshes the
installed skill copies after an edit.

A review before the first release found twelve defects. The worst ones overwrite local skill edits,
delete user text, silently disable other Git hooks and, on Windows, can run a program planted in the
repository being set up.

## Decisions

Source `D<n>` is the numbered decision of this work item's interview. Source `proposed` is a choice
made while writing or building, checked by the person who merges.

| # | Decision | Why | Source |
|---|---|---|---|
| W1 | Everything here, the roadmap included, is finished before publishing. | The first release should carry no known problem. | D1 |
| W2 | The interview, building and combined skills are named `loom-interview`, `loom-implement` and `loom-spec-and-implement`. Living files change; closed records keep the old names. | The names say what happens, and nothing is published yet. | D2, D15 |
| W3 | The pack has nine skills, recorded in a decision record that replaces the eight-skill one. | Later work must respect the set. | decision record 20261203-0937-nine-prefixed-skills |
| W4 | A skill ends by recommending explicit commands and starts nothing by itself, except that the combined skill chains its own two steps and starting a roadmap item runs its interview. | An explicit call is more reliable than a bare word. | decision record 20261203-0938-end-with-explicit-commands |
| W5 | The roadmap is one file with phase tables and stable ids, whose status column is derived from work items. | One view of all plans without a second record of progress. | decision record 20261203-0939-one-roadmap-with-derived-status |
| W6 | `loom-roadmap` adds, inserts, reorders and drops items and starts one item at a time by creating its work item and interviewing; it never moves on by itself. | Each item is checked before the next starts. | D7, D10, D13 |
| W7 | Installed copies stay real copies. One repository-only command refreshes both skill folders, the lock file and the installed validator from the source skills. | Links break on some Windows clones, and copies are what users get. | D3 |
| W8 | All twelve review findings are fixed, each code fix with a test. | They were found before release, when fixing is cheapest. | D6 |
| W9 | Trials in other harnesses are closed for now: the pending trial task of the build work item is dropped, its unproven acceptance line is withdrawn openly, and the trial becomes a deferred roadmap item. | There is no access to those harnesses now. | D5, D12 |
| W10 | The sync command uses the `skills` CLI against the local repository, so the lock file keeps a local source while loom develops itself. | The lock hashes then come from the same tool users run. | reviewed by the user, 2026-12-05 |
| W11 | Setup copies a locked skill from the folder that has it into a configured folder that lacks it, and downloads only skills that are in neither. | A rerun must not overwrite local edits. | reviewed by the user, 2026-12-05 |
| W12 | Setup leaves the Git hook path alone when the clone has any active hook of its own, not only a pre-commit one. | Pointing Git elsewhere disables them all. | reviewed by the user, 2026-12-05 |
| W13 | An allowlisted skill folder is exempt from the drift check, locked or not. | A repository with existing edited skills must still pass after setup, and allowlist changes are flagged. | reviewed by the user, 2026-12-05 |
| W14 | The index command refuses to replace an index it did not generate. | A hand-written file belongs to its author. | reviewed by the user, 2026-12-05 |
| W15 | An existing roadmap file that is allowlisted is neither checked nor rewritten. | Setup must not break a repository that already has one. | reviewed by the user, 2026-12-05 |
| W16 | Setup keeps an existing pack skill that is missing from the lock file and reports it. | It may hold local work, and setup cannot tell. | reviewed by the user, 2026-12-05 |
| W17 | Two ownership entries that both hold wildcards are compared by their literal folders only. | Refusing a doubtful pair is safer than accepting it. | reviewed by the user, 2026-12-05 |
| W18 | The ending and sequential-work decision records name the roadmap start and the new skill name; the first was clarified in place before it was ever merged. | The rule must match what the skills do. | reviewed by the user, 2026-12-05 |

Withdrawn: symbolic links for installed copies; a hand-ticked roadmap; one file per roadmap item;
the lettered choice and the bare reply that started the next skill; the roadmap running several items
by itself.

## Acceptance

- [x] The pack folder holds nine skills, the three renamed ones under their new names, and no living
      file outside closed records still uses an old name.
- [x] Every skill states that it ends with one recommended command and at most two alternatives for
      the harness in use, and none offers a lettered choice or a bare-word start.
- [x] One command refreshes the installed copies, the lock file and the installed validator, removes
      copies of renamed skills, and the test comparing copies with sources passes afterwards.
- [x] A setup rerun that adds a harness keeps a locally edited skill, and setup succeeds with a locked
      third-party skill that lacked a copy.
- [x] Setup refuses an instructions file with an unpaired marker and changes nothing in it.
- [x] Setup leaves the hook path alone when any active hook exists, and says so.
- [x] On Windows, setup does not run a program named like the package runner found in the repository.
- [x] The index command keeps a hand-written index.
- [x] A skill present in only the Claude Code folder is reported.
- [x] Overlapping ownership written with wildcards is refused.
- [x] The skill checking helper reports the same result from a subfolder, and its inspection shows
      permissions of a file starting with a byte order mark and fails when it finds no frontmatter.
- [x] The building skill says how to resume a task it had claimed, and the seeded glossary no longer
      defines the interview term differently.
- [x] A roadmap with a wrong status is refused, the roadmap command rewrites it, and each status
      follows its work item.
- [x] A change to the validator or the workflow is flagged, proven by a test.
- [x] `node --test tests/*.test.mjs` and `node .loom/validate.mjs check` pass.
- [x] This repository has a roadmap listing this work, publishing and the deferred harness trial.

## Out of scope

- Publishing, creating a remote and closing the build work item.
- Running skills with a model in Codex or OpenCode.
- A roadmap that works through several items by itself.

## Technical shape

The validator stays one file and gains the roadmap as one more document kind plus a command that
rewrites derived cells; its version rises. Setup, the equip helper and the new sync command are the
other scripts, each tested by running it against a throwaway repository. Skill texts change by name
and ending, and the new roadmap skill owns its template. Tasks own separate areas, and the installed
copies are refreshed by one task after the sources are done.

## Risks and unverified facts

- The skill running this work is itself renamed during it; its instructions were read before the
  rename.
- The minimum Node version required by the `skills` CLI is checked by the documentation task.

## Provenance

- Interview: `interview.md` in this work item.
- Decision records: 20261203-0937-nine-prefixed-skills, 20261203-0938-end-with-explicit-commands,
  20261203-0939-one-roadmap-with-derived-status.
