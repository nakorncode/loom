---
work_item: 20261203-1619-npm-publish
created: 2026-12-03T16:26:36+07:00
base: 1509ffdbfa5dd03cfa320d2e28d6d7c4f633639e
verdict: pass
---

# Review: Publish loom to npm as @nakorncode/loom 1.0.0

## Checked

- Spec: `node --test tests/*.test.mjs` gives 122 tests, 122 pass, 0 fail. `node .loom/validate.mjs check`
  reports documents ok. `package.json` matches P1 to P4: name `@nakorncode/loom`, version `1.0.0`,
  license `MIT`, `files` of `skills` and `.loom/validate.mjs`, and `publishConfig.access` `public`.
  `npm pack --dry-run --json` lists 39 files: the `skills/` files, `.loom/validate.mjs`, `LICENSE`,
  `README.md` and `package.json`, with no path under `docs/`, `tests/`, `.claude/` or `.agents/`. The
  R9 row, the `Highest id used: R9` line, the R2 note without the npm sentence and the R9 note match
  the spec, and no other roadmap row changed. Nothing ran `npm publish`.
- Standards: files and identifiers are English. One commit per task: `0588248` for task 01 and
  `2c977ac` for task 02. Every changed path sits inside its task's `owns` list.

## Findings

| # | Finding | Severity | Resolution |
|---|---|---|---|
| F1 | The evidence of task 02 shows only the `grep` result, not the output of `validate roadmap` and `validate check` that its acceptance item names. | minor | accepted debt: both commands ran and passed, and the roadmap content matches their output. |
| F2 | The test run of task 01 prints the Node warning DEP0190 for `shell: true` on Windows. | minor | accepted debt: `npm` is a `.cmd` file on Windows and needs a shell. The warning does not change the result. |

## Accepted debt

- F1 and F2 above.
- The dry-run output is shown to the owner before the publish step, as P6 requires. The owner runs
  `npm publish` after reading it; no task in this work item publishes.
