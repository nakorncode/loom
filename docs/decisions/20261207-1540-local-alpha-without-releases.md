---
id: 20261207-1540-local-alpha-without-releases
status: in-force
superseded_by: none
created: 2026-12-07T15:40:00+07:00
work_item: none
---

# loom is an alpha that is tried locally and not released

## Decision

The version starts again at `0.1.0-alpha.1`. loom makes no tag, GitHub release or npm publish, and the
package is `private`. The install command and `loom-init` install from the default branch of the
repository. A change a user can notice still gets an entry under Unreleased in `CHANGELOG.md`. The owner
tries changes from a local clone, linked into their own skills folder. No path upgrades a repository set up
by an earlier release.

## Why

The owner is the only user, and the design changed in breaking ways within days of being released as
stable. Rejected: keeping the 3.x numbers with an experimental label; pre-release tags for each change.

## Consequences

Anything pushed to the default branch reaches the next install. Releasing again needs a new decision
and a new release script. Version numbers used on npm before this decision cannot be used again
there.
