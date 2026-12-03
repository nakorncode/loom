---
id: 20261203-1015-loom-init-project-fit
created: 2026-12-03T10:15:00+07:00
work_item: none
status: current
superseded_by: none
---

# How well does loom-init fit other people's projects, and should it offer presets?

## Question

Does `loom-init` suit repositories shaped differently from this one (private, solo, multi-team,
monorepo, public open source), and should setup offer presets for them? The decision waiting on it is
whether to change `loom-init`.

## Answer

Setup itself succeeded on the four scratch shapes tried, but it fits a single-package repository
with few documents best. In a monorepo, an open-source repository or a repository with a docs tree,
ordinary Markdown files added after setup are refused, because the allowlist records only the files
that existed at setup. The advice to protect the default branch and require code owners does not
suit every plan or team size.

Recommendation, a judgement rather than a finding: do not add exclusive presets named after project
types, because one repository can be several of them at once (a public monorepo run by one person).
Detect what the files already show and ask about independent traits instead:

1. Allowlist packs, added when setup detects the matching sign and the user agrees: community files
   (`CONTRIBUTING.md`, `SECURITY.md`, `CODE_OF_CONDUCT.md`, `CHANGELOG.md`, `.github/**/*.md`),
   workspaces (`**/README.md`, `**/CHANGELOG.md`, `**/AGENTS.md`, `**/CLAUDE.md`,
   `.changeset/*.md`), and documentation trees (`docs/<folder>/**`). The first two need no validator
   change.
2. One question on who merges (alone or reviewed by others), plus the repository's visibility, used
   only to choose the protection advice.
3. A warning when `docs/ROADMAP.md` or `docs/decisions/` already holds something loom did not write.

Several work item roots in one monorepo, and hosts other than GitHub, are larger changes that can
wait until someone needs them.

## Findings

Scratch runs used `init.mjs --source <this checkout> --harnesses claude-code,codex,opencode` on
Windows with Node 24.22.1, at commit f6164cd, followed by `node .loom/validate.mjs check` after
adding files.

| Finding | State | Source |
|---|---|---|
| Setup asks two questions, harnesses and extras (CI, hook, profiles); nothing about visibility, team or layout | verified | `skills/loom-init/SKILL.md` |
| The built-in allowed Markdown covers `README.md`, `AGENTS.md`, `CLAUDE.md` and `GLOSSARY.md` at the root only, plus loom's index, roadmap, skill and profile paths | verified | `skills/loom-init/assets/validate.mjs`, `BUILT_IN` |
| Setup succeeded on a monorepo, an open-source shape, a docs tree and a repository with its own hooks path | verified | scratch runs, exit 0 in all four |
| Monorepo: existing nested files were allowlisted by exact path; a new package `README.md` and `CHANGELOG.md`, a new app `AGENTS.md` and `CLAUDE.md`, and a `.changeset` file were refused | verified | scratch run |
| Monorepo: setup run from a package folder installs at the Git root, and a `docs/work/` tree inside a package is refused | verified | scratch run |
| Open source: `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`, `CHANGELOG.md`, `LICENSE.md`, `.github` issue and pull request templates and `.github/copilot-instructions.md` added after setup were refused | verified | scratch run |
| Allowlist lines for those community and workspace files made both repositories pass, except the package-level `docs/work/` tree | verified | scratch runs repeated with the added lines |
| Docs tree: existing pages, an old decision record and a foreign `docs/ROADMAP.md` were allowlisted; a new page and a new record in the old naming were refused | verified | scratch run |
| An allowlisted `docs/ROADMAP.md` is neither checked nor rewritten, while the `loom-roadmap` skill and the managed block still point at that path | verified | `validate.mjs`, `skills/loom-roadmap/SKILL.md`, `templates/agents-block.md` |
| An existing `core.hooksPath` is left unchanged and reported with the line to add | verified | scratch run |
| The only CI written is a GitHub Actions workflow, and the protection advice names GitHub features | verified | `init.mjs`, `references/protect.md` |
| The managed block and the decision on document language require English documents | verified | `templates/agents-block.md`, decision `20261203-0943-english-repository-documents` |
| Protected branches on GitHub Free are available in public repositories; private ones need a paid plan | verified | https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches |
| Code owners on GitHub Free can be defined in public repositories; private ones need a paid plan | verified | https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners |
| A pull request author cannot approve their own pull request, so a lone maintainer who requires code owner review cannot satisfy it for their own changes | verified | https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/approving-a-pull-request-with-required-reviews (the consequence for a lone maintainer is inferred) |
| GitHub recognises community health files such as `CONTRIBUTING.md` and `SECURITY.md` in `.github`, the root or `docs` | verified | https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/creating-a-default-community-health-file |
| Nested `AGENTS.md` files are the documented practice for monorepos, the nearest one taking precedence | verified | https://agents.md |
| Claude Code discovers skills and instruction files in parent and subdirectories; Codex chains `AGENTS.md` from the Git root down | verified | https://code.claude.com/docs/en/skills, https://code.claude.com/docs/en/memory, https://learn.chatgpt.com/docs/agent-configuration/agents-md |
| spec-kit offers presets chosen by id (`specify init --preset <id>`) that override or extend its commands and templates | verified | https://github.github.io/spec-kit/overview/core.html, https://github.github.io/spec-kit/presets/cli.html (read through a summarising fetch) |
| OpenSpec offers workflow profiles, and keeps multi-repository planning in a separate repository as a beta feature | verified | https://github.com/Fission-AI/OpenSpec (read through a summarising fetch) |
| BMAD-METHOD is configured by module and tool, with no preset for solo, team or monorepo | verified | https://github.com/bmad-code-org/BMAD-METHOD (read through a summarising fetch) |
| How setup behaves on a very large repository, on Linux or macOS, with submodules, or on a host other than GitHub | unverified | run it in each |
| Whether pull requests from forks run the workflow as intended | unverified | open a fork pull request against a repository set up with loom |
| What users of these project shapes want from setup | unverified | have people with such repositories try it |

## Sources

- `skills/loom-init/` and `skills/loom-roadmap/SKILL.md` at commit f6164cd
- Scratch repository runs on 2026-12-03
- https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches
- https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners
- https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/approving-a-pull-request-with-required-reviews
- https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/creating-a-default-community-health-file
- https://agents.md
- https://code.claude.com/docs/en/skills
- https://code.claude.com/docs/en/memory
- https://learn.chatgpt.com/docs/agent-configuration/agents-md
- https://github.github.io/spec-kit/overview/core.html
- https://github.github.io/spec-kit/presets/cli.html
- https://github.com/Fission-AI/OpenSpec
- https://github.com/bmad-code-org/BMAD-METHOD
