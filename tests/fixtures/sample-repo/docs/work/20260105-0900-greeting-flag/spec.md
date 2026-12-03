---
id: 20260105-0900-greeting-flag
status: done
created: 2026-01-05T09:00:00+07:00
kind: feature
---

# Greet a user by name

## Problem

The tool greets everyone the same way.

## Decisions

| # | Decision | Why | Source |
|---|---|---|---|
| D1 | The name is a command-line flag | Scripts can pass it | interview round 1 |

Withdrawn: reading the name from a settings file.

## Acceptance

- [x] Passing a name prints a greeting that contains it.

## Out of scope

- Translated greetings.

## Technical shape

One new flag on the existing command, tested through the command line.

## Risks and unverified facts

- none

## Provenance

- Interview in this folder.
