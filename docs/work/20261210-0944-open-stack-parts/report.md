---
work_item: 20261210-0944-open-stack-parts
created: 2026-12-10T09:50:00+07:00
---

# Report: A stack record that lost parts gets them chosen again

## Result

When a change of vision drops some or all of the stack, the record now marks each dropped part as open.
`loom-guide` then sends you to `loom-setup-stack`, which asks you to choose only those parts.

## Try it

1. In a repository with a stack record, run `/loom-setup-vision`, change the direction and approve dropping
   part of the stack. The new record should hold a line starting with `open:`.
2. Run `/loom-guide`. It should recommend `/loom-setup-stack`.

## Checked

- `loom-setup-vision` describes D1: read, section 4 of the skill.
- `loom-setup-stack` describes D2: read, section 1 of the skill.
- `loom-guide` describes D3: read, the Read and Choose sections.
- The repository's skill copies match their sources: ran, sync after the last change.
- `node --test tests/*.test.mjs` passes: ran, 87 of 87.

## Unsure choices

None.

## Undo

Revert commits `91e3bbb`, `a8ba040`, `bc243a4` and `ccf7221`, newest first.

## Needs you

Push `main` when you want to publish the change: `git push origin main`.

## Lessons

The first fix covered a partly dropped record and missed a wholly dropped one. A review that walks the
extreme cases found it. The fix for the latter was made after the review and checked by the tests only.
