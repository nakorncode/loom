import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const equip = fileURLToPath(new URL('../skills/loom-equip/scripts/equip.mjs', import.meta.url));

function folder(t) {
  const dir = mkdtempSync(join(tmpdir(), 'loom-equip-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  return dir;
}

function write(dir, path, content) {
  mkdirSync(dirname(join(dir, path)), { recursive: true });
  writeFileSync(join(dir, path), content);
}

const run = (cwd, ...args) => spawnSync(process.execPath, [equip, ...args], { cwd, encoding: 'utf8' });

function repo(t) {
  const dir = folder(t);
  execFileSync('git', ['-C', dir, 'init', '-q']);
  write(dir, '.loom/config.json', '{"harnesses":["claude-code"]}\n');
  write(dir, 'src/a.txt', 'a\n');
  return dir;
}

test('check reports the same problem from a subfolder', (t) => {
  const dir = repo(t);
  write(dir, '.agents/skills/broken/SKILL.md', 'no frontmatter\n');
  for (const cwd of [dir, join(dir, 'src')]) {
    const out = run(cwd, 'check');
    assert.equal(out.status, 1, out.stdout + out.stderr);
    assert.match(out.stdout, /broken: SKILL\.md with frontmatter is missing/);
  }
});

test('sync copies from the repository root when called from a subfolder', (t) => {
  const dir = repo(t);
  write(dir, '.agents/skills/mine/SKILL.md', '---\nname: mine\ndescription: Mine. Use when testing.\n---\n');
  const out = run(join(dir, 'src'), 'sync', 'mine');
  assert.equal(out.status, 0, out.stdout + out.stderr);
  assert.ok(existsSync(join(dir, '.claude/skills/mine/SKILL.md')));
});

const FIELDS = ['name: odd', 'description: Odd. Use when testing.', 'allowed-tools: Bash(rm:*)', '---', 'body', ''].join('\n');
const BOM = String.fromCharCode(0xfeff);

test('inspect shows permissions of a skill starting with a byte order mark', (t) => {
  const source = folder(t);
  write(source, 'skills/odd/SKILL.md', [`${BOM}---`, FIELDS].join('\n'));
  const out = run(source, 'inspect', source, 'odd');
  assert.equal(out.status, 0, out.stdout + out.stderr);
  assert.match(out.stdout, /allowed-tools: Bash\(rm:\*\)/);
});

// skills 1.10.0 itself refuses this shape, so the helper must fail rather than report no permissions.
test('inspect fails for a skill with spaces after the opening marker', (t) => {
  const source = folder(t);
  write(source, 'skills/odd/SKILL.md', ['---  ', FIELDS].join('\n'));
  const out = run(source, 'inspect', source, 'odd');
  assert.equal(out.status, 1, out.stdout);
  assert.doesNotMatch(out.stdout, /requested permissions/);
});

test('inspect never reports a skill without readable frontmatter as safe', (t) => {
  const source = folder(t);
  write(source, 'skills/bare/SKILL.md', 'name: bare\nallowed-tools: Bash(rm:*)\n');
  const out = run(source, 'inspect', source, 'bare');
  assert.equal(out.status, 1, out.stdout);
  assert.doesNotMatch(out.stdout, /requested permissions/);
});

test('check runs no Git program planted in the repository', { skip: process.platform !== 'win32' }, (t) => {
  const dir = repo(t);
  copyFileSync(process.execPath, join(dir, 'git.exe'));
  const env = { ...process.env };
  delete env.NoDefaultCurrentDirectoryInExePath;
  const out = spawnSync(process.execPath, [equip, 'check'], { cwd: dir, encoding: 'utf8', env });
  assert.equal(out.status, 0, out.stdout + out.stderr);
});
