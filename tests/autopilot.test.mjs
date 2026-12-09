import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Skill text is read with CRLF turned into LF.
const root = fileURLToPath(new URL('..', import.meta.url));
const raw = (...parts) => readFileSync(join(root, ...parts), 'utf8').replace(/\r\n/g, '\n');
const skillRaw = raw('skills', 'loom-autopilot', 'SKILL.md');
const refRaw = raw('skills', 'loom-autopilot', 'references', 'long-runs.md');

test('the description of the skill fits the frontmatter limits', () => {
  const description = skillRaw.match(/^description: (.*)$/m)[1];
  assert.doesNotMatch(description, /: /);
  assert.ok(description.length < 1024);
});

test('the reference has a heading for each of the four harnesses', () => {
  const headings = ['Claude Code', 'Codex', 'OpenCode', 'Kiro'];
  for (const name of headings) {
    const block = refRaw.slice(refRaw.indexOf(`## ${name}\n`)).split(/\n## /)[0];
    assert.ok(block.includes(`## ${name}`), `missing heading ${name}`);
  }
});
