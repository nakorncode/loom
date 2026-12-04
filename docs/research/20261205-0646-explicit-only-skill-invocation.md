---
id: 20261205-0646-explicit-only-skill-invocation
created: 2026-12-05T06:46:00+07:00
work_item: 20261205-0636-decision-flow-and-skill-goals
status: current
superseded_by: none
---

# How each supported harness marks a project skill explicit-only

## Question

How can a project skill be invoked by the user only, in Claude Code, Codex, OpenCode and Kiro? The
skill helper's create step waits on it.

## Answer

Claude Code and OpenCode read `disable-model-invocation: true` in the frontmatter of `SKILL.md`. Codex
reads `policy.allow_implicit_invocation: false` from `agents/openai.yaml` inside the skill folder. No
documented way was found for Kiro.

## Findings

| Finding | State | Source |
|---|---|---|
| Claude Code: `disable-model-invocation: true` in the frontmatter stops Claude invoking the skill on its own, and the user can still call it by name | verified | https://code.claude.com/docs/en/skills |
| Codex: `policy.allow_implicit_invocation: false` in `agents/openai.yaml` turns implicit invocation off, the default being true, and explicit invocation still works | verified | https://learn.chatgpt.com/docs/build-skills, reached through the redirect from developers.openai.com/codex/skills |
| OpenCode: `disable-model-invocation: true`, or `opencode/autoinvoke: false` under `metadata`, turns automatic invocation off, and the user can still mention the skill | verified | https://opencode.ai/docs/skills, read through a summarizing fetch |
| OpenCode: whether the model can still load such a skill by its id through the skill tool | unverified | a run of OpenCode with such a skill |
| Kiro: its skills page lists no setting that turns automatic activation off | unverified | https://kiro.dev/docs/skills/ lists none; Kiro's agent configuration documentation or a run of Kiro would settle it |

## Sources

- https://code.claude.com/docs/en/skills
- https://learn.chatgpt.com/docs/build-skills
- https://opencode.ai/docs/skills
- https://kiro.dev/docs/skills/
