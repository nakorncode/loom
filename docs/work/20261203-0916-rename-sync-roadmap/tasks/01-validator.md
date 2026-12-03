---
id: 01
status: done
blocked_by: []
owns: [skills/loom-init/assets, tests/validate.test.mjs, tests/fixtures/sample-repo]
verify: node --test tests/validate.test.mjs
---

# Validator: roadmap support and findings 5, 7 and 8

## Goal

The validator checks and rewrites the roadmap, keeps a hand-written index, sees a Claude-only skill
copy and refuses overlapping wildcard ownership.

## Acceptance

- [x] A roadmap with a wrong status is refused, `roadmap` rewrites it, and each status follows its work item.
- [x] `index` refuses to replace an index without the generated header.
- [x] A skill only under `.claude/skills` is reported unless allowlisted.
- [x] Two open tasks owning `src/*.js` and `src/a.js`, or `src/**/*.ts` and `src/lib/a.ts`, are refused.
- [x] An allowlisted skill folder is exempt from the drift check, locked or not.
- [x] `controls` flags a changed validator and a changed workflow, each proven by a test.

## Notes

Edit `skills/loom-init/assets/validate.mjs` only, not `.loom/validate.mjs`. Version becomes `0.2.0`.

Roadmap file `docs/ROADMAP.md`, skipped entirely when allowlisted:

- `# Roadmap`; every `## <phase>` section other than `## Notes` may hold prose and tables; every table
  there has the header `ID | Item | Work | Status`.
- `ID` matches `R<number>` and is unique in the file. `## Notes` holds optional `### R<n>`
  subsections, each naming an existing id.
- `Work` is `none`, `deferred`, `dropped`, or the id of a work item folder that exists.
- Derived `Status`: `none` is `not started`; `deferred` is `deferred`; `dropped` is `dropped`; a work
  item without a spec is `interviewing`; spec `open` is `specified`; `active` is `in progress`;
  `done` is `done`; `dropped` is `dropped`.
- `check` refuses a stale status with a message naming `node .loom/validate.mjs roadmap`. It honours
  `--staged`.
- `roadmap` rewrites only Status cells of valid rows, keeps everything else and the line endings, and
  prints what it did. Without a roadmap, or with an allowlisted one, it writes nothing.
- Add a roadmap and nothing else new to the sample repository, and fix its glossary: replace the
  `frontier` line with a `next task` line of the same meaning, keeping alphabetical order. Replace
  `loom-shape`, `loom-do` and `loom-spec-and-do` in the sample with `loom-interview`,
  `loom-implement` and `loom-spec-and-implement`.

Index: refuse (exit 1) when `docs/decisions/INDEX.md` exists and does not start with the generated
comment line.

## Evidence

```
$ node --test tests/validate.test.mjs
ℹ tests 46
ℹ pass 46
ℹ fail 0
exit 0
```
