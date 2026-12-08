import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const raw = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8').replace(/\r\n/g, '\n');

test('the loom-retro skill folder has its instruction file with the right name', () => {
  const path = new URL('../skills/loom-retro/SKILL.md', import.meta.url);
  assert.equal(existsSync(path), true);
  assert.match(raw('skills/loom-retro/SKILL.md'), /^---\n(?:.*\n)*?name: loom-retro\n/m);
});

test('both loom-init install commands name loom-retro in their --skill list', () => {
  const commands = raw('skills/loom-init/SKILL.md').split('\n')
    .filter((line) => line.includes('skills@1.10.0 add nakorncode/loom') && line.includes('--skill '));
  assert.equal(commands.length, 2);
  for (const command of commands) {
    const list = command.split('--skill ')[1].split(' -a ')[0].trim().split(/\s+/);
    assert.ok(list.includes('loom-retro'), `loom-retro missing from --skill list: ${command}`);
  }
});

test('the README skills table has a loom-retro row', () => {
  const rows = raw('README.md').split('\n').filter((line) => line.startsWith('| `loom-retro` |'));
  assert.equal(rows.length, 1);
});
