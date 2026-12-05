import { describe, test as nodeTest } from 'node:test';
import assert from 'node:assert/strict';
import { execFile, execFileSync, spawnSync } from 'node:child_process';
import { chmodSync, copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { delimiter, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const init = join(root, 'skills/loom-init/scripts/init.mjs');
const SKILLS = [
  'loom-roadmap', 'loom-interview', 'loom-spec', 'loom-implement', 'loom-spec-and-implement',
  'loom-research', 'loom-handoff', 'loom-equip', 'loom-autopilot', 'loom-review-proposed', 'loom-review',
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

// Setup commits its own paths, so a test commits only the files it needs as the starting point.
function commit(dir, message) {
  git(dir, 'add', '-A');
  git(dir, 'commit', '-qm', message);
}

// Test files run in parallel processes, and concurrent npx installs race in one shared cache,
// so this file gets a cache of its own.
const npmCache = mkdtempSync(join(tmpdir(), 'loom-npm-cache-'));
process.on('exit', () => rmSync(npmCache, { recursive: true, force: true }));
const npxEnv = { ...process.env, npm_config_cache: npmCache };

// Most cases run a stand-in npx, so they install skills from the repository without the package registry.
// Windows reaches it through npx.cmd and POSIX through the npx launcher; both call the Node script.
const STAND_IN = String.raw`import { createHash } from 'node:crypto';
import { cpSync, existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const FOLDERS = {
  codex: '.agents/skills',
  opencode: '.agents/skills',
  'claude-code': '.claude/skills',
  'kiro-cli': '.kiro/skills',
};

function fail(message) {
  console.error(message);
  process.exit(1);
}

// Every file of a skill folder as [path with forward slashes, bytes]; metadata.json is left out, as in the validator.
function filesOf(dir, base = dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return filesOf(path, base);
    return [[relative(base, path).split(sep).join('/'), readFileSync(path)]];
  }).filter(([path]) => path.split('/').pop() !== 'metadata.json');
}

// The same hash as skillHash in skills/loom-init/assets/validate.mjs.
function skillHash(entries) {
  const hash = createHash('sha256');
  const sorted = entries
    .map(([path, content]) => [Buffer.from(path, 'utf8'), content])
    .sort((a, b) => Buffer.compare(a[0], b[0]));
  for (const [path, raw] of sorted) {
    const content = raw.includes(0) || !raw.includes('\r\n')
      ? raw : Buffer.from(raw.toString('latin1').replaceAll('\r\n', '\n'), 'latin1');
    hash.update(path).update('\0').update(String(content.length)).update('\0').update(content);
  }
  return hash.digest('hex');
}

const args = process.argv.slice(2);
const at = args.indexOf('add');
if (at < 0 || !args[at + 1]) fail('stand-in npx supports only: add <source> --skill <names> -a <agents>');
const source = args[at + 1];
const skills = [];
const agents = [];
let list = null;
for (const arg of args.slice(at + 2)) {
  if (arg === '--skill') list = skills;
  else if (arg === '-a') list = agents;
  else if (arg.startsWith('-')) list = null;
  else if (list) list.push(arg);
  else fail('stand-in npx: unexpected argument ' + arg);
}
if (!skills.length || !agents.length) fail('stand-in npx: --skill and -a need at least one value');
for (const agent of agents) if (!Object.hasOwn(FOLDERS, agent)) fail('stand-in npx: unknown agent ' + agent);
for (const name of skills) {
  if (!existsSync(join(source, 'skills', name, 'SKILL.md'))) fail('stand-in npx: no skill ' + name + ' in ' + source);
}

const lockPath = join(process.cwd(), 'skills-lock.json');
const lock = existsSync(lockPath) ? JSON.parse(readFileSync(lockPath, 'utf8')) : {};
lock.version = 2;
lock.skills = lock.skills ?? {};
for (const name of skills) {
  const from = join(source, 'skills', name);
  for (const folder of new Set(agents.map((agent) => FOLDERS[agent]))) {
    cpSync(from, join(process.cwd(), folder, name), { recursive: true, force: true });
  }
  lock.skills[name] = { computedHash: skillHash(filesOf(from)), installMode: 'copy', source: '.', sourceType: 'local' };
}
writeFileSync(lockPath, JSON.stringify(lock, null, 2) + '\n');
`;
const standIn = mkdtempSync(join(tmpdir(), 'loom-npx-'));
process.on('exit', () => rmSync(standIn, { recursive: true, force: true }));
writeFileSync(join(standIn, 'npx-stand-in.mjs'), STAND_IN);
writeFileSync(join(standIn, 'npx.cmd'), `@echo off\r\n"${process.execPath}" "%~dp0npx-stand-in.mjs" %*\r\nexit /b %ERRORLEVEL%\r\n`);
writeFileSync(join(standIn, 'npx'), `#!/bin/sh\nexec '${process.execPath}' "$(dirname "$0")/npx-stand-in.mjs" "$@"\n`, { mode: 0o755 });

// The stand-in folder goes first on the search path; the key is spelled Path on Windows.
const withStandIn = (env) => {
  const key = Object.keys(env).find((name) => name.toLowerCase() === 'path') ?? 'PATH';
  return { ...env, [key]: `${standIn}${delimiter}${env[key] ?? ''}` };
};
const run = (dir, ...args) => new Promise((resolve) => {
  const options = { cwd: dir, encoding: 'utf8', env: withStandIn(process.env) };
  execFile(process.execPath, [init, '--source', root, ...args], options,
    (error, stdout, stderr) => resolve({ status: error ? error.code : 0, stdout, stderr }));
});
// Setup reads personal folders from the home directory, so a case points both home variables at its own folder.
const runWithHome = (dir, home, ...args) => new Promise((resolve) => {
  const env = withStandIn({ ...process.env, HOME: home, USERPROFILE: home });
  execFile(process.execPath, [init, '--source', root, ...args], { cwd: dir, encoding: 'utf8', env },
    (error, stdout, stderr) => resolve({ status: error ? error.code : 0, stdout, stderr }));
});
// The few cases that check the real package runner keep the real npx, with the file's own cache.
// They stay synchronous, so two of them never use that cache at the same time.
const runReal = (dir, ...args) => spawnSync(process.execPath, [init, '--source', root, ...args], { cwd: dir, encoding: 'utf8', env: npxEnv });

const ALL = ['--harnesses', 'claude-code,codex,opencode'];

// Cases run side by side: each has its own folders, and most of a run is waiting for Git and Node.
const cases = [];
const test = (...args) => cases.push(args);

test('initializes an empty repository and commits it, and a second run changes nothing', async (t) => {
  const dir = setup(t);
  const first = runReal(dir, ...ALL);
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
  assert.match(git(dir, 'ls-files', '--stage', '.loom/hooks/pre-commit'), /^100755/);
  assert.equal(git(dir, 'log', '-1', '--format=%s').trim(), 'chore: set up loom');
  assert.equal(git(dir, 'rev-list', '--count', 'HEAD').trim(), '1');
  assert.equal(git(dir, 'status', '--porcelain'), '');

  const second = runReal(dir);
  assert.equal(second.status, 0, second.stdout + second.stderr);
  assert.match(second.stdout, /nothing to change/);
  assert.equal(git(dir, 'rev-list', '--count', 'HEAD').trim(), '1');
  assert.equal(git(dir, 'status', '--porcelain'), '');
});

test('setup creates the document folders, and a rerun leaves existing ones alone', async (t) => {
  const dir = setup(t, { 'docs/handoff/notes.txt': 'kept\n' });
  const first = await run(dir, ...ALL);
  assert.equal(first.status, 0, first.stdout + first.stderr);
  const tracked = git(dir, 'ls-files', '--', 'docs').split('\n').filter(Boolean);
  assert.deepEqual(tracked, ['docs/decisions/.gitkeep', 'docs/research/.gitkeep', 'docs/work/.gitkeep']);
  assert.ok(!existsSync(join(dir, 'docs/handoff/.gitkeep')));
  assert.ok(!existsSync(join(dir, 'docs/ROADMAP.md')));

  const second = await run(dir);
  assert.equal(second.status, 0, second.stdout + second.stderr);
  assert.match(second.stdout, /nothing to change/);
  assert.equal(git(dir, 'rev-list', '--count', 'HEAD').trim(), '1');
});

test('setup finishes with a note when docs is a file', async (t) => {
  const dir = setup(t, { docs: 'a file\n' });
  const out = await run(dir, ...ALL);
  assert.equal(out.status, 0, out.stdout + out.stderr);
  assert.match(out.stdout, /No document folders were created, because docs is a file/);
  assert.equal(read(dir, 'docs'), 'a file\n');
  assert.equal(git(dir, 'log', '-1', '--format=%s').trim(), 'chore: set up loom');
});

test('existing documents keep passing, and CLAUDE.md gains only the import line', async (t) => {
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
  const out = await run(dir, ...ALL);
  assert.equal(out.status, 0, out.stdout + out.stderr);
  assert.equal(read(dir, 'CLAUDE.md'), `${files['CLAUDE.md']}@AGENTS.md\r\n`);
  assert.ok(read(dir, 'AGENTS.md').startsWith(files['AGENTS.md']));
  assert.match(read(dir, '.loom/allow'), /^docs\/decisions\/0001-old\.md$/m);
  assert.doesNotMatch(read(dir, '.loom/allow'), /guides|plans/);
  assert.equal(git(dir, 'status', '--porcelain'), '');
  assert.match((await run(dir)).stdout, /nothing to change/);
  assert.equal(read(dir, 'AGENTS.md').match(/loom:start/g).length, 1);

  for (const path of ['CONTRIBUTING.md', 'packages/b/README.md', 'docs/guides/new.md', '.scratch/x/spec.md']) write(dir, path, '# free\n');
  commit(dir, 'ordinary files');
  write(dir, 'docs/research/notes.md', '# notes\n');
  git(dir, 'add', 'docs/research/notes.md');
  const refused = spawnSync('git', ['-C', dir, 'commit', '-m', 'stray'], { encoding: 'utf8' });
  assert.notEqual(refused.status, 0, 'the hook should refuse a stray file');
  assert.match(refused.stderr, /docs\/research\/notes\.md/);
});

test('setup commits its own paths only and leaves unrelated changes in the working tree', async (t) => {
  const dir = setup(t, { 'README.md': '# Readme\n' });
  commit(dir, 'init');
  write(dir, 'README.md', '# Edited\n');
  write(dir, 'scratch.txt', 'mine\n');
  const out = await run(dir, ...ALL);
  assert.equal(out.status, 0, out.stdout + out.stderr);
  assert.equal(git(dir, 'log', '-1', '--format=%s').trim(), 'chore: set up loom');
  assert.equal(git(dir, 'rev-list', '--count', 'HEAD').trim(), '2');
  const shown = git(dir, 'show', '--name-only', '--format=', 'HEAD');
  assert.match(shown, /^AGENTS\.md$/m);
  assert.match(shown, /^\.loom\/config\.json$/m);
  assert.doesNotMatch(shown, /README\.md|scratch\.txt/);
  const status = git(dir, 'status', '--porcelain');
  assert.match(status, /^ M README\.md$/m);
  assert.match(status, /^\?\? scratch\.txt$/m);
});

test('with other changes staged, setup commits nothing and names the paths to commit', async (t) => {
  const dir = setup(t, { 'a.txt': 'a\n' });
  commit(dir, 'init');
  write(dir, 'b.txt', 'b\n');
  git(dir, 'add', 'b.txt');
  const out = await run(dir, ...ALL);
  assert.equal(out.status, 0, out.stdout + out.stderr);
  assert.match(out.stdout, /note: other changes were already staged.*Commit these paths by hand: .*AGENTS\.md/);
  assert.equal(git(dir, 'rev-list', '--count', 'HEAD').trim(), '1');
  const cached = git(dir, 'diff', '--cached', '--name-only');
  assert.match(cached, /^b\.txt$/m);
  assert.doesNotMatch(cached, /AGENTS\.md/);
});

test('with other changes staged, setup leaves the index exactly as it was, hook bit included', async (t) => {
  const dir = setup(t, { 'a.txt': 'a\n' });
  commit(dir, 'init');
  write(dir, 'b.txt', 'b\n');
  git(dir, 'add', 'b.txt');
  const indexBefore = git(dir, 'ls-files', '--stage');
  const out = await run(dir, ...ALL);
  assert.equal(out.status, 0, out.stdout + out.stderr);
  assert.equal(git(dir, 'ls-files', '--stage'), indexBefore);
  assert.equal(git(dir, 'ls-files', '--', HOOK_PATH), '');
  assert.equal(git(dir, 'diff', '--cached', '--name-only'), 'b.txt\n');
});

test('with other changes staged, the note gives the command that marks the hook executable', async (t) => {
  const dir = setup(t, { 'a.txt': 'a\n' });
  commit(dir, 'init');
  write(dir, 'b.txt', 'b\n');
  git(dir, 'add', 'b.txt');
  const out = await run(dir, ...ALL);
  assert.equal(out.status, 0, out.stdout + out.stderr);
  assert.match(out.stdout, /note: other changes were already staged.*Commit these paths by hand: .*AGENTS\.md/);
  assert.ok(out.stdout.includes(`note: other changes were already staged, so setup committed nothing. Commit these paths by hand:`)
    && out.stdout.includes(`Mark the hook executable with: git add --chmod=+x -- ${HOOK_PATH}`), out.stdout);
});

test('when the validator check fails, the note gives the command that marks the hook executable', async (t) => {
  // An untracked stray file makes the validator fail; an allowlist that already exists stops setup seeding one.
  const dir = setup(t, { '.loom/allow': '' });
  write(dir, 'docs/research/notes.md', '# notes\n');
  const out = await run(dir, ...ALL);
  assert.equal(out.status, 1, out.stdout + out.stderr);
  assert.equal(git(dir, 'diff', '--cached', '--name-only'), '');
  assert.ok(out.stdout.includes(`note: the validator check failed, so setup committed nothing. Mark the hook executable with: git add --chmod=+x -- ${HOOK_PATH}`), out.stdout);
});

test('a committed hook recorded as 100644 is set to 100755 by the setup commit, and a rerun is clean', async (t) => {
  const dir = setup(t);
  assert.equal((await run(dir, ...ALL)).status, 0);
  git(dir, 'config', 'core.filemode', 'false');
  git(dir, 'update-index', '--chmod=-x', '--', HOOK_PATH);
  git(dir, 'commit', '-qm', 'hook not executable');
  assert.match(git(dir, 'ls-files', '--stage', '--', HOOK_PATH), /^100644/);
  const out = await run(dir);
  assert.equal(out.status, 0, out.stdout + out.stderr);
  assert.match(out.stdout, /committed: chore: set up loom/);
  assert.match(git(dir, 'ls-files', '--stage', '--', HOOK_PATH), /^100755/);
  assert.equal(git(dir, 'rev-list', '--count', 'HEAD').trim(), '3');
  assert.equal(git(dir, 'status', '--porcelain'), '');
  const again = await run(dir);
  assert.match(again.stdout, /nothing to change/);
  assert.equal(git(dir, 'rev-list', '--count', 'HEAD').trim(), '3');
  assert.equal(git(dir, 'status', '--porcelain'), '');
});

test('paths Git ignores are left out of the setup commit, named in a note, and the rest is committed', async (t) => {
  const dir = setup(t, { '.gitignore': 'GLOSSARY.md\n' });
  commit(dir, 'ignore');
  const out = await run(dir, ...ALL);
  assert.equal(out.status, 0, out.stdout + out.stderr);
  assert.match(out.stdout, /note: Git ignores GLOSSARY\.md, so setup left it out/);
  assert.equal(git(dir, 'log', '-1', '--format=%s').trim(), 'chore: set up loom');
  const shown = git(dir, 'show', '--name-only', '--format=', 'HEAD');
  assert.match(shown, /^AGENTS\.md$/m);
  assert.doesNotMatch(shown, /GLOSSARY/);
  assert.equal(git(dir, 'diff', '--cached', '--name-only'), '');
  assert.equal(git(dir, 'status', '--porcelain'), '');
  assert.ok(existsSync(join(dir, 'GLOSSARY.md')));
});

test('an ignored skill folder fails the check, and the note names it and the paths to commit', async (t) => {
  const dir = setup(t, { '.gitignore': '.claude/\n' });
  commit(dir, 'ignore');
  const out = await run(dir, ...ALL);
  assert.equal(out.status, 1, out.stdout + out.stderr);
  assert.match(out.stdout,
    /note: the validator check failed.*commit these paths by hand: .*AGENTS\.md.*Git ignores .*\.claude\/skills\/loom-spec.*; commit them after the ignore rule is removed\. The check cannot see an ignored skill folder, so remove such a rule/);
  assert.equal(git(dir, 'diff', '--cached', '--name-only'), '');
});

test('with other changes staged, the note to commit by hand does not list an ignored path', async (t) => {
  const dir = setup(t, { '.gitignore': 'GLOSSARY.md\n', 'a.txt': 'a\n' });
  commit(dir, 'init');
  write(dir, 'b.txt', 'b\n');
  git(dir, 'add', 'b.txt');
  const out = await run(dir, ...ALL);
  assert.equal(out.status, 0, out.stdout + out.stderr);
  const byHand = out.stdout.match(/Commit these paths by hand: (.*)/);
  assert.ok(byHand, out.stdout);
  assert.match(byHand[1], /AGENTS\.md/);
  assert.doesNotMatch(byHand[1], /GLOSSARY/);
  assert.match(out.stdout, /note: Git ignores GLOSSARY\.md/);
  assert.equal(git(dir, 'diff', '--cached', '--name-only'), 'b.txt\n');
});

test('an ignored hook is neither staged nor marked executable', async (t) => {
  const dir = setup(t, { '.gitignore': '.loom/hooks/\n' });
  commit(dir, 'ignore');
  const out = await run(dir, ...ALL);
  assert.equal(out.status, 0, out.stdout + out.stderr);
  assert.match(out.stdout, /note: Git ignores .*\.loom\/hooks\/pre-commit/);
  assert.doesNotMatch(out.stdout, /chmod/);
  assert.equal(git(dir, 'ls-files', '--', HOOK_PATH), '');
  assert.equal(git(dir, 'diff', '--cached', '--name-only'), '');
  assert.equal(git(dir, 'rev-list', '--count', 'HEAD').trim(), '2');
});

test('a rerun after a run that committed nothing does not commit the untracked hook alone', async (t) => {
  // The first run fails the validator, so it commits nothing and leaves the hook untracked.
  const dir = setup(t, { '.loom/allow': '' });
  write(dir, 'docs/research/notes.md', '# notes\n');
  assert.equal((await run(dir, ...ALL)).status, 1);
  rmSync(join(dir, 'docs/research/notes.md'));
  const out = await run(dir, ...ALL);
  assert.doesNotMatch(out.stdout, /committed: chore: set up loom/, out.stdout + out.stderr);
  assert.equal(git(dir, 'ls-files', '--', HOOK_PATH), '');
  assert.equal(git(dir, 'diff', '--cached', '--name-only'), '');
});

test('a tracked hook without the executable bit is a changed path on a rerun', async (t) => {
  const dir = setup(t);
  assert.equal((await run(dir, ...ALL)).status, 0);
  git(dir, 'config', 'core.filemode', 'false');
  git(dir, 'update-index', '--chmod=-x', '--', HOOK_PATH);
  git(dir, 'commit', '-qm', 'hook not executable');
  const out = await run(dir);
  assert.match(out.stdout, /marked \.loom\/hooks\/pre-commit for the setup commit/);
  assert.match(git(dir, 'ls-files', '--stage', '--', HOOK_PATH), /^100755/);
});

test('the report of personal copies names the personal Kiro skill folder', async (t) => {
  const home = folder(t, 'loom-home-');
  write(home, '.kiro/skills/loom-spec/SKILL.md', '---\nname: loom-spec\n---\n');
  const dir = setup(t);
  const out = await runWithHome(dir, home, ...ALL, '--harnesses', 'claude-code');
  assert.equal(out.status, 0, out.stdout + out.stderr);
  assert.ok(out.stdout.includes(`Personal copy may shadow this repository's: ${join(home, '.kiro/skills/loom-spec')}`), out.stdout);
});

test('extras can be switched off, and the config has no model', async (t) => {
  const dir = setup(t);
  const out = await run(dir, '--harnesses', 'opencode', '--ci', 'off', '--hook', 'off');
  assert.equal(out.status, 0, out.stdout + out.stderr);
  assert.ok(!existsSync(join(dir, '.github')));
  assert.ok(!existsSync(join(dir, '.loom/hooks')));
  assert.ok(!existsSync(join(dir, '.claude')));
  assert.ok(!existsSync(join(dir, 'CLAUDE.md')));
  assert.ok(!existsSync(join(dir, '.opencode')));
  assert.ok(!('model' in JSON.parse(read(dir, '.loom/config.json'))));
});

test('setup refuses --model as an unknown option', async (t) => {
  const dir = setup(t);
  const out = await run(dir, '--harnesses', 'opencode', '--model', 'acme/small');
  assert.equal(out.status, 1);
  assert.match(out.stderr, /unknown or incomplete option --model/);
  assert.ok(!existsSync(join(dir, '.loom/config.json')));
});

test('a rerun drops a saved model key from the config', async (t) => {
  const dir = setup(t, { '.loom/config.json': '{\n  "harnesses": [\n    "opencode"\n  ],\n  "ci": false,\n  "hook": false,\n  "model": "acme/small",\n  "finish": "commit-branch"\n}\n' });
  commit(dir, 'start');
  const out = await run(dir, '--harnesses', 'opencode', '--ci', 'off', '--hook', 'off');
  assert.equal(out.status, 0, out.stdout + out.stderr);
  const saved = JSON.parse(read(dir, '.loom/config.json'));
  assert.ok(!('model' in saved));
  assert.equal(saved.finish, 'commit-branch');
  assert.deepEqual(saved.harnesses, ['opencode']);
});

test('refuses to run without a harness choice', async (t) => {
  const out = await run(setup(t));
  assert.equal(out.status, 1);
  assert.match(out.stderr, /--harnesses is required/);
});

test('an unknown harness is refused with the list of harnesses', async (t) => {
  const out = await run(setup(t), '--harnesses', 'claude-code,cursor');
  assert.equal(out.status, 1);
  assert.match(out.stderr, /unknown harness "cursor" \(claude-code, codex, opencode, kiro\)/);
});

test('kiro installs its skills into its own folder, and the report names its files', async (t) => {
  const dir = setup(t);
  const out = runReal(dir, '--harnesses', 'claude-code,codex,opencode,kiro');
  assert.equal(out.status, 0, out.stdout + out.stderr);
  for (const name of SKILLS) assert.ok(existsSync(join(dir, '.kiro/skills', name, 'SKILL.md')), name);
  assert.match(out.stdout, /harness kiro: .*\.kiro\/skills.*AGENTS\.md.*harness-kiro\.md/);
  assert.doesNotMatch(out.stdout, /profile|\/agents\//i);
});

test('the profile option is refused, and no agent profile is written', async (t) => {
  const dir = setup(t);
  const refused = await run(dir, ...ALL, '--profiles', 'on');
  assert.equal(refused.status, 1);
  assert.match(refused.stderr, /unknown or incomplete option --profiles/);
  const out = await run(dir, ...ALL);
  assert.equal(out.status, 0, out.stdout + out.stderr);
  assert.ok(!existsSync(join(dir, '.claude/agents')));
  assert.ok(!existsSync(join(dir, '.opencode/agents')));
  assert.doesNotMatch(out.stdout, /profile|\/agents\//i);
  assert.ok(!existsSync(join(root, 'skills/loom-init/templates/profiles')));
});

test('a clone without the hook still gets a misplaced record refused by the CI command', async (t) => {
  const dir = setup(t);
  assert.equal((await run(dir, ...ALL, '--ci', 'github')).status, 0);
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

test('a rerun upgrades an older validator and keeps a newer one', async (t) => {
  const dir = setup(t);
  assert.equal((await run(dir, ...ALL)).status, 0);
  const current = read(dir, '.loom/validate.mjs');
  const withVersion = (v) => current.replace(/const VERSION = '[\d.]+';/, `const VERSION = '${v}';`);
  write(dir, '.loom/validate.mjs', withVersion('0.0.1'));
  assert.match((await run(dir)).stdout, /updated \.loom\/validate\.mjs/);
  assert.equal(read(dir, '.loom/validate.mjs'), current);
  write(dir, '.loom/validate.mjs', withVersion('0.10.0'));
  assert.match((await run(dir)).stdout, /newer than this loom-init/);
  assert.equal(read(dir, '.loom/validate.mjs'), withVersion('0.10.0'));
});

test('a freshly set up repository accepts a work item with questions.md', async (t) => {
  const dir = setup(t);
  assert.equal((await run(dir, ...ALL)).status, 0);
  const id = '20260101-0000-demo';
  write(dir, `docs/work/${id}/spec.md`, `---\nid: ${id}\nstatus: open\ncreated: 2026-01-01\n---\n\n# Demo\n`);
  write(dir, `docs/work/${id}/questions.md`,
    `| Decision | Work | Status |\n|---|---|---|\n| A name | ${id} | open |\n\nCommits: 0000000\n`);
  const out = spawnSync(process.execPath, ['.loom/validate.mjs', 'check'], { cwd: dir, encoding: 'utf8' });
  assert.equal(out.status, 0, out.stdout + out.stderr);
});

test('setup names what each harness received and where its advice is', async (t) => {
  const out = (await run(setup(t), ...ALL)).stdout;
  // OpenCode is covered by the Codex advice, which shares its folder, so its line names that file.
  const advice = { opencode: 'codex' };
  for (const harness of ALL[1].split(',')) {
    const file = advice[harness] ?? harness;
    assert.match(out, new RegExp(`harness ${harness}: .*harness-${file}\\.md`));
    assert.ok(existsSync(join(root, 'skills/loom-init/references', `harness-${file}.md`)), `harness-${file}.md`);
  }
  assert.match(out, /harness opencode: .*references[\\/]harness-codex\.md/);
  assert.doesNotMatch(out, /harness-opencode\.md/);
  assert.doesNotMatch(out, /protect\.md/);
  assert.match(out, /your own CI: node \.loom\/validate\.mjs check/);
});

const WORKFLOW = '.github/workflows/loom.yml';
const HOOK_PATH = '.loom/hooks/pre-commit';
const config = (dir) => JSON.parse(read(dir, '.loom/config.json'));

test('the ignore file gets the worktree and lock lines once, and keeps the lines it has', async (t) => {
  const dir = setup(t, { '.gitignore': 'node_modules/\n.loom/worktrees/\n' });
  assert.equal((await run(dir, ...ALL)).status, 0);
  const lines = () => read(dir, '.gitignore').split('\n');
  assert.equal(lines().filter((line) => line === 'node_modules/').length, 1);
  assert.equal(lines().filter((line) => line === '.loom/worktrees/').length, 1);
  assert.equal(lines().filter((line) => line === '.loom/merge.lock').length, 1);
  const again = await run(dir);
  assert.match(again.stdout, /nothing to change/);
  assert.equal(lines().filter((line) => line === '.loom/merge.lock').length, 1);
});

test('a new repository gets both ignore lines', async (t) => {
  const dir = setup(t);
  assert.equal((await run(dir, ...ALL)).status, 0);
  const lines = read(dir, '.gitignore').split('\n');
  assert.ok(lines.includes('.loom/worktrees/'));
  assert.ok(lines.includes('.loom/merge.lock'));
  assert.equal((await run(dir)).status, 0);
  assert.equal(read(dir, '.gitignore').split('\n').filter((line) => line === '.loom/worktrees/').length, 1);
});

test('finish takes the four modes, defaults to commit-branch and is kept on a rerun', async (t) => {
  const dir = setup(t);
  assert.equal((await run(dir, ...ALL)).status, 0);
  assert.equal(config(dir).finish, 'commit-branch');
  for (const mode of ['commit-branch-merge', 'commit-branch-merge-push', 'do-nothing']) {
    assert.equal((await run(dir, '--finish', mode)).status, 0);
    assert.equal(config(dir).finish, mode);
    assert.equal((await run(dir)).status, 0);
    assert.equal(config(dir).finish, mode);
  }
});

test('finish refuses any other value, including the old names', async (t) => {
  const dir = setup(t);
  assert.equal((await run(dir, ...ALL)).status, 0);
  for (const value of ['branch', 'merge', 'push']) {
    const refused = await run(dir, '--finish', value);
    assert.equal(refused.status, 1);
    assert.match(refused.stderr, /--finish takes commit-branch, commit-branch-merge, commit-branch-merge-push, do-nothing/);
  }
  assert.equal(config(dir).finish, 'commit-branch');
});

for (const [old, converted] of [['branch', 'commit-branch'], ['merge', 'commit-branch-merge']]) {
  test(`a saved ${old} converts once to ${converted}`, async (t) => {
    const dir = setup(t);
    assert.equal((await run(dir, ...ALL)).status, 0);
    write(dir, '.loom/config.json', JSON.stringify({ ...config(dir), finish: old }));
    const out = await run(dir);
    assert.equal(out.status, 0, out.stdout + out.stderr);
    assert.equal(config(dir).finish, converted);
    assert.equal((await run(dir)).status, 0);
    assert.equal(config(dir).finish, converted);
  });
}

test('a saved finish value setup does not know is refused and left as it is', async (t) => {
  const dir = setup(t);
  assert.equal((await run(dir, ...ALL)).status, 0);
  write(dir, '.loom/config.json', JSON.stringify({ ...config(dir), finish: 'push' }));
  const out = await run(dir);
  assert.equal(out.status, 1);
  assert.match(out.stderr, /--finish takes/);
  assert.equal(config(dir).finish, 'push');
});

test('a saved config without a finish key, or without a file, means commit-branch', async (t) => {
  const dir = setup(t);
  assert.equal((await run(dir, ...ALL)).status, 0);
  const { finish, ...rest } = config(dir);
  write(dir, '.loom/config.json', JSON.stringify(rest));
  assert.equal((await run(dir)).status, 0);
  assert.equal(config(dir).finish, 'commit-branch');
  rmSync(join(dir, '.loom/config.json'));
  assert.equal((await run(dir, ...ALL)).status, 0);
  assert.equal(config(dir).finish, 'commit-branch');
});

test('GitHub CI is opt-in, limited to pull requests and the default branch, and removable', async (t) => {
  const dir = setup(t);
  git(dir, 'symbolic-ref', 'HEAD', 'refs/heads/trunk');
  const out = await run(dir, ...ALL, '--ci', 'github');
  assert.equal(out.status, 0, out.stdout + out.stderr);
  assert.match(out.stdout, /protect\.md/);
  assert.match(out.stdout, /note: No remote default branch is known.*"trunk"/);
  assert.match(read(dir, WORKFLOW), /^on:\n  pull_request:\n  push:\n    branches: \["trunk"\]\n/m);
  git(dir, 'checkout', '-qb', 'feature');
  assert.match((await run(dir)).stdout, /nothing to change/);
  assert.equal((await run(dir, '--ci', 'off')).status, 0);
  assert.ok(!existsSync(join(dir, WORKFLOW)));
});

test('a setup saved with CI on keeps the GitHub job, and the earlier workflow can be removed', async (t) => {
  const dir = setup(t);
  assert.equal((await run(dir, ...ALL, '--ci', 'github')).status, 0);
  const earlier = read(dir, WORKFLOW).replace(/^on:\n(?: .*\n)+/m, 'on: [push, pull_request]\n');
  write(dir, WORKFLOW, earlier);
  write(dir, '.loom/config.json', JSON.stringify({ ...config(dir), ci: true }));
  assert.equal((await run(dir)).status, 0);
  assert.equal(config(dir).ci, 'github');
  assert.match(read(dir, WORKFLOW), /branches: \[/);
  write(dir, WORKFLOW, earlier);
  assert.equal((await run(dir, '--ci', 'off')).status, 0);
  assert.ok(!existsSync(join(dir, WORKFLOW)));
});

test('an edited workflow is kept when CI is switched off', async (t) => {
  const dir = setup(t);
  assert.equal((await run(dir, ...ALL, '--ci', 'github')).status, 0);
  const edited = `${read(dir, WORKFLOW)}# mine\n`;
  write(dir, WORKFLOW, edited);
  assert.match((await run(dir, '--ci', 'off')).stdout, /note: \.github\/workflows\/loom\.yml was kept/);
  assert.equal(read(dir, WORKFLOW), edited);
  assert.equal(config(dir).ci, false);
});

test('GitLab CI writes a job file and a pipeline file that includes it, and removes both', async (t) => {
  const dir = setup(t);
  const out = await run(dir, ...ALL, '--ci', 'gitlab');
  assert.equal(out.status, 0, out.stdout + out.stderr);
  assert.match(read(dir, '.gitlab/loom.yml'), /node \.loom\/validate\.mjs check/);
  assert.equal(read(dir, '.gitlab-ci.yml'), 'include:\n  - local: .gitlab/loom.yml\n');
  assert.ok(!existsSync(join(dir, '.github')));
  assert.match((await run(dir)).stdout, /nothing to change/);
  assert.equal((await run(dir, '--ci', 'github')).status, 0);
  assert.ok(!existsSync(join(dir, '.gitlab/loom.yml')));
  assert.ok(!existsSync(join(dir, '.gitlab-ci.yml')));
  assert.ok(existsSync(join(dir, WORKFLOW)));
});

test('an existing GitLab pipeline is never edited', async (t) => {
  const own = 'build:\n  script: [make]\n';
  const dir = setup(t, { '.gitlab-ci.yml': own });
  const out = await run(dir, ...ALL, '--ci', 'gitlab');
  assert.equal(out.status, 0, out.stdout + out.stderr);
  assert.match(out.stdout, /note: \.gitlab-ci\.yml was left unchanged.*- local: \.gitlab\/loom\.yml/);
  assert.equal(read(dir, '.gitlab-ci.yml'), own);
  write(dir, '.gitlab-ci.yml', `# - local: .gitlab/loom.yml\n${own}`);
  assert.match((await run(dir)).stdout, /was left unchanged.*test stage/);
  write(dir, '.gitlab-ci.yml', `include:\n  - local: .gitlab/loom.yml\n${own}`);
  assert.match((await run(dir, '--ci', 'off')).stdout, /\.gitlab\/loom\.yml was kept because \.gitlab-ci\.yml includes it/);
  assert.ok(existsSync(join(dir, '.gitlab/loom.yml')));
  write(dir, '.gitlab-ci.yml', own);
  assert.equal((await run(dir)).status, 0);
  assert.ok(!existsSync(join(dir, '.gitlab/loom.yml')));
});

test('switching off removes the pipeline file setup wrote although the job file is already gone', async (t) => {
  const dir = setup(t);
  assert.equal((await run(dir, ...ALL, '--ci', 'gitlab')).status, 0);
  rmSync(join(dir, '.gitlab/loom.yml'));
  assert.equal((await run(dir, '--ci', 'off')).status, 0);
  assert.ok(!existsSync(join(dir, '.gitlab-ci.yml')));
});

test('an edited GitLab job is kept and named', async (t) => {
  const dir = setup(t);
  assert.equal((await run(dir, ...ALL, '--ci', 'gitlab')).status, 0);
  write(dir, '.gitlab/loom.yml', `${read(dir, '.gitlab/loom.yml')}# mine\n`);
  assert.match((await run(dir, '--ci', 'off')).stdout, /note: \.gitlab\/loom\.yml was kept/);
  assert.ok(existsSync(join(dir, '.gitlab/loom.yml')));
  assert.ok(existsSync(join(dir, '.gitlab-ci.yml')));
});

test('an unknown CI choice is refused', async (t) => {
  const out = await run(setup(t), ...ALL, '--ci', 'jenkins');
  assert.equal(out.status, 1);
  assert.match(out.stderr, /--ci takes off, github, gitlab/);
});

test('setup works after loom-init was installed into the repository itself', async (t) => {
  const dir = setup(t);
  const windows = process.platform === 'win32';
  const args = ['--yes', 'skills@1.10.0', 'add', join(root, 'skills'), '--skill', 'loom-init', '-a', 'claude-code', '--copy', '-y'];
  const added = windows
    ? spawnSync(['npx', ...args.map((a) => `"${a}"`)].join(' '), { cwd: dir, encoding: 'utf8', shell: true, env: npxEnv })
    : spawnSync('npx', args, { cwd: dir, encoding: 'utf8', env: npxEnv });
  assert.equal(added.status, 0, added.stdout + added.stderr);
  // The owner committed the installed copies, so the setup commit sees a consistent set of folders.
  commit(dir, 'loom-init');
  const out = runReal(dir, ...ALL);
  assert.equal(out.status, 0, out.stdout + out.stderr);
  assert.doesNotMatch(out.stdout, /to an existing setup/);
  assert.ok(existsSync(join(dir, '.agents/skills/loom-init/SKILL.md')));
});

test('adding skills to an existing setup says the earlier ones were not updated', async (t) => {
  const dir = setup(t);
  assert.equal((await run(dir, '--harnesses', 'codex')).status, 0);
  rmSync(join(dir, '.agents/skills/loom-spec'), { recursive: true });
  const out = await run(dir, '--harnesses', 'codex');
  assert.equal(out.status, 0, out.stdout + out.stderr);
  assert.match(out.stdout,
    /note: Added loom-spec to an existing setup; the skills installed earlier/);
  assert.match(out.stdout, /were not updated\. Update them with loom-equip\./);
});

function addSkills(dir, from, ...args) {
  const all = ['--yes', 'skills@1.10.0', 'add', from, ...args, '--copy', '-y'];
  const out = process.platform === 'win32'
    ? spawnSync(['npx', ...all.map((a) => `"${a}"`)].join(' '), { cwd: dir, encoding: 'utf8', shell: true, env: npxEnv })
    : spawnSync('npx', all, { cwd: dir, encoding: 'utf8', env: npxEnv });
  assert.equal(out.status, 0, out.stdout + out.stderr);
}

test('adding a harness keeps a locally edited skill', async (t) => {
  const dir = setup(t);
  assert.equal((await run(dir, '--harnesses', 'codex')).status, 0);
  const path = '.agents/skills/loom-spec/SKILL.md';
  const edited = `${read(dir, path)}\nLocal rule.\n`;
  write(dir, path, edited);
  const out = await run(dir, '--harnesses', 'claude-code,codex');
  assert.equal(read(dir, path), edited);
  assert.equal(read(dir, '.claude/skills/loom-spec/SKILL.md'), edited);
  assert.doesNotMatch(out.stdout, /^installed /m);
});

test('an edited third-party skill gains its missing copy and setup succeeds', async (t) => {
  const source = folder(t, 'loom-source-');
  write(source, 'skills/mine/SKILL.md', '---\nname: mine\ndescription: Mine. Use when testing.\n---\nbody\n');
  const dir = setup(t);
  addSkills(dir, source, '--skill', 'mine', '-a', 'codex');
  write(dir, '.agents/skills/mine/SKILL.md', `${read(dir, '.agents/skills/mine/SKILL.md')}edit\n`);
  // The owner committed the skill with its edit, so the setup commit sees a consistent pair of folders.
  commit(dir, 'skill');
  const out = await run(dir, ...ALL);
  assert.equal(out.status, 0, out.stdout + out.stderr);
  assert.equal(read(dir, '.claude/skills/mine/SKILL.md'), read(dir, '.agents/skills/mine/SKILL.md'));
});

for (const [label, text] of [
  ['a start marker without an end', '# A\n\n<!-- loom:start v:1 -->\nmine\n'],
  ['a second start marker', '<!-- loom:start v:1 -->\nmine\n<!-- loom:start v:2 -->\n<!-- loom:end -->\n'],
  ['an end before its start', '<!-- loom:end -->\nmine\n<!-- loom:start v:2 -->\n'],
]) {
  test(`setup stops before writing when AGENTS.md has ${label}`, async (t) => {
    const dir = setup(t, { 'AGENTS.md': text });
    const out = await run(dir, ...ALL);
    assert.equal(out.status, 1);
    assert.match(out.stderr, /loom markers/);
    assert.equal(read(dir, 'AGENTS.md'), text);
    assert.ok(!existsSync(join(dir, '.loom')));
    assert.ok(!existsSync(join(dir, '.agents')));
  });
}

test('an active hook of any kind keeps the hook path unchanged', async (t) => {
  const dir = setup(t);
  write(dir, '.git/hooks/pre-push', '#!/bin/sh\nexit 0\n');
  const out = await run(dir, ...ALL);
  assert.equal(out.status, 0, out.stdout + out.stderr);
  assert.match(out.stdout, /note: This clone already has Git hooks \(.*pre-push/);
  assert.equal(spawnSync('git', ['-C', dir, 'config', '--local', '--get', 'core.hooksPath']).status, 1);
});

test('setup runs no program planted in the repository', { skip: process.platform !== 'win32' }, async (t) => {
  const dir = setup(t, { 'npx.cmd': '@echo off\r\necho planted> planted.txt\r\nexit /b 1\r\n' });
  copyFileSync(process.execPath, join(dir, 'git.exe'));
  const env = { ...npxEnv };
  delete env.NoDefaultCurrentDirectoryInExePath;
  const out = spawnSync(process.execPath, [init, '--source', root, '--harnesses', 'codex'], { cwd: dir, encoding: 'utf8', env });
  assert.ok(!existsSync(join(dir, 'planted.txt')), 'the planted package runner ran');
  assert.equal(out.status, 0, out.stdout + out.stderr);
});

test('setup keeps an existing pack skill that is not in the lock file', async (t) => {
  const mine = '---\nname: loom-spec\ndescription: Mine. Use when testing.\n---\nmine\n';
  const dir = setup(t, { '.agents/skills/loom-spec/SKILL.md': mine });
  commit(dir, 'skill');
  const out = await run(dir, '--harnesses', 'claude-code,codex');
  assert.equal(out.status, 0, out.stdout + out.stderr);
  assert.equal(read(dir, '.agents/skills/loom-spec/SKILL.md'), mine);
  assert.equal(read(dir, '.claude/skills/loom-spec/SKILL.md'), mine);
  assert.match(out.stdout, /loom-spec is present but not in skills-lock\.json; kept/);
});

test('a tracked file inside an ignored folder is committed by the setup commit, and nothing stays staged', async (t) => {
  const dir = setup(t);
  assert.equal((await run(dir, ...ALL)).status, 0);
  write(dir, '.gitignore', '.loom/\n');
  commit(dir, 'ignore');
  const out = await run(dir, '--finish', 'commit-branch-merge');
  assert.equal(out.status, 0, out.stdout + out.stderr);
  assert.match(git(dir, 'show', '--name-only', '--format=', 'HEAD'), /^\.loom\/config\.json$/m);
  assert.equal(git(dir, 'diff', '--cached', '--name-only'), '');
  assert.equal(git(dir, 'status', '--porcelain'), '');
  assert.equal(config(dir).finish, 'commit-branch-merge');
});

test('a tracked skill folder inside an ignored folder is committed whole by the setup commit', async (t) => {
  const dir = setup(t);
  assert.equal((await run(dir, ...ALL)).status, 0);
  // The owner commits a stale Claude copy under an ignore rule (hooks off, as the owner's commit is not under test),
  // then the copy is removed so setup restores it from .agents; the restored file differs from the committed one.
  const restored = read(dir, '.claude/skills/loom-spec/SKILL.md');
  write(dir, '.claude/skills/loom-spec/SKILL.md', 'stale\n');
  write(dir, '.gitignore', '.claude/\n');
  git(dir, 'add', '-A');
  git(dir, '-c', 'core.hooksPath=/dev/null', 'commit', '-qm', 'owner');
  rmSync(join(dir, '.claude/skills/loom-spec/SKILL.md'));
  const out = await run(dir, ...ALL);
  assert.equal(out.status, 0, out.stdout + out.stderr);
  assert.match(git(dir, 'show', '--name-only', '--format=', 'HEAD'), /^\.claude\/skills\/loom-spec\/SKILL\.md$/m);
  assert.equal(read(dir, '.claude/skills/loom-spec/SKILL.md'), restored);
  assert.equal(git(dir, 'diff', '--cached', '--name-only'), '');
  assert.equal(git(dir, 'status', '--porcelain'), '');
});

test('a failed commit leaves nothing staged that setup staged', async (t) => {
  // An empty repository with a failing pre-commit hook: the commit fails before any commit exists.
  const dir = setup(t);
  write(dir, '.git/hooks/pre-commit', '#!/bin/sh\nexit 1\n');
  chmodSync(join(dir, '.git/hooks/pre-commit'), 0o755);
  const out = await run(dir, ...ALL, '--hook', 'off');
  assert.equal(out.status, 1, out.stdout + out.stderr);
  assert.match(out.stderr, /commit failed; setup unstaged its paths/);
  assert.equal(git(dir, 'diff', '--cached', '--name-only'), '');
  assert.ok(existsSync(join(dir, 'AGENTS.md')));
});

test('an empty repository with a hook that edits a file and fails leaves nothing staged', async (t) => {
  // The hook appends to AGENTS.md after it is staged, so Git refuses an unforced removal from the index.
  const dir = setup(t);
  write(dir, '.git/hooks/pre-commit', '#!/bin/sh\necho "edited by hook" >> AGENTS.md\nexit 1\n');
  chmodSync(join(dir, '.git/hooks/pre-commit'), 0o755);
  const out = await run(dir, ...ALL, '--hook', 'off');
  assert.equal(out.status, 1, out.stdout + out.stderr);
  assert.match(out.stderr, /commit failed; setup unstaged its paths/);
  assert.equal(git(dir, 'diff', '--cached', '--name-only'), '');
  assert.ok(existsSync(join(dir, 'AGENTS.md')));
  assert.ok(existsSync(join(dir, 'GLOSSARY.md')));
});

test('a failed check names an ignored path to commit after the rule is removed, without the skill sentence', async (t) => {
  const dir = setup(t, { '.gitignore': 'GLOSSARY.md\n', '.loom/allow': '' });
  write(dir, 'docs/research/notes.md', '# notes\n');
  const out = await run(dir, ...ALL);
  assert.equal(out.status, 1, out.stdout + out.stderr);
  assert.match(out.stdout, /note: the validator check failed.*Git ignores GLOSSARY\.md; commit them after the ignore rule is removed/);
  assert.doesNotMatch(out.stdout, /skill folder/);
  assert.equal(git(dir, 'diff', '--cached', '--name-only'), '');
});

test('a first setup run stays within its budget of git calls', async (t) => {
  const dir = setup(t);
  const trace = join(folder(t, 'loom-trace-'), 'git.jsonl');
  const env = withStandIn({ ...process.env, GIT_TRACE2_EVENT: trace });
  const args = [init, '--source', root, '--harnesses', 'claude-code,codex,kiro'];
  const out = await new Promise((resolve) => execFile(process.execPath, args, { cwd: dir, encoding: 'utf8', env },
    (error, stdout, stderr) => resolve({ status: error ? error.code : 0, stdout, stderr })));
  assert.equal(out.status, 0, out.stdout + out.stderr);
  const calls = read(dirname(trace), 'git.jsonl').split('\n').filter((line) => line.includes('"event":"start"')).length;
  assert.ok(calls > 0 && calls <= 130, calls + ' git calls');
});

describe('setup', { concurrency: 8 }, () => {
  for (const args of cases) nodeTest(...args);
});
