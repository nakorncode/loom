import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const check = fileURLToPath(new URL('../scripts/check.mjs', import.meta.url));
const listed = (...paths) => execFileSync(process.execPath, [check, '--list', ...paths], { encoding: 'utf8' }).trim();

test('check picks the tests that cover the changed paths', () => {
  assert.equal(listed('docs/ROADMAP.md'), 'none');
  assert.equal(listed('skills/loom-review/SKILL.md', 'skills-lock.json'), 'skills');
  assert.equal(listed('skills/loom-init/SKILL.md'), 'init skills');
  assert.equal(listed('skills/loom-equip/scripts/equip.mjs'), 'equip skills');
  assert.equal(listed('tests/sync.test.mjs'), 'sync');
});

test('check runs the full suite for a path no rule covers', () => {
  assert.equal(listed('docs/ROADMAP.md', 'unknown/file.txt'), 'full suite');
});

test('check knows every test file', () => {
  for (const file of readdirSync(new URL('.', import.meta.url)).filter((name) => name.endsWith('.test.mjs')))
    assert.equal(listed(`tests/${file}`), file.replace('.test.mjs', ''));
});
