# loom

A spec-driven workflow skill pack, under construction. Before changing anything, read the spec of the
work item in `docs/work/` whose `status` is `open` or `active`: it holds the decisions, the
acceptance list and the delivery order.

## Rules

- Write every file, commit message and identifier in English. Chat in the user's language.
- Create only files the current task needs. A planning or progress note belongs inside the work item
  folder.
- `status` in frontmatter is the only record of progress. A closed work item keeps its spec and its
  report, and closing deletes the rest.
- Commit once per task. Use the repository's configured noreply `user.email`.
- Ask the user before pushing, creating a remote repository, or opening a pull request.
- Skill sources are in `skills/`; never edit the copies. After changing a source, run
  `node scripts/sync-skills.mjs`.
- Adapted material keeps its attribution line: `Adapted from mattpocock/skills (MIT).`
- `CHANGELOG.md` is written at release time from the commits since the release baseline, as the release
  guide says. The version numbers mean what that file says.
- Check a change with `node --test tests/*.test.mjs`; run one test file while working and the whole
  suite before a merge. CI runs the same command on every push to `main` and on every pull request; the reason is in
  `docs/decisions/20261209-0951-test-command-and-ci.md`.

<!-- loom:start v:14 -->
## Working with loom

Specs, tasks and decisions live in the repository. Chat in the user's language; write documents in
English.

| To | Use the skill |
|---|---|
| say what the repository is for, once | `loom-setup-vision` |
| choose or record the stack, once | `loom-setup-stack` |
| note and order plans (optional) | `loom-roadmap` |
| settle open questions (optional) | `loom-interview` |
| write a spec and its tasks | `loom-spec` |
| work the tasks, writing the spec first when there is none | `loom-implement` |
| review finished work against the standards and the spec, and fix what the spec covers | `loom-review` |
| see the path you are on, which skill to run now and where it ends | `loom-guide` |
| prune finished rows and emptied notes from the roadmap | `loom-prune-roadmap` |
| release a version, or see how and which number comes next | `loom-release` |
| re-check a whole project against its decisions and specs, and judge a large change of stack | `loom-retro` |
| investigate a question | `loom-research` |
| pass work to another session | `loom-handoff` |
| manage this repository's skills | `loom-equip` |
| update, repair or reconfigure loom here (installed on your own machine) | `loom-update` |
| run an order unattended, for an owner who leaves: a plain sentence, roadmap row ids or a work item id; marks only unsure choices proposed (none in full mode) | `loom-autopilot` |
| review the proposed decisions an autopilot run left | `loom-review-proposed` |

- Finish mode: commit-branch-merge
- When `docs/VISION.md` exists, read it before planning work: it says what the repository is for.
- When `docs/decisions/` holds a file ending in `-stack.md`, read it before planning or changing code: it
  says what to build with.
- End every response with a next-actions menu of one to three items, lettered A, B and C, the recommended
  one first, in the user's language. Put a command to type, written for the harness in use, in a code
  block under its item. A reply with the letter is the user's order to run that item; start none until then.
  Give no menu when you end by asking a round of questions, and only one menu even when other instructions
  ask for one too.
- The interview is optional: a work item without one has its open questions settled by the model.
- Documents: `docs/work/<id>/` (`spec.md`, `interview.md`, `tasks/NN-slug.md`, `review.md`,
  `questions.md`), `docs/decisions/`, `docs/research/`, `docs/handoff/` (temporary handoff records, gitignored), `docs/ROADMAP.md`,
  `docs/RELEASE.md`, `docs/VISION.md`, `GLOSSARY.md`. `<id>` is `YYYYMMDD-HHmm-<slug>`.
- Create only the files the current task needs, and keep loom's notes inside the work item. Leave
  documents and folders of other tools alone.
- `status` in frontmatter is the only record of progress. A task changes only the paths in its `owns`.
  A closed work item keeps its spec and its report; closing deletes its interview, task files and
  review, and git history keeps them.
- Check a change with the command this file names for the repository; loom runs no script of its own.
<!-- loom:end -->
