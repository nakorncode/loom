---
id: 01
status: done
blocked_by: []
owns: [package.json, tests/package.test.mjs]
verify: node --test tests/package.test.mjs
---

# Add package.json and check the package contents

## Goal

The repository root has a `package.json` for `@nakorncode/loom` at version `1.0.0`, and a test proves its
name, version, license, access and the files a dry-run tarball holds.

## Acceptance

- [x] `package.json` has `name` `@nakorncode/loom`, `version` `1.0.0`, `license` `MIT`, `files` `["skills", ".loom/validate.mjs"]`, and `publishConfig` `{"access": "public"}`.
- [x] `tests/package.test.mjs` reads `package.json` and asserts those fields.
- [x] The same test runs `npm pack --dry-run --json`, and asserts that the file list includes `skills/loom-roadmap/SKILL.md` and `.loom/validate.mjs`, and that no path starts with `docs/`, `tests/`, `.claude/` or `.agents/`.

## Notes

Use the existing `tests/*.test.mjs` style: `node:test`, `node:assert/strict`, and paths built from
`fileURLToPath(new URL('..', import.meta.url))`. Read the dry-run JSON from the `npm pack --dry-run --json`
output on stdout. The file list is the `files` array of the first entry. Do not run `npm publish`, `npm
login`, or any command that writes to the registry.

## Evidence

```
$ node --test tests/package.test.mjs
✔ package.json names the public scoped package at version 1.0.0 under MIT (2.5928ms)
✔ npm pack --dry-run ships the skills and the validator, and no docs, tests or installed copies (1384.9008ms)
ℹ tests 2
ℹ pass 2
ℹ fail 0
exit 0
```
