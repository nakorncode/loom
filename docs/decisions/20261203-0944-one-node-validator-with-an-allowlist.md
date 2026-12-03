---
id: 20261203-0944-one-node-validator-with-an-allowlist
status: superseded
superseded_by: 20261203-1036-check-only-looms-own-documents
created: 2026-12-03T09:44:00+07:00
work_item: 20261203-0801-build-loom
---

# Refuse stray documents with one dependency-free Node validator

## Decision

One Node file refuses new Markdown files and agent scratch folders outside an allowlist, and malformed loom documents. It does not judge code. Setup lists existing documents.

## Why

Stray files were the original complaint. Rejected: warning only, checking loom documents only, and a shell script.

## Consequences

Repositories without JavaScript still need Node, and a new document elsewhere takes a deliberate allowlist line.
