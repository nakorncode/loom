# Changelog

What changed for a user of loom, newest first. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## Version numbers

loom is an alpha, `0.1.0-alpha.N`. Anything may change between two versions, including skill names and
document formats. Nothing is tagged or published.

## [Unreleased]

### Added

- `loom-update` updates, repairs and reconfigures a repository that is set up, and offers to update your own
  copies first. Run the install command once more to get it.
- `loom-setup-vision` records once what a repository is for in `docs/VISION.md`, and `loom-setup-stack`
  chooses or records its stack as a decision. Run `loom-update` to install them.
- Every response in a loom repository ends with a menu of next actions, lettered A to C, with the command
  to paste. Reply with the letter to run it.
- `loom-retro` re-checks a whole project against its decisions and specs, and advises on whether a large
  change of stack is worth its risk and cost. It writes one research record per judgment and changes
  nothing else. Run `loom-update` to install it.
- `loom-release` works out how a project releases, records it in `docs/RELEASE.md`, recommends the next
  version (Semantic Versioning by default, with alpha, beta and rc for a young project) and performs a
  release, asking before anything leaves your machine. Run `loom-update` to install it.
- `scripts/link-skills.mjs` links `loom-init` and `loom-update` from a clone into your Claude Code skills
  folder, and both can install from that clone. Running it again removes links to the other skills.

### Changed

- The loom block (version 13) tells agents to read the stack record before planning or changing code. Run
  `loom-update` to get it.
- `loom-setup-stack` records the target stack you state for a repository with code, says how the code differs
  and names the migration as work still to start.
- `loom-setup-stack` researches the candidate stacks for a new repository before it recommends one: current
  releases, recent star growth, maintenance and Node support, not only the most starred or oldest. It compares
  the options side by side, and still compares a stack you name in advance. Your own familiarity no longer
  decides the ranking. Run `loom-update` to get it.
- The changelog is no longer written for each change. `loom-release` writes the version's section from the
  commits since the last release, grouped by their type prefix. The rule in `AGENTS.md` is removed.
- After a change of vision, `loom-setup-vision` lists the decisions that conflict with it and offers to
  remove them. When part of the stack record still binds, the dropped parts are marked open, and `loom-guide`
  sends you to `loom-setup-stack` to choose them.
- `loom-update` also warns about committed edits to a repository's skill copies, not only uncommitted ones.
- `loom-init` is for first setup only; in a repository that already has loom it changes nothing and names
  `loom-update`.
- `loom-guide` shows the path you are on, the current step, the command to run now and where the path ends.
- `loom-init` recommends `loom-setup-vision` after a first setup, and the README shows which path fits
  which situation.
- The README says that the repository's copies are the set that counts and only `loom-init` and
  `loom-update` are installed globally.
- The autopilot changes the loom block of the instruction file only with the owner's consent, given in an
  order or by a `Consent:` line in the row's notes. Without consent, it sets the task aside.
- loom-spec asks the spec to name the registration points of a change, the places outside the code that the
  change must also touch, before its tasks are written.
- A choice from an interview round the owner has not answered is recorded as `proposed`, not `assistant`,
  because the owner did not see it decided.
- The goal line of the autopilot is optional. A stopped run resumes when the same command runs again.
- loom-spec runs loom-research for a fact that a choice rests on and that the writer does not reliably know, and cites
  the research record as the source of the choice.
- A less sure choice that binds nothing else is recorded as `noted`, and the other less sure choices stay
  `proposed`. The review skill does not review a `noted` choice.
- A handoff record names its target repository in its frontmatter, and its receiver stops before running any
  check when the name differs from its own checkout. The receiver also reads each loom skill that a claim in the
  record names, as it is now, before it trusts the claim.
- The questions file of a work item with a proposed decision is one table, `Decision | Work | Status`, which is the
  form the review of proposed decisions reads and updates.
- The guide may offer `loom-retro` as one of its alternatives once `docs/decisions/` holds a record, and never as the
  recommended command.

### Removed

- The upgrade from 2.x in `loom-init` and the README.

### Fixed

- Updating a repository no longer writes an older loom block and skill list over a newer one; `loom-update`
  changes nothing and says how to update your own copies.
- The `GLOSSARY.md` that `loom-init` writes no longer says a task closes with evidence.
- An update keeps the saved answers without asking, commits as `chore: update loom` and closes without the
  new-repository welcome.
- The Claude Code advice no longer tells you to remove personal skills that link into a clone of loom.

## [0.1.0-alpha.1] - 2026-12-07

### Changed

- The version history starts again here. The earlier releases, tags, release notes and git history were
  withdrawn.
- The install command and `loom-init` install from the default branch instead of a release tag.
