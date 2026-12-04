import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const script = fileURLToPath(new URL('../scripts/sync-skills.mjs', import.meta.url));

test('sync refreshes the copies, removes renamed skills and leaves other skills alone', (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'loom-sync-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  execFileSync('git', ['-C', dir, 'init', '-q']);
  const write = (path, content) => {
    mkdirSync(dirname(join(dir, path)), { recursive: true });
    writeFileSync(join(dir, path), content);
  };
  const read = (path) => readFileSync(join(dir, path), 'utf8').replace(/\r\n/g, '\n');
  const skill = (name, body) => `---\nname: ${name}\ndescription: Test skill. Use when testing.\n---\n${body}\n`;

  write('skills/loom-a/SKILL.md', skill('loom-a', 'new'));
  write('skills/loom-init/SKILL.md', skill('loom-init', 'init'));
  write('skills/loom-init/assets/validate.mjs', '// fresh\n');
  write('.loom/validate.mjs', '// stale\n');
  write('.loom/config.json', '{"harnesses":["claude-code","codex"]}\n');
  for (const base of ['.agents/skills', '.claude/skills']) {
    write(`${base}/loom-a/SKILL.md`, skill('loom-a', 'old'));
    write(`${base}/loom-a/stale.txt`, 'stale\n');
    write(`${base}/loom-renamed/SKILL.md`, skill('loom-renamed', 'old'));
    write(`${base}/mine/SKILL.md`, skill('mine', 'mine'));
  }
  const entry = { computedHash: '0', installMode: 'copy', source: '.', sourceType: 'local' };
  write('skills-lock.json', JSON.stringify({ skills: { 'loom-a': entry, 'loom-renamed': entry }, version: 2 }));
  mkdirSync(join(dir, 'scripts'));
  copyFileSync(script, join(dir, 'scripts/sync-skills.mjs'));

  const out = spawnSync(process.execPath, ['scripts/sync-skills.mjs'], { cwd: dir, encoding: 'utf8' });
  assert.equal(out.status, 0, out.stdout + out.stderr);
  for (const base of ['.agents/skills', '.claude/skills']) {
    assert.equal(read(`${base}/loom-a/SKILL.md`), skill('loom-a', 'new'));
    assert.ok(!existsSync(join(dir, base, 'loom-a/stale.txt')));
    assert.ok(!existsSync(join(dir, base, 'loom-renamed')));
    assert.ok(!existsSync(join(dir, base, 'loom-init')));
    assert.ok(existsSync(join(dir, base, 'mine/SKILL.md')));
  }
  const locked = JSON.parse(read('skills-lock.json')).skills;
  assert.deepEqual(Object.keys(locked).sort(), ['loom-a']);
  assert.match(locked['loom-a'].computedHash, /^[0-9a-f]{64}$/);
  assert.equal(read('.loom/validate.mjs'), '// fresh\n');
});

test('sync refuses a lock entry name that is not a skill name', (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'loom-sync-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const write = (path, content) => {
    mkdirSync(dirname(join(dir, path)), { recursive: true });
    writeFileSync(join(dir, path), content);
  };
  write('skills/loom-a/SKILL.md', 'a\n');
  write('.loom/config.json', '{"harnesses":["codex"]}\n');
  write('keep/file.txt', 'keep\n');
  write('skills-lock.json', JSON.stringify({ skills: { 'loom-/../../../keep': { source: '.' } }, version: 2 }));
  mkdirSync(join(dir, 'scripts'));
  copyFileSync(script, join(dir, 'scripts/sync-skills.mjs'));
  const out = spawnSync(process.execPath, ['scripts/sync-skills.mjs'], { cwd: dir, encoding: 'utf8' });
  assert.equal(out.status, 1, out.stdout + out.stderr);
  assert.match(out.stderr, /not skill names/);
  assert.ok(existsSync(join(dir, 'keep/file.txt')));
});

test('sync refreshes the Kiro folder, removes renamed skills from it and leaves other skills alone', (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'loom-sync-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  execFileSync('git', ['-C', dir, 'init', '-q']);
  const write = (path, content) => {
    mkdirSync(dirname(join(dir, path)), { recursive: true });
    writeFileSync(join(dir, path), content);
  };
  const read = (path) => readFileSync(join(dir, path), 'utf8').replace(/\r\n/g, '\n');
  const skill = (name, body) => `---\nname: ${name}\ndescription: Test skill. Use when testing.\n---\n${body}\n`;
  const bases = ['.agents/skills', '.claude/skills', '.kiro/skills'];

  write('skills/loom-a/SKILL.md', skill('loom-a', 'new'));
  write('skills/loom-init/SKILL.md', skill('loom-init', 'init'));
  write('skills/loom-init/assets/validate.mjs', '// fresh\n');
  write('.loom/validate.mjs', '// stale\n');
  write('.loom/config.json', '{"harnesses":["claude-code","codex","kiro"]}\n');
  for (const base of bases) {
    write(`${base}/loom-a/SKILL.md`, skill('loom-a', 'old'));
    write(`${base}/loom-a/stale.txt`, 'stale\n');
    write(`${base}/loom-renamed/SKILL.md`, skill('loom-renamed', 'old'));
    write(`${base}/mine/SKILL.md`, skill('mine', 'mine'));
  }
  const entry = { computedHash: '0', installMode: 'copy', source: '.', sourceType: 'local' };
  write('skills-lock.json', JSON.stringify({ skills: { 'loom-a': entry, 'loom-renamed': entry }, version: 2 }));
  mkdirSync(join(dir, 'scripts'));
  copyFileSync(script, join(dir, 'scripts/sync-skills.mjs'));

  const out = spawnSync(process.execPath, ['scripts/sync-skills.mjs'], { cwd: dir, encoding: 'utf8' });
  assert.equal(out.status, 0, out.stdout + out.stderr);
  for (const base of bases) {
    assert.equal(read(`${base}/loom-a/SKILL.md`), skill('loom-a', 'new'));
    assert.ok(!existsSync(join(dir, base, 'loom-a/stale.txt')));
    assert.ok(!existsSync(join(dir, base, 'loom-renamed')));
    assert.ok(!existsSync(join(dir, base, 'loom-init')));
    assert.ok(existsSync(join(dir, base, 'mine/SKILL.md')));
  }
  const locked = JSON.parse(read('skills-lock.json')).skills;
  assert.deepEqual(Object.keys(locked).sort(), ['loom-a']);
  assert.equal(read('.loom/validate.mjs'), '// fresh\n');
});

test('sync leaves the Kiro folder alone when Kiro is not configured', (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'loom-sync-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  execFileSync('git', ['-C', dir, 'init', '-q']);
  const write = (path, content) => {
    mkdirSync(dirname(join(dir, path)), { recursive: true });
    writeFileSync(join(dir, path), content);
  };
  const read = (path) => readFileSync(join(dir, path), 'utf8').replace(/\r\n/g, '\n');
  const skill = (name, body) => `---\nname: ${name}\ndescription: Test skill. Use when testing.\n---\n${body}\n`;

  write('skills/loom-a/SKILL.md', skill('loom-a', 'new'));
  write('skills/loom-init/SKILL.md', skill('loom-init', 'init'));
  write('skills/loom-init/assets/validate.mjs', '// fresh\n');
  write('.loom/validate.mjs', '// stale\n');
  write('.loom/config.json', '{"harnesses":["claude-code","codex"]}\n');
  write('.kiro/skills/loom-a/SKILL.md', skill('loom-a', 'old'));
  write('.kiro/skills/mine/SKILL.md', skill('mine', 'mine'));
  const entry = { computedHash: '0', installMode: 'copy', source: '.', sourceType: 'local' };
  write('skills-lock.json', JSON.stringify({ skills: { 'loom-a': entry }, version: 2 }));
  mkdirSync(join(dir, 'scripts'));
  copyFileSync(script, join(dir, 'scripts/sync-skills.mjs'));

  const out = spawnSync(process.execPath, ['scripts/sync-skills.mjs'], { cwd: dir, encoding: 'utf8' });
  assert.equal(out.status, 0, out.stdout + out.stderr);
  assert.equal(read('.kiro/skills/loom-a/SKILL.md'), skill('loom-a', 'old'));
  assert.ok(existsSync(join(dir, '.kiro/skills/mine/SKILL.md')));
});
