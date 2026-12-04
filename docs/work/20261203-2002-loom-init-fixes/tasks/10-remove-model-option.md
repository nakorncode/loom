---
id: 10
status: done
blocked_by: [09]
owns: [skills/loom-init/scripts/init.mjs, tests/init.test.mjs, .loom/config.json]
verify: node --test tests/init.test.mjs && node .loom/validate.mjs check && node -e "if('model' in JSON.parse(require('fs').readFileSync('.loom/config.json','utf8')))process.exit(1)"
---

# Remove the model option that no longer has an effect

## Goal

Setup no longer accepts or saves a model name. The option only filled the agent profiles, which setup no longer
writes.

## Acceptance

- [x] Setup refuses `--model` as an unknown option, and its header comment no longer names it.
- [x] The saved config has no `model` key. A rerun on a repository whose saved config has one drops it.
- [x] This repository's saved config has no `model` key, and its other values stay as they are.
- [x] A test asserts the refusal, and a test asserts that a saved `model` key is dropped on a rerun.
- [x] The whole test file passes, and the validator passes.

## Notes

Decision P10 of the spec. The existing test whose name mentions the saved model is renamed and keeps its other
assertions.

## Evidence

```
$ node --test tests/init.test.mjs && node .loom/validate.mjs check && node -e "if('model' in JSON.parse(require('fs').readFileSync('.loom/config.json','utf8')))process.exit(1)"
loom: documents ok
ℹ tests 40
ℹ pass 40
ℹ fail 0
ℹ duration_ms 69830.2506
loom: documents ok
exit 0
```
