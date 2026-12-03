# OpenCode

- **Received:** skills in `.agents/skills/` (OpenCode also reads `.claude/skills/`), the loom block in
  `AGENTS.md`, and `.opencode/agents/loom-*.md` when profiles are on.
- **Prepare:** no approval step is documented. Check for personal skills of the same name in the
  user-level skill folders; their precedence is only partly documented.
- **Use:** ask for the skill by name, for example `@loom-interview` or `@loom-spec-and-implement`.
- **Orchestrate:** agents in `.opencode/agents/` with `mode: subagent` take one task or a review;
  write a model as `provider/model` or leave it out.
- **Docs:** https://opencode.ai/docs/skills/ and https://opencode.ai/docs/agents/
