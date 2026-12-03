# Codex

- **Received:** skills in `.agents/skills/` and the loom block in `AGENTS.md`. No agent profile file
  is written in this release.
- **Prepare:** trust the project when Codex asks. `AGENTS.md` is cut off at 32 KiB by default. A
  personal skill of the same name appears beside the repository's one, so remove the reported ones.
- **Use:** mention `$loom-roadmap`, `$loom-interview`, `$loom-spec`,
  `$loom-implement` or `$loom-spec-and-implement`, or pick from `/skills`.
- **Orchestrate:** ask Codex to spawn a subagent for a search or one task. Your own agents are TOML
  files in `.codex/agents/` with `name`, `description`, `developer_instructions` and an optional
  `model`.
- **Docs:** https://learn.chatgpt.com/docs/build-skills and
  https://learn.chatgpt.com/docs/agent-configuration/subagents
