---
name: loom-tools
description: Choose the tools a project works with and keep notes on how to use them. Use when the owner wants to pick software, a programming stack, a command line tool or a service, or when a tool the project relies on is new to you.
license: MIT
---

# loom-tools

Tools are whatever the project is done with: applications, command line tools and services, and for software
the language, framework and data store. Talk in the primary language; working files are English.

## 1. Look

Read `docs/GOAL.md`, the decisions in `docs/decisions/`, the notes in `docs/tools/`, and what the folder and
this machine already use, checked by running their version commands.

## 2. Choose

For a choice not yet made:

1. Follow `../loom-research/SKILL.md` for the candidates: the current version, how well it is maintained, the
   price, whether it runs on this machine, and how widely it is used. Do not rely on memory.
2. Offer two or three options side by side, each with how it fits the goal, what the owner has to learn or
   pay, and its main risk. Include the one the owner named. Recommend one and say why.
3. End the turn and wait. The owner chooses, or says to choose for them.
4. Record it as `docs/decisions/<YYYYMMDD-HHmm>-tools.md` from `../loom-spec/templates/decision.md`. To
   change an earlier choice, write a new record that holds all that still binds and delete the old one.

A tool already in use is recorded as it is, with no proposal to change it unless the owner asks. For a large
change, say what moving would take and what it risks before recommending it.

## 3. Keep notes

For a tool you do not reliably know, write `docs/tools/<tool>.md` from `templates/tool.md` beside this file,
so that any later session can read how to use it. Take each command from official documentation or from
running it, and mark what you did not run.

Ask before installing anything on the machine. When the project is code and now has a command that checks a
change, name it in `AGENTS.md`.

Commit the records and notes as `docs: record the project's tools` and push when there is a remote.

## End

Recommend `loom-plan`; the alternative is `loom-do`, to start the first piece of work.
