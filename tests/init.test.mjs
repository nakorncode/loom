import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const init = join(root, 'skills/loom-init/scripts/init.mjs');
const SKILLS = [
  'loom-roadmap', 'loom-interview', 'loom-spec', 'loom-implement', 'loom-spec-and-implement',
  'loom-research', 'loom-handoff', 'loom-equip', 'loom-autopilot', 'loom-review-proposed',
];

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
  assert.ok(!existsSync(join(dir, '.github')));
  assert.ok(!existsSync(join(dir, '.gitlab-ci.yml')));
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
  assert.match(read(dir, '.loom/allow'), /^docs\/decisions\/0001-old\.md$/m);
  assert.doesNotMatch(read(dir, '.loom/allow'), /guides|plans/);
  commit(dir, 'loom');
  assert.match(run(dir).stdout, /nothing to change/);
  assert.equal(read(dir, 'AGENTS.md').match(/loom:start/g).length, 1);

  for (const path of ['CONTRIBUTING.md', 'packages/b/README.md', 'docs/guides/new.md', '.scratch/x/spec.md']) write(dir, path, '# free\n');
  commit(dir, 'ordinary files');
  write(dir, 'docs/research/notes.md', '# notes\n');
  git(dir, 'add', 'docs/research/notes.md');
  const refused = spawnSync('git', ['-C', dir, 'commit', '-m', 'stray'], { encoding: 'utf8' });
  assert.notEqual(refused.status, 0, 'the hook should refuse a stray file');
  assert.match(refused.stderr, /docs\/research\/notes\.md/);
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

test('a clone without the hook still gets a misplaced record refused by the CI command', (t) => {
  const dir = setup(t);
  assert.equal(run(dir, ...ALL, '--ci', 'github').status, 0);
  commit(dir, 'init');
  const clone = folder(t, 'loom-clone-');
  execFileSync('git', ['clone', '-q', dir, clone]);
  write(clone, 'docs/research/notes.md', '# notes\n');
  git(clone, '-c', 'user.email=t@example.invalid', '-c', 'user.name=t', 'add', '-A');
  git(clone, '-c', 'user.email=t@example.invalid', '-c', 'user.name=t', 'commit', '-qm', 'stray');
  const command = read(clone, '.github/workflows/loom.yml').match(/- run: node (\S+) (\S+)\s*$/);
  const out = spawnSync(process.execPath, command.slice(1), { cwd: clone, encoding: 'utf8' });
  assert.equal(out.status, 1);
  assert.match(out.stderr, /docs\/research\/notes\.md/);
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
  assert.doesNotMatch(out, /protect\.md/);
  assert.match(out, /your own CI: node \.loom\/validate\.mjs check/);
});

const WORKFLOW = '.github/workflows/loom.yml';
const config = (dir) => JSON.parse(read(dir, '.loom/config.json'));

test('finish is saved, kept on a rerun, branch by default and refused when unknown', (t) => {
  const dir = setup(t);
  assert.equal(run(dir, ...ALL).status, 0);
  assert.equal(config(dir).finish, 'branch');
  assert.equal(run(dir, '--finish', 'merge').status, 0);
  assert.equal(config(dir).finish, 'merge');
  assert.equal(run(dir).status, 0);
  assert.equal(config(dir).finish, 'merge');
  const refused = run(dir, '--finish', 'push');
  assert.equal(refused.status, 1);
  assert.match(refused.stderr, /--finish takes branch or merge/);
  assert.equal(config(dir).finish, 'merge');
});

test('GitHub CI is opt-in, limited to pull requests and the default branch, and removable', (t) => {
  const dir = setup(t);
  git(dir, 'symbolic-ref', 'HEAD', 'refs/heads/trunk');
  const out = run(dir, ...ALL, '--ci', 'github');
  assert.equal(out.status, 0, out.stdout + out.stderr);
  assert.match(out.stdout, /protect\.md/);
  assert.match(out.stdout, /note: No remote default branch is known.*"trunk"/);
  assert.match(read(dir, WORKFLOW), /^on:\n  pull_request:\n  push:\n    branches: \["trunk"\]\n/m);
  commit(dir, 'init');
  git(dir, 'checkout', '-qb', 'feature');
  assert.match(run(dir).stdout, /nothing to change/);
  assert.equal(run(dir, '--ci', 'off').status, 0);
  assert.ok(!existsSync(join(dir, WORKFLOW)));
});

test('a setup saved with CI on keeps the GitHub job, and the earlier workflow can be removed', (t) => {
  const dir = setup(t);
  assert.equal(run(dir, ...ALL, '--ci', 'github').status, 0);
  const earlier = read(dir, WORKFLOW).replace(/^on:\n(?: .*\n)+/m, 'on: [push, pull_request]\n');
  write(dir, WORKFLOW, earlier);
  write(dir, '.loom/config.json', JSON.stringify({ ...config(dir), ci: true }));
  assert.equal(run(dir).status, 0);
  assert.equal(config(dir).ci, 'github');
  assert.match(read(dir, WORKFLOW), /branches: \[/);
  write(dir, WORKFLOW, earlier);
  assert.equal(run(dir, '--ci', 'off').status, 0);
  assert.ok(!existsSync(join(dir, WORKFLOW)));
});

test('an edited workflow is kept when CI is switched off', (t) => {
  const dir = setup(t);
  assert.equal(run(dir, ...ALL, '--ci', 'github').status, 0);
  const edited = `${read(dir, WORKFLOW)}# mine\n`;
  write(dir, WORKFLOW, edited);
  assert.match(run(dir, '--ci', 'off').stdout, /note: \.github\/workflows\/loom\.yml was kept/);
  assert.equal(read(dir, WORKFLOW), edited);
  assert.equal(config(dir).ci, false);
});

test('GitLab CI writes a job file and a pipeline file that includes it, and removes both', (t) => {
  const dir = setup(t);
  const out = run(dir, ...ALL, '--ci', 'gitlab');
  assert.equal(out.status, 0, out.stdout + out.stderr);
  assert.match(read(dir, '.gitlab/loom.yml'), /node \.loom\/validate\.mjs check/);
  assert.equal(read(dir, '.gitlab-ci.yml'), 'include:\n  - local: .gitlab/loom.yml\n');
  assert.ok(!existsSync(join(dir, '.github')));
  assert.match(run(dir).stdout, /nothing to change/);
  assert.equal(run(dir, '--ci', 'github').status, 0);
  assert.ok(!existsSync(join(dir, '.gitlab/loom.yml')));
  assert.ok(!existsSync(join(dir, '.gitlab-ci.yml')));
  assert.ok(existsSync(join(dir, WORKFLOW)));
});

test('an existing GitLab pipeline is never edited', (t) => {
  const own = 'build:\n  script: [make]\n';
  const dir = setup(t, { '.gitlab-ci.yml': own });
  const out = run(dir, ...ALL, '--ci', 'gitlab');
  assert.equal(out.status, 0, out.stdout + out.stderr);
  assert.match(out.stdout, /note: \.gitlab-ci\.yml was left unchanged.*- local: \.gitlab\/loom\.yml/);
  assert.equal(read(dir, '.gitlab-ci.yml'), own);
  write(dir, '.gitlab-ci.yml', `# - local: .gitlab/loom.yml\n${own}`);
  assert.match(run(dir).stdout, /was left unchanged.*test stage/);
  write(dir, '.gitlab-ci.yml', `include:\n  - local: .gitlab/loom.yml\n${own}`);
  assert.match(run(dir, '--ci', 'off').stdout, /\.gitlab\/loom\.yml was kept because \.gitlab-ci\.yml includes it/);
  assert.ok(existsSync(join(dir, '.gitlab/loom.yml')));
  write(dir, '.gitlab-ci.yml', own);
  assert.equal(run(dir).status, 0);
  assert.ok(!existsSync(join(dir, '.gitlab/loom.yml')));
});

test('switching off removes the pipeline file setup wrote although the job file is already gone', (t) => {
  const dir = setup(t);
  assert.equal(run(dir, ...ALL, '--ci', 'gitlab').status, 0);
  rmSync(join(dir, '.gitlab/loom.yml'));
  assert.equal(run(dir, '--ci', 'off').status, 0);
  assert.ok(!existsSync(join(dir, '.gitlab-ci.yml')));
});

test('an edited GitLab job is kept and named', (t) => {
  const dir = setup(t);
  assert.equal(run(dir, ...ALL, '--ci', 'gitlab').status, 0);
  write(dir, '.gitlab/loom.yml', `${read(dir, '.gitlab/loom.yml')}# mine\n`);
  assert.match(run(dir, '--ci', 'off').stdout, /note: \.gitlab\/loom\.yml was kept/);
  assert.ok(existsSync(join(dir, '.gitlab/loom.yml')));
  assert.ok(existsSync(join(dir, '.gitlab-ci.yml')));
});

test('an unknown CI choice is refused', (t) => {
  const out = run(setup(t), ...ALL, '--ci', 'jenkins');
  assert.equal(out.status, 1);
  assert.match(out.stderr, /--ci takes off, github, gitlab/);
});

test('setup works after loom-init was installed into the repository itself', (t) => {
  const dir = setup(t);
  const windows = process.platform === 'win32';
  const args = ['--yes', 'skills@1.10.0', 'add', join(root, 'skills'), '--skill', 'loom-init', '-a', 'claude-code', '--copy', '-y'];
  const added = windows
    ? spawnSync(['npx', ...args.map((a) => `"${a}"`)].join(' '), { cwd: dir, encoding: 'utf8', shell: true, env: npxEnv })
    : spawnSync('npx', args, { cwd: dir, encoding: 'utf8', env: npxEnv });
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

// Test files run in parallel processes, and concurrent npx installs race in one shared cache,
// so this file gets a cache of its own.
const npmCache = mkdtempSync(join(tmpdir(), 'loom-npm-cache-'));
process.on('exit', () => rmSync(npmCache, { recursive: true, force: true }));
const npxEnv = { ...process.env, npm_config_cache: npmCache };

function addSkills(dir, from, ...args) {
  const all = ['--yes', 'skills@1.10.0', 'add', from, ...args, '--copy', '-y'];
  const out = process.platform === 'win32'
    ? spawnSync(['npx', ...all.map((a) => `"${a}"`)].join(' '), { cwd: dir, encoding: 'utf8', shell: true, env: npxEnv })
    : spawnSync('npx', all, { cwd: dir, encoding: 'utf8', env: npxEnv });
  assert.equal(out.status, 0, out.stdout + out.stderr);
}

test('adding a harness keeps a locally edited skill', (t) => {
  const dir = setup(t);
  assert.equal(run(dir, '--harnesses', 'codex').status, 0);
  const path = '.agents/skills/loom-spec/SKILL.md';
  const edited = `${read(dir, path)}\nLocal rule.\n`;
  write(dir, path, edited);
  const out = run(dir, '--harnesses', 'claude-code,codex');
  assert.equal(read(dir, path), edited);
  assert.equal(read(dir, '.claude/skills/loom-spec/SKILL.md'), edited);
  assert.doesNotMatch(out.stdout, /^installed /m);
});

test('an edited third-party skill gains its missing copy and setup succeeds', (t) => {
  const source = folder(t, 'loom-source-');
  write(source, 'skills/mine/SKILL.md', '---\nname: mine\ndescription: Mine. Use when testing.\n---\nbody\n');
  const dir = setup(t);
  addSkills(dir, source, '--skill', 'mine', '-a', 'codex');
  write(dir, '.agents/skills/mine/SKILL.md', `${read(dir, '.agents/skills/mine/SKILL.md')}edit\n`);
  const out = run(dir, ...ALL);
  assert.equal(out.status, 0, out.stdout + out.stderr);
  assert.equal(read(dir, '.claude/skills/mine/SKILL.md'), read(dir, '.agents/skills/mine/SKILL.md'));
});

for (const [label, text] of [
  ['a start marker without an end', '# A\n\n<!-- loom:start v:1 -->\nmine\n'],
  ['a second start marker', '<!-- loom:start v:1 -->\nmine\n<!-- loom:start v:2 -->\n<!-- loom:end -->\n'],
  ['an end before its start', '<!-- loom:end -->\nmine\n<!-- loom:start v:2 -->\n'],
]) {
  test(`setup stops before writing when AGENTS.md has ${label}`, (t) => {
    const dir = setup(t, { 'AGENTS.md': text });
    const out = run(dir, ...ALL);
    assert.equal(out.status, 1);
    assert.match(out.stderr, /loom markers/);
    assert.equal(read(dir, 'AGENTS.md'), text);
    assert.ok(!existsSync(join(dir, '.loom')));
    assert.ok(!existsSync(join(dir, '.agents')));
  });
}

test('an active hook of any kind keeps the hook path unchanged', (t) => {
  const dir = setup(t);
  write(dir, '.git/hooks/pre-push', '#!/bin/sh\nexit 0\n');
  const out = run(dir, ...ALL);
  assert.equal(out.status, 0, out.stdout + out.stderr);
  assert.match(out.stdout, /note: This clone already has Git hooks \(.*pre-push/);
  assert.equal(spawnSync('git', ['-C', dir, 'config', '--local', '--get', 'core.hooksPath']).status, 1);
});

test('setup runs no program planted in the repository', { skip: process.platform !== 'win32' }, (t) => {
  const dir = setup(t, { 'npx.cmd': '@echo off\r\necho planted> planted.txt\r\nexit /b 1\r\n' });
  copyFileSync(process.execPath, join(dir, 'git.exe'));
  const env = { ...process.env };
  delete env.NoDefaultCurrentDirectoryInExePath;
  const out = spawnSync(process.execPath, [init, '--source', root, '--harnesses', 'codex'], { cwd: dir, encoding: 'utf8', env });
  assert.ok(!existsSync(join(dir, 'planted.txt')), 'the planted package runner ran');
  assert.equal(out.status, 0, out.stdout + out.stderr);
});

test('setup keeps an existing pack skill that is not in the lock file', (t) => {
  const mine = '---\nname: loom-spec\ndescription: Mine. Use when testing.\n---\nmine\n';
  const dir = setup(t, { '.agents/skills/loom-spec/SKILL.md': mine });
  const out = run(dir, '--harnesses', 'claude-code,codex');
  assert.equal(out.status, 0, out.stdout + out.stderr);
  assert.equal(read(dir, '.agents/skills/loom-spec/SKILL.md'), mine);
  assert.equal(read(dir, '.claude/skills/loom-spec/SKILL.md'), mine);
  assert.match(out.stdout, /loom-spec is present but not in skills-lock\.json; kept/);
});
