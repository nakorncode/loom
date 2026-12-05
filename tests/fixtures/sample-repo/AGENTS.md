# sample

<!-- loom:start v:1 -->
## Working with loom

Specs, tasks and decisions live in the repository. Chat in the user's language; write documents in
English.

| To | Use the skill |
|---|---|
| settle open questions | `loom-interview` |
| write a spec and its tasks | `loom-spec` |
| work the tasks | `loom-implement` |
| write the spec and do the work in one run | `loom-spec-and-implement` |
| investigate a question | `loom-research` |
| pass work to another session | `loom-handoff` |
| manage this repository's skills | `loom-equip` |

- Documents: `docs/work/<id>/` (`spec.md`, `interview.md`, `tasks/NN-slug.md`, `review.md`,
  `questions.md`), `docs/decisions/`, `docs/research/`, `docs/handoff/`, `GLOSSARY.md`. `<id>` is
  `YYYYMMDD-HHmm-<slug>`.
- Create only the files the current task needs. A new Markdown file elsewhere needs a line in
  `.loom/allow`, added with the user's agreement.
- `status` in frontmatter is the only record of progress. Closed work stays where it is.
- Check documents with `node .loom/validate.mjs check`.
<!-- loom:end -->
