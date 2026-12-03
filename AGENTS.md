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
