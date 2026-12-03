---
id: 20261203-1036-check-only-looms-own-documents
status: in-force
superseded_by: none
created: 2026-12-03T10:36:00+07:00
work_item: 20261203-1023-lighter-validation
---

# Check only the documents loom owns, with one dependency-free Node validator

## Decision

One Node file judges Markdown only inside the work, decisions, research and handoff folders under
`docs/`, plus the roadmap, and keeps the skill copy drift check. It refuses no file or folder
elsewhere and does not judge code. An allowlist covers existing files in those places that do not
follow the pattern.

## Why

One pattern makes records easy to sort and search, while refusing files across a repository got in
the way of ordinary documents and other workflows. Rejected: checking all of `docs/`, keeping the
repository-wide refusal with allowlist packs, and refusing scratch folders.

## Consequences

Stray planning files elsewhere are discouraged by instructions only. A new rule outside loom's places
needs a new decision.
