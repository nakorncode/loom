---
id: 01
status: open
blocked_by: []
owns: [skills/loom-init/scripts/init.mjs, skills/loom-init/SKILL.md, skills/loom-init/references/protect.md, tests/init.test.mjs]
verify: node -e "if(!require('fs').readFileSync('tests/init.test.mjs','utf8').includes('--finish'))throw new Error('no finish test')" && node --test tests/init.test.mjs
---

# Setup asks and saves how work finishes

## Goal

A repository can save whether finished work is merged.

## Acceptance

- [ ] `--finish branch|merge` is saved as `finish` in `.loom/config.json`, kept on a rerun, `branch` when never given, and any other value is refused.
- [ ] Tests in `tests/init.test.mjs` cover saving, keeping on rerun, the default and the refusal.
- [ ] The setup skill asks a third question and recommends `branch`, and its run command shows the option.
- [ ] The protection advice says a repository requiring pull requests should keep `finish` as `branch`.

## Notes

- In `init.mjs` add `finish` to the known options and the returned config, following how `ci` is read; also update the usage comment at the top.
- In the skill, add Q3 to section 2 (adjust "Post both questions"): A: `branch` (default) leaves the work branch and asks before pushing or opening a pull request. B: `merge` fast-forwards the default branch after a passing review, deletes the work branch and never pushes; suited to someone working alone, since no person checks before the merge.
- Add one sentence to `references/protect.md`. English, no emoji, wrap near the surrounding width.

## Evidence
