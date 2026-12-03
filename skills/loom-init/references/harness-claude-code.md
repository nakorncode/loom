# Claude Code

- **Received:** skills in `.claude/skills/` (copies of `.agents/skills/`), `CLAUDE.md` importing
  `AGENTS.md`, and `.claude/agents/loom-*.md` when profiles are on.
- **Prepare:** open the repository and accept the workspace trust dialog. A personal skill of the
  same name beats the repository's, so remove or rename the ones reported.
- **Use:** type `/loom-roadmap`, `/loom-interview`, `/loom-spec`, `/loom-implement` or
  `/loom-spec-and-implement`.
- **Orchestrate:** keep decisions and commits in the main session and send searches or one task to a
  subagent. Project agents outrank personal ones of the same name; set `model` in the agent file or
  leave it out to inherit.
- **Docs:** https://code.claude.com/docs/en/skills and https://code.claude.com/docs/en/sub-agents
