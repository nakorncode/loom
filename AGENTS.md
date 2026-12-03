# loom

A spec-driven workflow skill pack, under construction. Before changing anything, read the spec of the
work item in `docs/work/` whose `status` is `open` or `active`: it holds the decisions, the
acceptance list and the delivery order.

## Rules

- Write every file, commit message and identifier in English. Chat in the user's language.
- Create only files the current task needs. A planning or progress note belongs inside the work item
  folder.
- `status` in frontmatter is the only record of progress. Files stay where they are when work closes.
- Commit once per task. Use the repository's configured noreply `user.email`.
- Ask the user before pushing, creating a remote repository, or opening a pull request.
- Adapted material keeps its attribution line: `Adapted from mattpocock/skills (MIT).`

<!-- loom:start v:1 -->
## Working with loom

Specs, tasks and decisions live in the repository. Chat in the user's language; write documents in
English.

| To | Use the skill |
|---|---|
| settle open questions | `loom-shape` |
| write a spec and its tasks | `loom-spec` |
| work the tasks | `loom-do` |
| write the spec and do the work in one run | `loom-spec-and-do` |
| investigate a question | `loom-research` |
| pass work to another session | `loom-handoff` |
| manage this repository's skills | `loom-equip` |

- Documents: `docs/work/<id>/` (`spec.md`, `interview.md`, `tasks/NN-slug.md`, `review.md`),
  `docs/decisions/`, `docs/research/`, `docs/handoff/`, `GLOSSARY.md`. `<id>` is
  `YYYYMMDD-HHmm-<slug>`.
- Create only the files the current task needs. A new Markdown file elsewhere needs a line in
  `.loom/allow`, added with the user's agreement.
- `status` in frontmatter is the only record of progress. Closed work stays where it is.
- Check documents with `node .loom/validate.mjs check`.
- Once per clone, enable the commit check: `git config core.hooksPath .loom/hooks`
<!-- loom:end -->
