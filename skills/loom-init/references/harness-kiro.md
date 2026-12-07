# Kiro

- **Received:** skills in `.kiro/skills/` (copies of `.agents/skills/`), and the loom block in
  `AGENTS.md`, which Kiro reads as project instructions at the workspace root and in subdirectories.
  Kiro's own steering folder is `.kiro/steering/`; loom does not write there.
- **Skill loading:** the default agent loads `.kiro/skills/` without configuration. A custom agent does
  not, so add the skill resource `skill://.kiro/skills/**/SKILL.md` to that agent's configuration.
- **Prepare:** open the repository in Kiro and confirm the agent in use. If the agent is custom, check
  that the resource above is present before relying on the loom skills. A personal skill of the same
  name may shadow the repository's, so remove or rename the ones reported.
- **Use:** ask Kiro for the skill by its name, for example `loom-interview`, and check its skill list
  when a name is not found.
- **Docs:** https://kiro.dev/docs/skills/ and https://kiro.dev/docs/steering/
