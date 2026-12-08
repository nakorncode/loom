---
id: 01
status: done
blocked_by: []
owns: [skills/loom-release/, skills/loom-init/SKILL.md, skills/loom-init/templates/agents-block.md, skills/loom-guide/SKILL.md, AGENTS.md, .agents/skills/, .claude/skills/, skills-lock.json, tests/release.test.mjs, tests/lean-skills.test.mjs, README.md]
---

# The loom-release skill exists, is installed with the pack and is pinned by tests

## Goal

`loom-release` can be run in a repository, and the suite passes with it registered.

## Acceptance

- [x] `tests/release.test.mjs` was written first, failed, and now passes.
- [x] The skill holds every rule under Notes, and its guide template has all the headings listed.
- [x] The install list, the managed block (v:9) and `AGENTS.md` name the skill; copies are synced.
- [x] `node --test tests/*.test.mjs` passes.

## Notes

Frontmatter like a sibling: name, a description with "Use when" and no unquoted colon, `license: MIT`,
`metadata.internal: true`. No attribution line; nothing is adapted. The text must avoid the phrases that
`tests/skills.test.mjs` forbids, and end with a `## Next step` section in the shared wording.

Mode choice: a version number or a plain request to release is a release run; anything else is a plan run.

Plan run:
1. Read the guide: `docs/RELEASE.md`, or an existing release document (`RELEASING.md` or a release
   section of the contributing file). An existing one is the guide; create no second file.
2. Read the project: CI workflows and what triggers them, release tools (semantic-release, changesets,
   release-please, goreleaser, cargo-release and the like), manifests and every place holding a version,
   build scripts, tags, changelog, README status words. Several packages with their own versions are
   listed separately.
3. Without a guide, write `docs/RELEASE.md` from `templates/release.md`. Mark a line with no evidence
   as `assumed`. Commit it as `docs: add the release guide`, except under `do-nothing`. Change an existing
   guide only when asked. Change no other file.
4. Recommend the next version. Baseline: the latest tag in the guide's format; without one, the commit
   that last set the version; without that, no release yet. Changes since: commits, changelog
   Unreleased, closed work item reports; read the diff when a subject is unclear. Show the changes that
   decide the number, each marked breaking, feature, fix or other. Only "other" means nothing needs
   releasing.

Version rules (Semantic Versioning 2.0.0 unless the guide or a consistent existing scheme says
otherwise): breaking raises major, feature minor, fix patch. Below 1.0.0 breaking and feature raise
minor, fix raises patch. 1.0.0 is the owner's declaration; say what suggests it, never bump to it
automatically. First version: `0.1.0-alpha.1` with early signs, otherwise `0.1.0`; `1.0.0` only when the
owner calls it stable.

Pre-releases: early signs are no release yet, documents calling it experimental, alpha, preview or not
ready for production, or breaking changes in recent history, in a project with no stable release. Then
recommend `alpha` (features and formats change), `beta` (settled, others try it) or `rc` (only fixes
expected), written `-alpha.N`. Within a stage N counts up; moving stage or going stable is the owner's
call. A project with a stable release gets a pre-release only when asked or the guide says so.

Release run:
1. Without a guide, do the plan run's steps 1 to 3 first.
2. Stop with the reason unless: on the default branch, no uncommitted changes, the version is newer
   than the last and its tag unused, and the guide's check passes.
3. Write the version into every place the guide lists, move changelog Unreleased entries under the
   version and date, commit (the repository's message style, else `chore(release): <version>`), run the
   guide's local steps, then create an annotated tag in the guide's format. A release tool does its own
   part. A failed step stops the run and says how to undo what was done.
4. Under `do-nothing`: edit only, commit and tag nothing, print the commands.
5. List every outward step (push, publish, hosted release, upload), say which cannot be undone and
   which a pushed tag will trigger in CI, and ask. Run only what the user says yes to.

Say that no other skill releases. Chat in the user's language; the guide is English.

Template headings: `## Scheme`, `## Stage` (current stage and what moves it on), `## Version lives in`,
`## Changelog`, `## Tag`, `## Steps on this machine`, `## Steps that leave this machine`, `## Check`,
`## Undo`, under a line saying that editing the file changes how `loom-release` works.

Registration: add `loom-release` to both install commands of `loom-init` and say thirteen skills; add the
block row `| release a version, or see how to and which number comes next | loom-release |` (skill name in
backticks), add `docs/RELEASE.md` to the block's Documents line, bump to `v:9`, update the assertion in
`tests/lean-skills.test.mjs`, and copy the block into `AGENTS.md` keeping its finish mode line. In
`loom-guide` add `loom-release` to the useful alternatives only. Then run `node scripts/sync-skills.mjs`.

Ran: `node --test tests/release.test.mjs` failed before the skill existed; `node --test tests/*.test.mjs`
then passed 146 of 146. `README.md` moved here from task 02 because the suite requires every shipped
skill in it.
