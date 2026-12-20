---
id: 20261220-1400-project-skill-folders
created: 2026-12-20T14:00:00+07:00
work_item: 20261220-1400-project-skill-creator
status: current
superseded_by: none
---

# Where do agents read a skill that belongs to one project?

## Question

Which project folders do Claude Code, Codex, Kiro and OpenCode read skills from, and what does Anthropic's
`skill-creator` do? The design of a loom skill that writes project skills waits on it.

## Answer

One folder does not serve all four. `.agents/skills/` serves Codex, OpenCode and Kiro CLI 3.7.1 or later.
Claude Code documents only `.claude/skills/`. Kiro documents `.kiro/skills/`, and its IDE is not documented
for `.agents/skills/`. A personal skill with the same name outranks a project skill in Claude Code.

## Findings

| Finding | State | Source |
|---|---|---|
| Claude Code reads project skills from `.claude/skills/<name>/SKILL.md` | verified | https://code.claude.com/docs/en/skills |
| In Claude Code a personal skill outranks a project skill of the same name | verified | https://code.claude.com/docs/en/skills |
| Claude Code picks up a new project skill in the running session, or after `/reload-skills` | verified | https://code.claude.com/docs/en/skills |
| Claude Code reads `.agents/skills/` | unverified | the page does not name it; try a skill placed only there |
| Codex reads `.agents/skills/` from the working directory up to the repository root | verified | https://learn.chatgpt.com/docs/build-skills |
| Codex reads `.claude/skills/` | unverified | the page does not name it |
| Kiro reads `.kiro/skills/`; Kiro CLI 3.7.1 or later also reads `.agents/skills/` | verified | https://kiro.dev/docs/skills/ |
| Kiro IDE reads `.agents/skills/` | unverified | the page does not say; try it in the IDE |
| OpenCode reads `.opencode/skills/`, `.claude/skills/` and `.agents/skills/` | verified | https://opencode.ai/docs/skills/ |
| `name` is 1 to 64 lowercase letters, digits and hyphens and equals its folder name; `description` is 1 to 1024 characters; `SKILL.md` under 500 lines is recommended | verified | https://agentskills.io/specification |
| Anthropic's `skill-creator` drafts a skill, runs test prompts with and without it, grades them, and tunes the description; it needs Python, sub-agents and the `claude` CLI | verified | https://github.com/anthropics/skills/tree/main/skills/skill-creator |

## Sources

- https://code.claude.com/docs/en/skills
- https://learn.chatgpt.com/docs/build-skills
- https://kiro.dev/docs/skills/
- https://opencode.ai/docs/skills/
- https://agentskills.io/specification
- https://raw.githubusercontent.com/anthropics/skills/main/skills/skill-creator/SKILL.md
