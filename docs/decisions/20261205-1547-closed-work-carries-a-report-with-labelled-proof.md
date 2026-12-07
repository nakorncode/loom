---
id: 20261205-1547-closed-work-carries-a-report-with-labelled-proof
status: in-force
superseded_by: none
created: 2026-12-05T15:47:00+07:00
work_item: none
---

# Closed work carries a plain-language report that labels how each acceptance item was proven

## Decision

Every acceptance item is labelled `ran` when it was proven by running, `read` when it was checked by
reading, or `person` when it still needs a person. The product is run where it can be run, and an item
that was not run is never reported as proven.

A closed work item holds a report with fixed headings, written for an owner who does not read the code,
and the run summarises the report in chat. A report never holds secrets, account data or personal data.
There is no evidence folder and no tool that checks the report; the review reads it.

## Why

An owner who gives an order and leaves has to judge the result from what is written down. Rejected: a
report only in chat; evidence only inside the task files; a report only for unattended runs; refusing to
merge while any item is unproven.

## Consequences

A skill that closes work writes the report, from the report template of `loom-implement`.
