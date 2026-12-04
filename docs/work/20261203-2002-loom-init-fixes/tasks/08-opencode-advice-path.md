---
id: 08
status: done
blocked_by: [02]
owns: [skills/loom-init/scripts/init.mjs, tests/init.test.mjs, skills/loom-init/SKILL.md]
verify: node --test --test-name-pattern="advice" tests/init.test.mjs 2>&1 | grep -E "pass [1-9]" && node -e "const f=require('fs');if(f.readFileSync('skills/loom-init/SKILL.md','utf8').includes('no longer exists')||f.readFileSync('skills/loom-init/scripts/init.mjs','utf8').includes('packaged'))process.exit(1)"
---

# Point the OpenCode harness line at the Codex advice file and drop the install stopgap

## Goal

The setup script names only advice files that exist. Its OpenCode line names the Codex advice file, which
covers OpenCode, and the setup skill no longer carries a workaround for the missing OpenCode file.

## Acceptance

- [x] For an OpenCode line, the harness report names the Codex advice file, and that file exists.
- [x] The script names no OpenCode advice file.
- [x] For Claude Code, Codex and Kiro, the report names each harness's own advice file, and each exists.
- [x] The workaround paragraph in the skill's report step is removed, so the skill reads the advice the script names.
- [x] tests/init.test.mjs has a test whose name contains "advice" that asserts the OpenCode line names the Codex advice file.
- [x] The install step no longer skips a listed skill whose folder is missing. A missing skill now fails setup. The
      filter that skipped such skills was a stopgap for the window before loom-review existed, and task 05 has
      created that folder.
- [x] No other file changes.

## Notes

Decision D4 of the spec: OpenCode's advice is folded into the Codex advice, and its own advice file is removed.

- The advice path is built where the harness report is printed. Map the OpenCode harness to the Codex advice
  file there; keep the same line format, `harness <name>: <folders>; advice in <path>`.
- The workaround to remove is the last two bullets of the report step in the skill, which say the script names
  a missing OpenCode file.
- Run only the named test with the pattern from the verify command. The full test file takes several minutes;
  the lead runs it in the final sync task.

## Evidence

```
$ node --test --test-name-pattern="advice" tests/init.test.mjs 2>&1 | grep -E "pass [1-9]" && node -e "const f=require('fs');if(f.readFileSync('skills/loom-init/SKILL.md','utf8').includes('no longer exists')||f.readFileSync('skills/loom-init/scripts/init.mjs','utf8').includes('packaged'))process.exit(1)"
ℹ pass 1
exit 0
```

