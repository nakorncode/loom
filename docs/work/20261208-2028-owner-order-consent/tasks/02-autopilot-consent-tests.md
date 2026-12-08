---
id: 02
status: open
blocked_by: [1]
owns: [tests/autopilot.test.mjs]
---

# Pin the consent rule in the autopilot test

## Goal

The autopilot test file pins the new consent wording and the set-aside of a task without consent.

## Acceptance

- [ ] The assertion that pinned "Never change the loom block of the instruction file" now pins the new consent
  sentence of section 2, step 3.
- [ ] One new test asserts that the consent line text `Consent: the loom block of the instruction file may
  change.` appears in the preflight section.
- [ ] One new test asserts that section 8 says a task needing the loom block without consent is set aside.
- [ ] `node --test tests/autopilot.test.mjs` passes.

## Notes

Change only the owned file. Use the existing `section` helper and the style of the neighbouring tests. Run
the one test file once at the end, with the output sent to a file, and read the totals from that file.
