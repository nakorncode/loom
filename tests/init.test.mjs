import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const init = join(root, 'skills/loom-init/scripts/init.mjs');
const SKILLS = ['loom-shape', 'loom-spec', 'loom-do', 'loom-spec-and-do', 'loom-research', 'loom-handoff', 'loom-equip'];

function folder(t, prefix) {
  const dir = mkdtempSync(join(tmpdir(), prefix));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  return dir;
}

function write(dir, path, content) {
  mkdirSync(dirname(join(dir, path)), { recursive: true });
  writeFileSync(join(dir, path), content);
}

const read = (dir, path) => readFileSync(join(dir, path), 'utf8');
const git = (dir, ...args) => execFileSync('git', ['-C', dir, ...args], { encoding: 'utf8' });

function setup(t, files = {}) {
  const dir = folder(t, 'loom-target-');
  git(dir, 'init', '-q');
  git(dir, 'config', 'user.email', 'test@example.invalid');
  git(dir, 'config', 'user.name', 'test');
  for (const [path, content] of Object.entries(files)) write(dir, path, content);
  return dir;
}

function commit(dir, message) {
  git(dir, 'add', '-A');
  git(dir, 'commit', '-qm', message);
}

const run = (dir, ...args) => spawnSync(process.execPath, [init, '--source', root, ...args], { cwd: dir, encoding: 'utf8' });

const ALL = ['--harnesses', 'claude-code,codex,opencode'];

test('initializes an empty repository, and a second run changes nothing', (t) => {
  const dir = setup(t);
  const first = run(dir, ...ALL);
  assert.equal(first.status, 0, first.stdout + first.stderr);
  for (const name of SKILLS) {
    assert.ok(existsSync(join(dir, '.agents/skills', name, 'SKILL.md')), name);
    assert.ok(existsSync(join(dir, '.claude/skills', name, 'SKILL.md')), name);
  }
  assert.ok(!existsSync(join(dir, '.agents/skills/loom-init')));
  assert.equal(read(dir, 'CLAUDE.md'), '@AGENTS.md\n');
  assert.equal(git(dir, 'config', 'core.hooksPath').trim(), '.loom/hooks');
  assert.ok(existsSync(join(dir, '.github/workflows/loom.yml')));
  assert.ok(!existsSync(join(dir, '.claude/agents')));
  commit(dir, 'init');
  assert.match(git(dir, 'ls-files', '--stage', '.loom/hooks/pre-commit'), /^100755/);

  const second = run(dir);
  assert.equal(second.status, 0, second.stdout + second.stderr);
  assert.match(second.stdout, /nothing to change/);
  assert.equal(git(dir, 'status', '--porcelain'), '');
});

test('existing documents keep passing, and CLAUDE.md gains only the import line', (t) => {
  const files = {
    'CLAUDE.md': '# Rules\r\n\r\nKeep it small.\r\n',
    'AGENTS.md': '# Agents\n\nExisting text.\n',
    'docs/guides/api.md': '# API\n',
    'docs/research/20260101-0900-old.md': '# no frontmatter\n',
    'docs/decisions/0001-old.md': '# old\n',
    'plans/auth.md': '# plan\n',
    '.agents/skills/mine/SKILL.md': 'a\n',
    '.claude/skills/mine/SKILL.md': 'b\n',
  };
  const dir = setup(t, files);
  commit(dir, 'before');
  const out = run(dir, ...ALL);
  assert.equal(out.status, 0, out.stdout + out.stderr);
  assert.equal(read(dir, 'CLAUDE.md'), `${files['CLAUDE.md']}@AGENTS.md\r\n`);
  assert.ok(read(dir, 'AGENTS.md').startsWith(files['AGENTS.md']));
  assert.match(read(dir, '.loom/allow'), /^docs\/guides\/api\.md$/m);
  commit(dir, 'loom');
  assert.match(run(dir).stdout, /nothing to change/);
  assert.equal(read(dir, 'AGENTS.md').match(/loom:start/g).length, 1);

  write(dir, 'TODO.md', '# todo\n');
  git(dir, 'add', 'TODO.md');
  const refused = spawnSync('git', ['-C', dir, 'commit', '-m', 'stray'], { encoding: 'utf8' });
  assert.notEqual(refused.status, 0, 'the hook should refuse a stray file');
  assert.match(refused.stderr, /TODO\.md/);
});

test('extras can be switched off, profiles on with a chosen model', (t) => {
  const dir = setup(t);
  const out = run(dir, '--harnesses', 'opencode', '--ci', 'off', '--hook', 'off', '--profiles', 'on', '--model', 'acme/small');
  assert.equal(out.status, 0, out.stdout + out.stderr);
  assert.ok(!existsSync(join(dir, '.github')));
  assert.ok(!existsSync(join(dir, '.loom/hooks')));
  assert.ok(!existsSync(join(dir, '.claude')));
  assert.ok(!existsSync(join(dir, 'CLAUDE.md')));
  assert.match(read(dir, '.opencode/agents/loom-reviewer.md'), /^model: acme\/small$/m);
});

test('refuses to run without a harness choice', (t) => {
  const out = run(setup(t));
  assert.equal(out.status, 1);
  assert.match(out.stderr, /--harnesses is required/);
});

test('a clone without the hook still gets a stray file refused by the CI command', (t) => {
  const dir = setup(t);
  assert.equal(run(dir, ...ALL).status, 0);
  commit(dir, 'init');
  const clone = folder(t, 'loom-clone-');
  execFileSync('git', ['clone', '-q', dir, clone]);
  write(clone, 'TODO.md', '# todo\n');
  git(clone, '-c', 'user.email=t@example.invalid', '-c', 'user.name=t', 'add', '-A');
  git(clone, '-c', 'user.email=t@example.invalid', '-c', 'user.name=t', 'commit', '-qm', 'stray');
  const command = read(clone, '.github/workflows/loom.yml').match(/- run: node (\S+) (\S+)\s*$/);
  const out = spawnSync(process.execPath, command.slice(1), { cwd: clone, encoding: 'utf8' });
  assert.equal(out.status, 1);
  assert.match(out.stderr, /TODO\.md/);
});

test('a rerun upgrades an older validator and keeps a newer one', (t) => {
  const dir = setup(t);
  assert.equal(run(dir, ...ALL).status, 0);
  const current = read(dir, '.loom/validate.mjs');
  const withVersion = (v) => current.replace(/const VERSION = '[\d.]+';/, `const VERSION = '${v}';`);
  write(dir, '.loom/validate.mjs', withVersion('0.0.1'));
  assert.match(run(dir).stdout, /updated \.loom\/validate\.mjs/);
  assert.equal(read(dir, '.loom/validate.mjs'), current);
  write(dir, '.loom/validate.mjs', withVersion('0.10.0'));
  assert.match(run(dir).stdout, /newer than this loom-init/);
  assert.equal(read(dir, '.loom/validate.mjs'), withVersion('0.10.0'));
});

test('setup names what each harness received and where its advice is', (t) => {
  const out = run(setup(t), ...ALL).stdout;
  for (const harness of ALL[1].split(',')) assert.match(out, new RegExp(`harness ${harness}: .*harness-${harness}\\.md`));
  assert.match(out, /protect\.md/);
});

test('setup works after loom-init was installed into the repository itself', (t) => {
  const dir = setup(t);
  const windows = process.platform === 'win32';
  const args = ['--yes', 'skills@1.10.0', 'add', join(root, 'skills'), '--skill', 'loom-init', '-a', 'claude-code', '--copy', '-y'];
  const added = windows
    ? spawnSync(['npx', ...args.map((a) => `"${a}"`)].join(' '), { cwd: dir, encoding: 'utf8', shell: true })
    : spawnSync('npx', args, { cwd: dir, encoding: 'utf8' });
  assert.equal(added.status, 0, added.stdout + added.stderr);
  const out = run(dir, ...ALL);
  assert.equal(out.status, 0, out.stdout + out.stderr);
  assert.doesNotMatch(out.stdout, /to an existing setup/);
  assert.ok(existsSync(join(dir, '.agents/skills/loom-init/SKILL.md')));
});

test('adding skills to an existing setup says the earlier ones were not updated', (t) => {
  const dir = setup(t);
  assert.equal(run(dir, '--harnesses', 'codex').status, 0);
  commit(dir, 'init');
  rmSync(join(dir, '.agents/skills/loom-spec'), { recursive: true });
  const out = run(dir, '--harnesses', 'codex');
  assert.equal(out.status, 0, out.stdout + out.stderr);
  assert.match(out.stdout,
    /note: Added loom-spec to an existing setup; the skills installed earlier/);
  assert.match(out.stdout, /were not updated\. Update them with loom-equip\./);
});
