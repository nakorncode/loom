# Agents

- **Covered:** Codex, Antigravity, OpenCode, Hermes, GitHub Copilot, Gemini CLI, Kilo Code, Warp,
  Windsurf, Qwen Code, Mistral Vibe, and Cursor (not verified).
- **Received:** skills in `.agents/skills/` and the loom block in `AGENTS.md`. OpenCode reads the same
  `.agents/skills/` folder, so its skills arrive here too and it needs no advice file of its own.
- **Prepare:** trust the project when Codex asks. `AGENTS.md` is cut off at 32 KiB by default. A
  personal skill of the same name appears beside the repository's one, so remove the reported ones.
- **Use:** mention `$loom-roadmap`, `$loom-interview`, `$loom-spec`,
  `$loom-implement` or `$loom-guide`, or pick from `/skills`.
- **Orchestrate:** ask Codex to spawn a subagent for a search or one task. Your own agents are TOML
  files in `.codex/agents/` with `name`, `description`, `developer_instructions` and an optional
  `model`.
- **Docs:** https://learn.chatgpt.com/docs/build-skills and
  https://learn.chatgpt.com/docs/agent-configuration/subagents
