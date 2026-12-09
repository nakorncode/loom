---
id: 20261209-0951-test-command-and-ci
status: in-force
superseded_by: none
created: 2026-12-09T09:51:00+07:00
work_item: 20261209-0917-test-suite-decision
---

# The test command runs the structural tests, and CI runs the same command on every push

## Decision

The repository checks a change with `node --test tests/*.test.mjs`, and CI runs that command on every push to `main`
and on every pull request, on Ubuntu with Node 22. The suite keeps the tests that check what a user notices: that installed copies match their source, that
the managed block names every skill, that the changelog and the sync script keep their format, and that the package and
the fixtures are sound. It no longer keeps the tests that only pin the wording of a skill, a template or a reference.

## Why

Most of the wording tests break on any edit of a sentence, including a line break, even when the behaviour is the same.
The structural tests catch the breakage that reaches a user. The owner chose this in round 1 of
`docs/work/20261209-0917-test-suite-decision/interview.md`.

The rejected options were: keep every test and change only the rule, which keeps the churn; remove only the largest
wording files, which is arbitrary; and remove the rule from `AGENTS.md`, which leaves an agent with no local command.

## Consequences

- A change to a skill's sentence no longer needs a test edit. A change to a skill's structure, its copies or its
  managed block still fails a test.
- A wording mistake that a test used to catch is now caught by review. Later work that relies on a sentence must check
  it by review, not by a test.
- `AGENTS.md` keeps the one-line command. Any change to the set of structural tests must keep this decision true, or
  replace it by a successor record.
