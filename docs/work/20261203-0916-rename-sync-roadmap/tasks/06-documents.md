---
id: 06
status: done
blocked_by: [05]
owns: [README.md, AGENTS.md, GLOSSARY.md, docs/ROADMAP.md, docs/work/20261203-0801-build-loom]
verify: node .loom/validate.mjs check
---

# Repository documents, roadmap and the build work item

## Goal

The repository's living documents match the pack, and its roadmap shows what is left.

## Acceptance

- [x] README, AGENTS.md and the glossary use the new names and describe the roadmap and the sync command.
- [x] `docs/ROADMAP.md` lists this work, publishing and the deferred harness trial.
- [x] The build work item's trial task is dropped with its reason, and its spec states what was withdrawn.
- [x] The minimum Node version of the `skills` CLI is checked and recorded.

Node requirement: `npm view skills@1.10.0 engines` printed `{ node: '>=22.20.0' }`.

## Evidence

```
$ node .loom/validate.mjs check
loom: documents ok
exit 0
```
