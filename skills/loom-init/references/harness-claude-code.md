# Claude Code

- **Received:** skills in `.claude/skills/` (copies of `.agents/skills/`) and `CLAUDE.md` importing
  `AGENTS.md`.
- **Prepare:** open the repository and accept the workspace trust dialog.
- **Personal skills:** one in `~/.claude/skills/` beats the repository's copy of the same name. Look there
  for the installed names before advising, and tell a link from a real folder. A link into a clone of loom
  wins on purpose while that clone is being tried: say that it stays. Only for a real folder, name it and
  advise removing or renaming it.
- **Use:** type `/loom-roadmap`, `/loom-interview`, `/loom-spec`, `/loom-implement` or
  `/loom-guide`.
- **Orchestrate:** keep decisions and commits in the main session and send searches or one task to a
  subagent. Project agents outrank personal ones of the same name; set `model` in the agent file or
  leave it out to inherit.
- **Docs:** https://code.claude.com/docs/en/skills and https://code.claude.com/docs/en/sub-agents
