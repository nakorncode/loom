---
name: loom-init
description: Set up a project folder for loom, or refresh its loom instructions. Use when the owner asks to start, initialize or refresh loom in a folder.
license: MIT
disable-model-invocation: true
---

# loom-init

Get a folder ready: ask two questions, write three small files, connect GitHub, then point to the goal. The
owner may not be a developer, so say what each step is for in plain words and keep terms to a minimum. Talk
in the owner's language; working files are English.

## 1. Look

The folder is the one the owner names, otherwise the current folder. Ask which folder when the current one
is a home, desktop, documents, downloads or system folder, or holds several projects. A folder that does not
exist yet is created. A folder inside another repository is asked about before anything is written.

- When `docs/LOOM.md` exists, this is a refresh. Compare the number in its first line with the one in
  `templates/loom.md` beside this file. A higher number in the project means the installed skills are older:
  change nothing and say to update them with `npx skills update -g`. Otherwise rewrite the file from the
  template, keeping its primary language, then go to step 3 for the pointers and the commit. When the file
  has uncommitted changes, show them and ask before rewriting it.
- Otherwise read what is there, so the questions can carry a recommendation.

## 2. Ask

Post both questions in one plain message, each with a recommendation, then wait.

**Q1 - Which language should I talk to you in?** Recommend the language the owner is writing in. Say that
working files are always written in English, and that the owner's own content keeps its language.

**Q2 - Where should the project be kept on GitHub?** GitHub keeps a copy online with the history of every
change.

- **A:** a new private repository (recommended): only you can see it.
- **B:** a new public repository: anyone can see it.
- **C:** a repository you already have: paste its address.
- **D:** only on this computer for now.

For A and B, propose the repository name from the folder name. A folder that already has a remote needs no
Q2: say which one it uses.

## 3. Set up

1. Run `git init` when the folder is not a repository. When Git is missing, say how to install it and stop.
   Then note `git status`, so that you know what was there before you wrote anything. Make sure an author is
   set, as `../loom-github/SKILL.md` section 3 says, also for a project kept only on this computer.
2. Make sure `.gitignore` lists `docs/handoff/`, `.env` and `.env.*`, keeping the lines it has.
3. Write `docs/LOOM.md` from `templates/loom.md`, with the primary language filled in.
4. In `AGENTS.md`, create the file under `# <folder name>` when it is missing, and add this section when it
   is not there:

   ```markdown
   ## loom

   Read `docs/LOOM.md` before you start any work in this project, and follow it.
   ```

   When `AGENTS.md` holds a block between `<!-- loom:start` and `<!-- loom:end -->`, replace that block with
   the section: it is an older loom layout. Say which old documents and skill copies are still in the
   project, and offer to move them as a piece of work. Move nothing now.
5. In `CLAUDE.md`, make sure the lines `@AGENTS.md` and `@docs/LOOM.md` are there, keeping the rest.

Create no other file or folder. Each appears when work needs it.

Commit only what you wrote, as `chore: set up loom`. When one of these files already held uncommitted
edits, or something was already staged, show it and ask before it goes into the commit.

### Files that were already there

When the folder held files that are not committed, they are not on record and not uploaded. Say which they
are, look through them for secrets, credentials and personal data, and offer to commit them, leaving out
what should stay private by adding it to `.gitignore`. Commit them only on a yes, as
`chore: add the existing files`, and say plainly what stays only on this computer.

## 4. GitHub

For A, B or C, follow `../loom-github/SKILL.md`. When it cannot finish, such as when the owner does not want
to sign in now, go on with local commits and say how to connect later.

## 5. Report

Say in a few plain lines what was created, where the project is kept, and what the documents are for. Then
recommend `loom-goal`, to say what the project is for. The alternatives are `loom-do`, to start a piece of
work at once, and `loom-interview`, to talk a large piece of work through first.

Tell the owner to run the next command in a session opened in this folder.
