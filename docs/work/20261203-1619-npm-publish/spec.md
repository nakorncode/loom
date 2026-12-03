---
id: 20261203-1619-npm-publish
status: active
created: 2026-12-03T16:19:39+07:00
kind: feature
---

# Publish loom to npm as @nakorncode/loom 1.0.0

## Problem

loom is installed today from GitHub with `npx skills add nakorncode/loom`, and roadmap R2 records that
no npm package is planned. The owner wants a published npm package so that loom can be installed from the
registry for real use. The name `@nakorncode/loom` is not on the public registry (a lookup returns 404),
and the account `nakorndev` is logged in with read-write access to the `@nakorncode` scope, so the first
publish creates the package. There is no old package to replace.

## Decisions

| # | Decision | Why | Source |
|---|---|---|---|
| P1 | The package is named `@nakorncode/loom`. | The unscoped name `loom` is taken on npm, and the owner chose the scope. | the user's words, 2026-12-03 |
| P2 | The first published version is `1.0.0`. | The owner chose it for real use. | the user's words, 2026-12-03 |
| P3 | The tarball holds `skills/` and `.loom/validate.mjs`, plus npm's own defaults `package.json`, `README.md` and `LICENSE`. | Those are what the skills and the validator need; tests, docs and the installed copies stay out. | the user's answer, 2026-12-03 |
| P4 | The package is public: `publishConfig.access` is `public`. | A scoped package is private by default. | the user's answer, 2026-12-03 |
| P5 | Roadmap R9 records the publish and replaces the R2 note that no npm package is planned. | Later work must not read the old note as current. | the user's answer, 2026-12-03 |
| P6 | `npm publish` is run by the user after reading the dry run. This work item does not publish. | A published version cannot be changed or reused, so the owner confirms it. | the user's answer, 2026-12-03 |

Withdrawn: replacing a package that already exists under `@nakorncode/loom` (none exists); an unscoped
name; a version other than 1.0.0.

## Acceptance

- [ ] `package.json` names `@nakorncode/loom`, version `1.0.0`, license `MIT`, and `publishConfig.access` `public`; `node --test tests/package.test.mjs` checks them and passes.
- [ ] `npm pack --dry-run` lists `skills/` and `.loom/validate.mjs`, and no path under `docs/`, `tests/`, `.claude/` or `.agents/`; the same test checks it and passes.
- [ ] `docs/ROADMAP.md` has an R9 row whose Work is `20261203-1619-npm-publish`, the `Highest id used` line reads R9, and an R9 note replaces the R2 npm statement; `node .loom/validate.mjs check` reports documents ok.
- [ ] Nothing in this work item runs `npm publish`; the dry-run output is shown to the owner before the publish step.
- [ ] `node --test tests/*.test.mjs` passes.

## Out of scope

- Running `npm publish`, or any command that changes the npm registry.
- Changing skill content, the installer, or the install path `npx skills add nakorncode/loom`.
- A CHANGELOG, a version bump policy, or CI publishing.

## Technical shape

A new `package.json` at the repository root with a `files` list of `skills` and `.loom/validate.mjs`. A
new test `tests/package.test.mjs` reads `package.json` and runs `npm pack --dry-run --json` to read the
tarball file list. The roadmap row is a text edit followed by `node .loom/validate.mjs roadmap`.

## Risks and unverified facts

- `npm pack --dry-run` needs npm on the machine that runs the tests; the test fails if npm is missing.
- The registry lookup returned 404 for `@nakorncode/loom` while logged in as `nakorndev`; the first publish
  creates it, and `npm access list packages` showed `@nakorncode/thai-geo-db` as read-write for that account.
- After a publish, `1.0.0` cannot be reused. Unpublishing is limited by npm's rules, so the dry run must be
  read before the publish step.

## Provenance

- The conversation of 2026-12-03 about the npm lookups and the owner's words on the name and version.
- Roadmap note R2 in `docs/ROADMAP.md`, which this work item replaces.
