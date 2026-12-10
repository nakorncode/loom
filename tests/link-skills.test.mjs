import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, lstatSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, readlinkSync, rmSync, symlinkSync, unlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const script = fileURLToPath(new URL('../scripts/link-skills.mjs', import.meta.url));
const repoSkills = fileURLToPath(new URL('../skills', import.meta.url));
const linkType = process.platform === 'win32' ? 'junction' : 'dir';
// Only the skills a person installs are linked; the others live in each repository.
const SKILLS = ['loom-init', 'loom-update'];

const exists = (path) => lstatOrNull(path) !== null;
function lstatOrNull(path) {
  try {
    return lstatSync(path);
  } catch {
    return null;
  }
}
const run = (args) => spawnSync(process.execPath, [script, ...args], { encoding: 'utf8' });

// Unlinks the links in the target first, so removing the sandbox never follows one into the repository.
function sandbox(t) {
  const root = mkdtempSync(join(tmpdir(), 'loom-link-'));
  const target = join(root, 'skills');
  t.after(() => {
    if (existsSync(target)) {
      for (const name of readdirSync(target)) {
        if (lstatSync(join(target, name)).isSymbolicLink()) unlinkSync(join(target, name));
      }
    }
    rmSync(root, { recursive: true, force: true });
  });
  return { root, target };
}

test('links the two personal skills only, and the content reads through the link', (t) => {
  const { target } = sandbox(t);
  const out = run(['--dir', target]);
  assert.equal(out.status, 0, out.stdout + out.stderr);
  assert.deepEqual(readdirSync(target).sort(), SKILLS);
  for (const name of SKILLS) {
    assert.ok(lstatSync(join(target, name)).isSymbolicLink(), name);
    assert.equal(
      readFileSync(join(target, name, 'SKILL.md'), 'utf8'),
      readFileSync(join(repoSkills, name, 'SKILL.md'), 'utf8'),
    );
  }
  assert.match(out.stdout, new RegExp(`link-skills: linked ${SKILLS.length}, already linked 0, removed 0 stale`));
});

test('a second run changes nothing', (t) => {
  const { target } = sandbox(t);
  assert.equal(run(['--dir', target]).status, 0);
  const out = run(['--dir', target]);
  assert.equal(out.status, 0, out.stdout + out.stderr);
  assert.doesNotMatch(out.stdout, /^linked /m);
  assert.doesNotMatch(out.stdout, /^removed /m);
  assert.match(out.stdout, new RegExp(`linked 0, already linked ${SKILLS.length}, removed 0 stale`));
});

test('a real folder with a loom skill name fails the run and changes nothing', (t) => {
  const { target } = sandbox(t);
  const name = 'loom-update';
  assert.ok(SKILLS.includes(name));
  mkdirSync(join(target, name), { recursive: true });
  writeFileSync(join(target, name, 'mine.txt'), 'mine\n');
  const out = run(['--dir', target]);
  assert.equal(out.status, 1, out.stdout + out.stderr);
  assert.match(out.stderr, /loom-update/);
  assert.equal(out.stdout, '');
  assert.equal(readFileSync(join(target, name, 'mine.txt'), 'utf8'), 'mine\n');
  assert.deepEqual(readdirSync(target), [name]);
});

test('a link pointing somewhere else fails the run and changes nothing', (t) => {
  const { root, target } = sandbox(t);
  const name = 'loom-update';
  const elsewhere = join(root, 'elsewhere');
  mkdirSync(elsewhere);
  writeFileSync(join(elsewhere, 'x.txt'), 'x\n');
  mkdirSync(target);
  symlinkSync(elsewhere, join(target, name), linkType);
  const out = run(['--dir', target]);
  assert.equal(out.status, 1, out.stdout + out.stderr);
  assert.match(out.stderr, /loom-update/);
  assert.deepEqual(readdirSync(target), [name]);
  assert.equal(readFileSync(join(elsewhere, 'x.txt'), 'utf8'), 'x\n');
});

test('--remove removes our links and keeps an unrelated folder and link', (t) => {
  const { root, target } = sandbox(t);
  assert.equal(run(['--dir', target]).status, 0);
  const elsewhere = join(root, 'elsewhere');
  mkdirSync(elsewhere);
  writeFileSync(join(elsewhere, 'x.txt'), 'x\n');
  symlinkSync(elsewhere, join(target, 'other'), linkType);
  mkdirSync(join(target, 'mine'));
  writeFileSync(join(target, 'mine', 'SKILL.md'), 'mine\n');

  const out = run(['--dir', target, '--remove']);
  assert.equal(out.status, 0, out.stdout + out.stderr);
  for (const name of SKILLS) assert.equal(exists(join(target, name)), false, name);
  assert.equal(readFileSync(join(target, 'other', 'x.txt'), 'utf8'), 'x\n');
  assert.equal(readFileSync(join(target, 'mine', 'SKILL.md'), 'utf8'), 'mine\n');
  for (const name of SKILLS) {
    assert.ok(existsSync(join(repoSkills, name, 'SKILL.md')), name);
  }
});

test('a stale link into a missing skill is removed', (t) => {
  const { target } = sandbox(t);
  mkdirSync(target);
  const missing = 'loom-missing-for-link-test';
  symlinkSync(join(repoSkills, missing), join(target, missing), linkType);
  const out = run(['--dir', target]);
  assert.equal(out.status, 0, out.stdout + out.stderr);
  assert.match(out.stdout, /^removed loom-missing-for-link-test/m);
  assert.equal(exists(join(target, missing)), false);
  for (const name of SKILLS) assert.ok(lstatSync(join(target, name)).isSymbolicLink(), name);
  assert.ok(!existsSync(join(repoSkills, missing)));
});

test('a link to a repository skill from an earlier run is removed', (t) => {
  const { target } = sandbox(t);
  mkdirSync(target);
  symlinkSync(join(repoSkills, 'loom-guide'), join(target, 'loom-guide'), linkType);
  const out = run(['--dir', target]);
  assert.equal(out.status, 0, out.stdout + out.stderr);
  assert.match(out.stdout, /^removed loom-guide/m);
  assert.deepEqual(readdirSync(target).sort(), SKILLS);
  assert.ok(existsSync(join(repoSkills, 'loom-guide', 'SKILL.md')));
});

test('bad arguments fail with usage on stderr', (t) => {
  const { target } = sandbox(t);
  for (const args of [['--bogus'], ['--dir'], ['--dir', '--remove'], ['extra']]) {
    const out = run(args);
    assert.equal(out.status, 1, args.join(' '));
    assert.match(out.stderr, /usage/);
  }
  assert.equal(existsSync(target), false);
});
