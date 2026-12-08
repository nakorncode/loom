---
work_item: 20261208-0925-loom-release-skill
created: 2026-12-08T09:36:00+07:00
---

# Report: a new skill that helps you release a project

## Result

loom has a new skill, `loom-release`. It works out how a project releases, writes that down in
`docs/RELEASE.md`, recommends the next version number and can perform the release, asking before anything
leaves your machine. It uses Semantic Versioning unless the project already numbers another way, and it
suggests alpha, beta or rc versions for a young project. No model has run it on a real project yet.

## Try it

1. In another git repository, run `/loom-init` and tell it to install from this clone of loom.
2. Run `/loom-release`. You should see a new `docs/RELEASE.md` describing how that project releases, and
   one recommended version with the changes that decided it.
3. Read `docs/RELEASE.md` and correct anything marked `assumed` before releasing.

## Checked

- The skill and its template exist and the skill tests pass: ran, `node --test tests/skills.test.mjs`, 36 of 36 passed.
- Both modes are stated, and a plan run changes only the guide: read, the opening lines and the plan run.
- The version rules, pre-release stages and early signs are stated: read, against the spec decisions.
- An existing release document, scheme and tool are kept: read.
- A release run states its conditions, waits for a yes before anything leaves the machine, and respects `do-nothing`: read.
- The guide template has a place for each part: read, its nine headings.
- `loom-init` installs the skill, the managed block is at a raised version and the copies match: ran, the full tests and a comparison of the copies.
- The README lists the skill and the changelog has an entry: read.
- The full test suite passes: ran, 146 of 146.

## Unsure choices

None.

## Undo

Revert the commits of this work item, from `docs: add the loom-release work item` to `docs: close
20261208-0925-loom-release-skill`.

## Needs you

- Merge the branch `loom/20261208-0925-loom-release-skill` when the run did not, then push when you want it
  to reach other installs.
- Three gaps the review found and did not fix: a release can start from a default branch that is behind its
  remote; a build that reads its version from the tag would run before the tag exists; and a release stopped
  after tagging cannot be resumed with the same version.

## Lessons

The test suite requires every skill in the README, so the README cannot be a later task than the skill.
`loom-implement` stops a merge on decision records, which its own spec step tells the run to commit.
