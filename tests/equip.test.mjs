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

const SKILL = '---\nname: mine\ndescription: Mine. Use when testing.\n---\nbody\n';

test('sync copies to Kiro and Claude Code folders when both are configured', (t) => {
  const dir = repo(t);
  write(dir, '.loom/config.json', '{"harnesses":["claude-code","kiro"]}\n');
  write(dir, '.agents/skills/mine/SKILL.md', SKILL);
  const out = run(dir, 'sync', 'mine');
  assert.equal(out.status, 0, out.stdout + out.stderr);
  assert.ok(existsSync(join(dir, '.kiro/skills/mine/SKILL.md')));
  assert.ok(existsSync(join(dir, '.claude/skills/mine/SKILL.md')));
});

test('sync copies only to Kiro folder when only Kiro is configured', (t) => {
  const dir = repo(t);
  write(dir, '.loom/config.json', '{"harnesses":["kiro"]}\n');
  write(dir, '.agents/skills/mine/SKILL.md', SKILL);
  const out = run(dir, 'sync', 'mine');
  assert.equal(out.status, 0, out.stdout + out.stderr);
  assert.ok(existsSync(join(dir, '.kiro/skills/mine/SKILL.md')));
  assert.ok(!existsSync(join(dir, '.claude/skills/mine')));
});

test('sync says nothing to copy when neither Kiro nor Claude Code is configured', (t) => {
  const dir = repo(t);
  write(dir, '.loom/config.json', '{"harnesses":["codex"]}\n');
  write(dir, '.agents/skills/mine/SKILL.md', SKILL);
  const out = run(dir, 'sync', 'mine');
  assert.equal(out.status, 0, out.stdout + out.stderr);
  assert.match(out.stdout, /nothing to copy/);
  assert.ok(!existsSync(join(dir, '.kiro/skills')));
  assert.ok(!existsSync(join(dir, '.claude/skills')));
});

test('check reports a missing Kiro copy', (t) => {
  const dir = repo(t);
  write(dir, '.loom/config.json', '{"harnesses":["kiro"]}\n');
  write(dir, '.agents/skills/mine/SKILL.md', SKILL);
  const out = run(dir, 'check');
  assert.equal(out.status, 1, out.stdout + out.stderr);
  assert.match(out.stdout, /mine: no copy for Kiro in \.kiro\/skills; fix it with equip\.mjs sync mine/);
});

test('check reports a Kiro copy whose content differs', (t) => {
  const dir = repo(t);
  write(dir, '.loom/config.json', '{"harnesses":["kiro"]}\n');
  write(dir, '.agents/skills/mine/SKILL.md', SKILL);
  write(dir, '.kiro/skills/mine/SKILL.md', SKILL.replace('body', 'edited'));
  const out = run(dir, 'check');
  assert.equal(out.status, 1, out.stdout + out.stderr);
  assert.match(out.stdout, /mine: copy for Kiro in \.kiro\/skills differs/);
});

test('check reports a Kiro copy with an extra file', (t) => {
  const dir = repo(t);
  write(dir, '.loom/config.json', '{"harnesses":["kiro"]}\n');
  write(dir, '.agents/skills/mine/SKILL.md', SKILL);
  write(dir, '.kiro/skills/mine/SKILL.md', SKILL);
  write(dir, '.kiro/skills/mine/extra.txt', 'extra\n');
  const out = run(dir, 'check');
  assert.equal(out.status, 1, out.stdout + out.stderr);
  assert.match(out.stdout, /mine: copy for Kiro in \.kiro\/skills differs/);
});

test('check accepts a Kiro copy that differs only in line endings or metadata.json', (t) => {
  const dir = repo(t);
  write(dir, '.loom/config.json', '{"harnesses":["kiro"]}\n');
  write(dir, '.agents/skills/mine/SKILL.md', SKILL);
  write(dir, '.agents/skills/mine/metadata.json', '{"a":1}\n');
  write(dir, '.kiro/skills/mine/SKILL.md', SKILL.replace(/\n/g, '\r\n'));
  const out = run(dir, 'check');
  assert.equal(out.status, 0, out.stdout + out.stderr);
  assert.match(out.stdout, /skills ok/);
});

test('check reports a Kiro copy of a binary file that differs only in bytes invalid as UTF-8', (t) => {
  const dir = repo(t);
  write(dir, '.loom/config.json', '{"harnesses":["kiro"]}\n');
  write(dir, '.agents/skills/mine/SKILL.md', SKILL);
  write(dir, '.kiro/skills/mine/SKILL.md', SKILL);
  write(dir, '.agents/skills/mine/blob.bin', Buffer.from([0x61, 0xff]));
  write(dir, '.kiro/skills/mine/blob.bin', Buffer.from([0x61, 0xfe]));
  const out = run(dir, 'check');
  assert.equal(out.status, 1, out.stdout + out.stderr);
  assert.match(out.stdout, /mine: copy for Kiro in \.kiro\/skills differs/);
});

test('check warns when a personal Kiro skill has the same name', (t) => {
  const dir = repo(t);
  const home = folder(t);
  write(home, '.kiro/skills/mine/SKILL.md', SKILL);
  write(dir, '.loom/config.json', '{"harnesses":["kiro"]}\n');
  write(dir, '.agents/skills/mine/SKILL.md', SKILL);
  write(dir, '.kiro/skills/mine/SKILL.md', SKILL);
  const out = spawnSync(process.execPath, [equip, 'check'], {
    cwd: dir,
    encoding: 'utf8',
    env: { ...process.env, HOME: home, USERPROFILE: home },
  });
  assert.equal(out.status, 0, out.stdout + out.stderr);
  assert.match(out.stdout, /warning: mine is also in ~\/\.kiro\/skills/);
});

test('shadows reports a personal Kiro skill of the same name', (t) => {
  const dir = repo(t);
  const home = folder(t);
  write(home, '.kiro/skills/mine/SKILL.md', SKILL);
  const out = spawnSync(process.execPath, [equip, 'shadows', 'mine'], {
    cwd: dir,
    encoding: 'utf8',
    env: { ...process.env, HOME: home, USERPROFILE: home },
  });
  assert.equal(out.status, 1, out.stdout + out.stderr);
  assert.match(out.stdout, /shadow: .*\.kiro[\\/]skills[\\/]mine/);
});

test('check runs no Git program planted in the repository', { skip: process.platform !== 'win32' }, (t) => {
  const dir = repo(t);
  copyFileSync(process.execPath, join(dir, 'git.exe'));
  const env = { ...process.env };
  delete env.NoDefaultCurrentDirectoryInExePath;
  const out = spawnSync(process.execPath, [equip, 'check'], { cwd: dir, encoding: 'utf8', env });
  assert.equal(out.status, 0, out.stdout + out.stderr);
});
