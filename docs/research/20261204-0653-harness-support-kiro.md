---
id: 20261204-0653-harness-support-kiro
created: 2026-12-04T06:53:29+07:00
work_item: 20261203-2002-loom-init-fixes
status: current
superseded_by: none
---

# Which harnesses should loom-init support beyond Claude Code, Codex and OpenCode, and where does each read skills?

## Question

Which coding-agent harnesses, such as Kiro, should `loom-init` set up in addition to the three it
supports now? The decision waiting on it is interview question Q3 and the harness list in
`init.mjs`, which accepts only `claude-code`, `codex` and `opencode`.

## Answer

Several well-known harnesses, among them Cursor, GitHub Copilot, Gemini CLI, Cline and Amp, read project
skills from `.agents/skills/`, the folder `codex` already installs to, so they need no new target. Others
read their own folder: Claude Code, Kiro CLI, Windsurf and Roo Code among them. Kiro CLI is the one
that needs a new target, since its project skills live in `.kiro/skills/`. Kiro also reads `AGENTS.md`,
so the managed block loom writes already reaches it. Windsurf, Cline and Roo Code read `AGENTS.md` too.
Gemini CLI does not by default, and Cursor is unverified.

## Findings

Source for the table of agents and folders: the `docs/agents.md` file of the `skills@1.10.0` package,
the version `init.mjs` pins, read from the npm cache on this machine.

| Finding | State | Source |
|---|---|---|
| Project skill folder `.agents/skills/` is shared by Amp, Replit, Universal, Antigravity, Cline, Codex, Dexto, fx, Kimi Code CLI, Loaf, Pi, Sarvam Code, Warp, Zed, Cursor, Deep Agents, Droid, Firebender, Gemini CLI, GitHub Copilot, Kilo Code, OpenCode and PromptScript | verified | skills@1.10.0 `docs/agents.md`, agent table |
| Claude Code's project folder is `.claude/skills/` | verified | skills@1.10.0 `docs/agents.md` |
| Kiro CLI's project folder is `.kiro/skills/`, and its default agent loads it without configuration; a custom agent needs a `skill://.kiro/skills/**/SKILL.md` resource | verified | skills@1.10.0 `docs/agents.md`, note on Kiro CLI, which links kiro.dev |
| Windsurf uses `.windsurf/skills/`; Roo Code uses `.roo/skills/`; Trae uses `.trae/skills/`; Junie uses `.junie/skills/`; Continue uses `.continue/skills/`; Goose uses `.goose/skills/` | verified | skills@1.10.0 `docs/agents.md` |
| Cursor, GitHub Copilot, Gemini CLI, Cline, Amp and Kilo Code read `.agents/skills/` for project skills, the same folder Codex uses | verified | skills@1.10.0 `docs/agents.md` |
| `skills add` accepts `kiro-cli` as an `--agent` value | verified | skills@1.10.0 `docs/agents.md` (table); not yet run in a scratch project |
| Installing the loom skills for Kiro would write into `.kiro/skills/` through the same `skills` CLI | unverified | run `skills add ... -a kiro-cli --copy` in a scratch repository |
| Kiro CLI's project skill folder is `.kiro/skills/` | verified | https://kiro.dev/docs/skills/ |
| Kiro CLI reads `AGENTS.md` at the workspace root, and also in subdirectories, as project instructions; its own steering folder is `.kiro/steering/` | verified | https://kiro.dev/docs/steering/ |
| Windsurf reads `AGENTS.md` at the workspace root and in each directory between the root and the working directory | verified | https://docs.devin.ai/desktop/cascade/agents-md (the Windsurf docs address redirects here; the page is not on windsurf.com) |
| Cline reads a root `AGENTS.md`, and a global `~/.agents/AGENTS.md` | verified | https://docs.cline.bot/customization/cline-rules (nested files not verified) |
| Roo Code reads `AGENTS.md` or `AGENT.md` at the workspace root | verified | https://roocodeinc.github.io/Roo-Code/features/custom-instructions (the docs.roocode.com address redirects here) |
| Gemini CLI does not read `AGENTS.md` by default; it reads `GEMINI.md` unless `context.fileName` is changed | verified | https://geminicli.com/docs/cli/gemini-md/ |
| GitHub Copilot reads `AGENTS.md` on some surfaces only (VS Code Chat, cloud agent, code review, CLI), not on GitHub.com Copilot Chat; its own file is `.github/copilot-instructions.md` | verified | https://docs.github.com/en/copilot/reference/custom-instructions-support (whether the nearest file or only the root one is used is not stated) |
| Cursor reads `AGENTS.md` | unverified | the only evidence is a search snippet; the Cursor rules pages redirected to a non-Cursor domain and were not followed |

## Sources

- `docs/agents.md` in the `skills@1.10.0` package (npm cache copy on this machine), the supported-agents
  table and the Kiro CLI note
- https://kiro.dev/docs/skills/
- https://kiro.dev/docs/steering/
- https://docs.devin.ai/desktop/cascade/agents-md
- https://docs.cline.bot/customization/cline-rules
- https://roocodeinc.github.io/Roo-Code/features/custom-instructions
- https://geminicli.com/docs/cli/gemini-md/
- https://docs.github.com/en/copilot/reference/custom-instructions-support

## Recommendation

Judgement, not a finding: add `kiro` as a fourth harness. Its skills need the `kiro-cli` target, and
it reads `AGENTS.md`, which loom already writes. The other harnesses read `AGENTS.md` too, but their
skills sit in folders the current `codex` target does not cover, so each would need its own target. Add
them only when a contributor uses them. Windsurf, Roo Code and Cline are the next candidates, and Gemini
CLI would need `GEMINI.md` or a configuration change.
