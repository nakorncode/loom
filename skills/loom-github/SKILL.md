---
name: loom-github
description: Connect a project to GitHub - install the gh tool, guide the sign-in, and create or link a repository. Use when the owner wants the project on GitHub, when a push fails for lack of a remote or a login, or when loom-init asks for it.
license: MIT
---

# loom-github

Get the project onto GitHub for an owner who may never have used it. Explain each step in plain words in the
primary language; working files are English. Skip any step that is already done.

## 1. Tool

Run `gh --version`. When it is missing, ask before installing, then use the system's installer:
`winget install --id GitHub.cli` on Windows, `brew install gh` on macOS, and the official instructions at
<https://cli.github.com> elsewhere. A new terminal may be needed before `gh` is found.

## 2. Sign in

Run `gh auth status`. When not signed in, the owner does this themselves, because it is interactive:

1. When they have no account, they create one at <https://github.com>.
2. They run `gh auth login` in their own terminal and choose GitHub.com, HTTPS, and sign in with the web
   browser.
3. They say when it is done, and you check with `gh auth status` again.

Never ask for a password or a token in chat, and never write one into a file.

Then run `gh auth setup-git`, so that pushes use the same sign-in.

## 3. Author

Run `git config user.name` and `git config user.email`. When either is missing, set it for this repository
only. For the address, propose the private one of the account, `<id>+<login>@users.noreply.github.com`, with
the values from `gh api user`; without a sign-in, ask what name and address to use.

Before anything goes to a public repository, check the addresses in `git log --format=%ae` and
`git config user.email`. When one is a personal address, say that it will be visible to anyone and offer the
private one before the first push.

## 4. Repository

Run `git init` when the folder is not a repository, and make sure `.gitignore` lists `docs/handoff/`,
`.env` and `.env.*`. When nothing is committed yet, stage files by name, not all at once. Before the first
push, look through everything that will be uploaded, the history (`git log -p`) as well as the files, and
stop when it holds a secret, a credential or personal data: deleting a file does not remove it from history.

Check `git remote -v` first. A project that already has a remote keeps it.

- **New:** `gh repo create <name> --private --source=. --remote=origin --push`. Use `--public` only when the
  owner chose public in this conversation.
- **Existing:** run `gh repo view <address> --json visibility,viewerPermission`. Stop when the owner cannot
  write to it. When it is public, say so and get a yes before pushing. Then
  `git remote add origin <https address>` and `git fetch`. When the repository online is empty, run
  `git push -u origin HEAD`. When it already has commits, say what it holds and ask how to combine them.
  Never force-push.

## 5. Report

Give the address of the repository, say whether it is private or public, and say that from now on loom saves
and uploads each step by itself. Then recommend what the project needs next, usually `loom-goal`.
