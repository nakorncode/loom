# Choices

Choices made for you that wait for a check. Run `loom-confirm` to answer them. An answered choice leaves
this file.

Highest id used: C4

## C1 - An idea is written in the owner's words and language

- Work: 20261221-1142-keep-ideas
- Date: 2026-12-21
- Chosen: the idea text keeps the owner's language, as content the owner hands over to be kept.
- Instead of: translating every idea to English like other working files.
- Why unsure: translating can lose detail; if English was wanted, later rows need translating.

## C2 - Small work in a worktree gets its own branch

- Work: 20261229-1554-worktree-for-parallel-work
- Date: 2026-12-29
- Chosen: a branch `loom/<id>`, merged back and deleted like large work.
- Instead of: committing from a detached worktree with no branch.
- Why unsure: the earlier rule said small work goes on the default branch.

## C3 - A worktree made with plain git sits inside the project

- Work: 20261229-1554-worktree-for-parallel-work
- Date: 2026-12-29
- Chosen: `.worktrees/`, listed in `.git/info/exclude`.
- Instead of: a folder beside the project.
- Why unsure: a tool that scans the whole folder may pick the copy up.

## C4 - A worktree may get a copy of a local settings file

- Work: 20261229-1554-worktree-for-parallel-work
- Date: 2026-12-29
- Chosen: copy it only when a check cannot run without it, and never commit it.
- Instead of: never copying, or asking each time.
- Why unsure: such a file can hold a secret, here copied within the same project.
