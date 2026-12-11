---
id: 20261211-0731-remove-per-change-changelog
status: active
created: 2026-12-11T07:31:00+07:00
kind: chore
---

# Build the CHANGELOG at release time, not per change

## Problem

Every change a user can notice must add a hand-written entry under Unreleased in `CHANGELOG.md`. An agent
that forgets the entry leaves no record in the changelog, and nothing checks it until review. The commits
since the last release already list the same changes, so the entry adds a second place to forget.

## Decisions

| # | Decision | Why | Source |
|---|---|---|---|
| D1 | The per-change rule is removed. The CHANGELOG is written at release time from the commits since the release baseline, which `loom-release` already reads. | A release reads what changed from history, so no change can miss the changelog. | user's words, 2026-12-11: asked whether the per-change entry should go, and chose this work item |
| D2 | The release baseline is the commit that last set the version in `package.json`. No tag is needed. | The repository has no tags, and the decision 20261207-1540 says loom makes none, so a tag per release would reverse it. | user's words, 2026-12-11: chose option A |
| D3 | Commit subjects carry their type (`feat:`, `fix:`, `docs:`, and a breaking mark), and the release reads them to group the entries. | Commit subjects are already written this way, so grouping needs no new habit. | assistant |
| D4 | Decision 20261207-1540-local-alpha-without-releases is replaced by a successor that keeps its no-tag, no-publish and `0.1.0-alpha` parts and drops the per-change sentence. The old file is deleted in the same commit. | A replaced decision must restate what still binds, as the spec skill requires. | assistant |
| D5 | The `Unreleased` heading stays. It holds nothing until a release reads it, so the version sections keep their current format. | The changelog test pins that heading, and removing it changes more than this work needs. | assistant |

Withdrawn: keeping the per-change entry and adding a check that it exists; generating the changelog from a
tag that does not yet exist.

## Acceptance

- [ ] `AGENTS.md` no longer asks for a `CHANGELOG.md` entry for each change; proof: `node --test tests/*.test.mjs` passes.
- [ ] `tests/changelog.test.mjs` keeps the heading-order test and drops the test that pins the per-change rule.
- [ ] The registration point lists in `skills/loom-spec/templates/spec.md` and `skills/loom-spec/SKILL.md` no longer name the CHANGELOG; proof: `grep -n CHANGELOG skills/loom-spec` finds nothing.
- [ ] `skills/loom-release/SKILL.md` reads the changes from the commits since the baseline and no longer moves `Unreleased` entries; proof: `tests/release.test.mjs` passes.
- [ ] `docs/decisions/` holds one successor for 20261207-1540 and not the old file; the successor keeps the no-tag decision.
- [ ] `CHANGELOG.md` has an Unreleased entry for this change; the copies and lock file are refreshed by `node scripts/sync-skills.mjs`; the full suite passes.

## Out of scope

- Rewriting the existing changelog entries.
- Writing the release script, which the no-tag decision says needs its own decision.
- Creating any tag.

## Technical shape

Text changes only: four skill and instruction files, one test file, one decision successor, and the sync
output. No code path changes. The release reading of commits is written as wording in the release skill,
not as a script.

## Registration points

- README skill table: not touched; no skill is added or renamed.
- Install lines of `loom-init`: not touched; no install line changes.
- Managed block of the instruction file and its template: not touched; the rule sits in the Rules section, outside the block.
- Copies and lock file from the sync: task 05.
- CHANGELOG: task 05 (the Unreleased entry for this change).
- GLOSSARY.md: not touched; no new term.
- Tests that name skills: task 01 (`tests/changelog.test.mjs`); `tests/release.test.mjs` is checked, not edited.

## Risks and unverified facts

- `docs/ROADMAP.md` line 92 names decision 20261207-1540 in its beta note. Task 04 deletes that file and does not own the roadmap, so the note now points at a missing id. The owner should change it to 20261211-0731-changelog-from-commits by hand.
- Commit subjects in this repository are mostly typed, but older commits may not be; the release reading must tolerate untyped subjects.

## Provenance

- Decision record 20261207-1540-local-alpha-without-releases (replaced by D4).
- Conversation of 2026-12-11: the owner's question whether the per-change entry should go, and the choice of this work item.
