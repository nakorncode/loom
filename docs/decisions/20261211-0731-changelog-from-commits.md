---
id: 20261211-0731-changelog-from-commits
status: in-force
superseded_by: none
created: 2026-12-11T07:31:00+07:00
work_item: 20261211-0731-remove-per-change-changelog
---

# loom is an alpha that is tried locally and not released, with the changelog built at release

## Decision

The version starts again at `0.1.0-alpha.1`. loom makes no tag, GitHub release or npm publish, and the
package is `private`. The install command installs from the default branch of the repository. The owner tries
changes from a local clone, linked into their own skills folder. No code upgrades a project set up by an
earlier layout: `loom-init` only replaces the old instruction block and offers to move the old documents as
ordinary work.

`CHANGELOG.md` is written at release time from the commits since the release baseline. The baseline is
the commit that last set the version in `package.json`, since no tag is made. No change needs its own entry
under Unreleased while it is being made.

## Why

The owner is the only user, and the design changed in breaking ways within days of being released as
stable. Rejected: keeping the 3.x numbers with an experimental label; pre-release tags for each change.

A hand-written entry for each change was forgotten when it was not checked, and the commits already list
the same changes. Reading them at release keeps the changelog complete without a second place to write.

## Consequences

Anything pushed to the default branch reaches the next install. Releasing again needs a new decision
and a new release script. Version numbers used on npm before this decision cannot be used again
there.

The release reads commit subjects. Commits with a type prefix are grouped; an untyped subject goes under
other.
