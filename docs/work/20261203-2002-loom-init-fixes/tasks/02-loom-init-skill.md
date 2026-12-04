---
id: 02
status: done
blocked_by: [01]
owns: [skills/loom-init/SKILL.md, skills/loom-init/references]
verify: node -e "const f=require('fs');const s=f.readFileSync('skills/loom-init/SKILL.md','utf8');for(const w of ['chore: set up loom','commit-branch-merge','loom-roadmap','loom-interview','Kiro'])if(!s.includes(w))process.exit(1);if(s.includes('--profiles'))process.exit(1);if(f.existsSync('skills/loom-init/references/harness-opencode.md')||!f.existsSync('skills/loom-init/references/harness-kiro.md'))process.exit(1)"
---

# Rewrite the setup skill's questions, report and welcome message for the new setup

## Goal

The setup skill asks in the interview layout, asks the CI provider first, offers the four finish modes and
the four harnesses, reports each harness's advice, commits through the setup script, and then gives a
welcome message in chat only.

## Acceptance

- [x] The questions use the block layout of the interview skill: one numbered block per question, options on
      their own lines, and a recommendation on each.
- [x] The CI provider question comes first and offers off, github and gitlab. The extras question offers only
      the local commit hook.
- [x] The finish question offers the four modes, each with a plain label and a sentence on what it does.
      commit-branch is marked as the default.
- [x] The harness question offers Claude Code, Codex, OpenCode and Kiro.
- [x] The run line uses the harness values, the finish values and the options that still exist. It has no
      profile option.
- [x] For each harness line the script prints, the skill reads that harness's advice file and gives its
      setup advice. The Codex advice also says that OpenCode reads the same folder. The Claude Code advice no
      longer mentions profiles. The Kiro advice file exists and covers Kiro's folder, its reading of the
      instructions file, and its skill-loading note.
- [x] The protection reference uses commit-branch where it names a finish value.
- [x] After the script succeeds, the skill shows git status and the setup commit the script made, or says that
      it made none. Then it gives the welcome message in chat only. The message says what setup did, recommends
      loom-interview and loom-roadmap, and leaves the owner to choose the order.
- [x] The closing next-step block names loom-interview as the recommended command and loom-roadmap as the alternative.
- [x] The skill files hold no Thai text and name no search tool.
- [x] The advice file for OpenCode is deleted, and the advice file for Kiro is added.

## Notes

Decisions D1, D4, D5, D7, D8 and D9 of the spec.

- Copy the question layout from the interview skill; the layout is the same in both skills.
- Kiro facts from the research record 20261204-0653-harness-support-kiro: Kiro's project skills are in
  `.kiro/skills/`; a default agent loads them without configuration; a custom agent needs a skill resource for
  `skill://.kiro/skills/**/SKILL.md`; Kiro reads `AGENTS.md` at the workspace root and in subdirectories; its own
  steering folder is `.kiro/steering/`. Sources: https://kiro.dev/docs/skills/ and https://kiro.dev/docs/steering/.
- The advice files are in the references folder of the setup skill. Claude Code's advice keeps its skill and
  instruction lines and loses the profile line. Codex's advice gains the OpenCode line. Protection advice stays.
- The welcome message is chat text, not a file (D1). The skill's own text stays English.
- The setup commit is made by the script (task 01). The skill reports the commit or the note, and it does not
  commit itself.

## Evidence

```
$ node -e "const f=require('fs');const s=f.readFileSync('skills/loom-init/SKILL.md','utf8');for(const w of ['chore: set up loom','commit-branch-merge','loom-roadmap','loom-interview','Kiro'])if(!s.includes(w))process.exit(1);if(s.includes('--profiles'))process.exit(1);if(f.existsSync('skills/loom-init/references/harness-opencode.md')||!f.existsSync('skills/loom-init/references/harness-kiro.md'))process.exit(1)"
exit 0
```

