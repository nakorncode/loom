---
id: 20261208-2045-consent-for-loom-block-change
status: in-force
superseded_by: none
created: 2026-12-08T20:45:00+07:00
work_item: 20261208-2028-owner-order-consent
---

# The autopilot changes the loom block of the instruction file only with the owner's consent

## Decision

An autopilot run changes the managed loom block of the instruction file only when the owner has given
consent. Consent comes from an order in plain words that names the loom block, or from a line
`Consent: the loom block of the instruction file may change.` in the roadmap row's notes, written by the
owner. Without consent, a task that needs the loom block is set aside with its reason, and the run goes on.

## Why

A new pack skill needs a line in the loom block, so a run that adds one would otherwise stop at its last
task and be set aside. The loom block is written into every repository that runs `loom-init`, so the owner
decides each change to it. A roadmap note survives between runs and order words do not, so the note also
counts as consent. Rejected: asking the owner inside the run, which would end a long unattended run; a
consent flag on the command line, which a later run cannot read back.

## Consequences

Later autopilot work keeps this rule. A change that lets a run alter the loom block without consent from
the order or from the row's notes goes against this decision. The rule was pinned by
`tests/autopilot.test.mjs` until the wording tests of that file were removed by work item
`20261209-0917-test-suite-decision`; the loom review checks it now. A task set aside for want of consent waits
for the owner to give it in a later order or in a note; the run never asks for it in the middle of a run.
