---
id: 20261208-0925-releases-follow-the-repository-guide
status: in-force
superseded_by: none
created: 2026-12-08T09:25:00+07:00
work_item: 20261208-0925-loom-release-skill
---

# A release follows the repository's own guide, with Semantic Versioning as the default

## Decision

`loom-release` takes the method of a repository from its release guide, `docs/RELEASE.md` or the release
document the repository already has. The guide outranks the skill's defaults, and the skill rewrites it
only when asked. Without a guide the default scheme is Semantic Versioning 2.0.0, with `alpha`, `beta`
and `rc` pre-releases for a young project; a scheme or release tool already in use is kept. A release run
does the local steps, and anything that leaves the machine waits for the user's yes. No other loom skill
releases.

## Why

Projects release in different ways, and an edited copy of a skill is lost on update, so the choice has to
live in the repository. A published version often cannot be withdrawn. Rejected: one fixed scheme for
every project; settings in the loom block; letting autopilot release after a merge.

## Consequences

Later work that releases or numbers versions reads the guide first and adds no second place for that
choice. loom still installs no release script or CI job.
