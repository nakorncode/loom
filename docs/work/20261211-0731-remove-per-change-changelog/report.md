---
work_item: 20261211-0731-remove-per-change-changelog
created: 2026-12-11T07:36:44+07:00
---

# Report: Build the CHANGELOG at release time, not per change

## Result

The rule that asked for a hand-written changelog entry for every change is gone. The changelog is now
written when a release is made, from the commits since the last release. The release skill reads those
commits and groups them by their type prefix. Nothing in this repository has been released, so the
first real use happens at the next release.

Not done yet: the roadmap note at `docs/ROADMAP.md` line 92 and one sentence in `README.md` (lines 282-283)
still describe the old rule. Both are listed under Needs you.

## Try it

1. Open `AGENTS.md` and find the Rules section. The line about `CHANGELOG.md` now says it is written at release time.
2. Run `node --test tests/*.test.mjs`. You should see 86 tests and 0 failures.
3. Open `docs/decisions/20261211-0731-changelog-from-commits.md`. It replaces the old no-release decision, which was deleted.

## Checked

- `AGENTS.md` no longer asks for a per-change CHANGELOG entry: read, and the Rules section was checked by reading.
- `tests/changelog.test.mjs` keeps the heading-order test and drops the rule test: ran, the file gives 1 test and 1 pass.
- The CHANGELOG is gone from the spec skill's registration points: ran, `grep -n CHANGELOG skills/loom-spec` finds nothing.
- `loom-release` reads the commits since the baseline and keeps the `Unreleased` heading: read, and `tests/release.test.mjs` gives 8 tests and 8 passes.
- The successor decision keeps the no-tag, no-publish and `private` parts, and the old file is deleted: read.
- `CHANGELOG.md` has the Unreleased entry, and the copies match the sources: ran, `node scripts/sync-skills.mjs` synced 16 skills and the full suite gave 86 of 86.

## Unsure choices

None. The choice of release baseline was made by the owner: the commit that last set the version in `package.json`, with no tag.

## Undo

Revert the commits of this work item, newest first: `docs: close 20261211-0731-remove-per-change-changelog`, then the commits from `chore: sync the skill copies` back to `docs: open 20261211-0731-remove-per-change-changelog`. The commit `36b3a27` is the earlier `loom-setup-stack` change and is not part of this work item.

## Needs you

- `docs/ROADMAP.md` line 92 still names the deleted decision `20261207-1540-local-alpha-without-releases`. Change it to `20261211-0731-changelog-from-commits`.
- `README.md` lines 282-283 still say every change gets an Unreleased entry in `CHANGELOG.md`. Reword them to say the changelog is written at release time.

## Lessons

- The registration points of the spec did not include `README.md`, so a sentence that restates a rule was missed. A rule change should list the README in its registration points.
- Review ran as a single light pass for this text-only change, which was enough for the six acceptance items.
