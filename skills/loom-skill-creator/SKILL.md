---
name: loom-skill-creator
description: Create, improve or remove a skill that belongs to one project, so that a repeated way of working is done the same way next time. Use when the owner asks to make, change or delete a skill for this project, or says yes to an offer to make one.
license: MIT
---

# loom-skill-creator

A project skill keeps one way of working for one project. It is committed with the project and never written
to a home folder. Talk in the primary language; working files are English. Make or change one only when the owner
asked for it or agreed to an offer.

## 1. Does it belong in a skill

| The owner wants to keep | Home |
|---|---|
| a short rule that every session must follow | a line in `AGENTS.md` |
| how one tool is used | a note in `docs/tools/`, through `loom-tools` |
| a way of working with several steps, needed again but only at times | a skill |

When one of the first two fits better, say which and why, and wait. Make the skill when the owner insists.

## 2. Understand

Take what the conversation and the project already show: the steps that were done, what the owner corrected,
the commands that worked. Settle what the skill does, when it is to be used and what a finished run looks
like. Ask only what the project cannot answer, as `../loom-do/SKILL.md` section 3 says.

## 3. Name

Lowercase letters, digits and hyphens, at most 64, the same as the folder. Never start it with `loom-`. Read
the names in the project's skill folders and in `~/.claude/skills`, `~/.agents/skills` and `~/.kiro/skills`,
and take none of them: in Claude Code a personal skill wins over a project skill of the same name.

## 4. Write

The skill is `.agents/skills/<name>/SKILL.md`, from `templates/skill.md` beside this file.

- The description is all an agent sees before it opens the skill. One line of at most 1024 characters: what
  the skill does, then "Use when" and the situations in which the owner would want it. Write it in English; an
  agent matches it to a request in any language. Quote it when it holds a colon followed by a space.
- The body is the steps in order, each with what shows that it is done, commands taken from runs that worked,
  and what goes wrong. Name the project's documents rather than copying them. Leave out what a capable agent
  does anyway.
- Keep it under 500 lines; long reference goes in `references/` beside it.
- No secret, password, token or personal data. The repository may be read by others.

Then point to it. Write `.claude/skills/<name>/SKILL.md` from `templates/pointer.md` beside this file, with
the same name, description and any other frontmatter line, such as `disable-model-invocation`, and the
same file at `.kiro/skills/<name>/SKILL.md` when the project has a
`.kiro/` folder.

## 5. Scripts

Add one only when a step must run exactly the same every time and words cannot make it so. It goes in
`scripts/` beside the skill, in a language the project already runs. Before saving, tell the owner in plain
words what it reads, changes and sends, then run it once and see that it did that. A script that loses data,
spends money, uses a secret or sends something out needs a yes first, as `../loom-do/SKILL.md` section 3
says.

## 6. Try it

Give a sub-agent that has none of this conversation one real request, worded as the owner would word it, and
the path of the new `SKILL.md`, and nothing else about the task. Tell it these limits: commit, push, deploy
and send nothing, delete nothing it did not make, and describe such a step instead of running it. When the
task changes files, let it work in a copy of the project in a temporary folder, with the copy's remotes
removed and no secret file in it, and give it the path of the skill inside the copy. Fix the skill where the
agent went wrong or had to guess, and show the owner what the run produced.

Without sub-agents, ask the owner to try it in a new session and say what to type.

The run shows whether the steps are clear, not whether an agent picks the skill up by itself; check the
description against the owner's own words for that.

## 7. Save

Run `git status --ignored` on the skill folder and its pointers. When git ignores a file there, say so and
ask before changing `.gitignore`. Read what is staged: no secret, no personal data and nothing a run left
behind. Commit the whole skill folder and every pointer together, and push, as the git rules of
`docs/LOOM.md` say; without that file, only when the owner asks.

## Improve

Change the file in `.agents/skills/`. When any frontmatter line changes, change every pointer in the same
commit. Try it again when the steps changed.

A skill the owner wrote elsewhere in the project, such as in `.claude/skills/`, can move to
`.agents/skills/`: ask first, move the whole folder, never over a folder that is already there, then write
the pointers as section 4 says.

## Remove

Remove only what is in this project's folders, never a skill in a home folder. Name the skill's folder and
its pointers, and run `git status --ignored` on them. When it shows a file that is not committed or is
ignored, ask before deleting, since a revert cannot bring it back. Delete them in one commit.

## Skills from others

This skill brings none in. It leaves a skill that someone else published, such as one listed in
`skills-lock.json`, as it is; say that the `skills` tool manages it.

## End

Say the skill's name, what it does, what the trial showed and how to call it: `/<name>`, `$<name>` in Codex,
`@<name>` in OpenCode. A running session may need to be opened again to see it.
