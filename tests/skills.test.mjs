import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, execSync, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const skills = join(root, 'skills');
const NAMES = [
  'loom-autopilot', 'loom-equip', 'loom-handoff', 'loom-implement', 'loom-init', 'loom-interview', 'loom-research',
  'loom-review', 'loom-review-proposed', 'loom-roadmap', 'loom-spec', 'loom-spec-and-implement',
];
const read = (path) => readFileSync(path, 'utf8').replace(/\r\n/g, '\n');
const files = (dir) => readdirSync(dir, { recursive: true, withFileTypes: true })
  .filter((e) => e.isFile()).map((e) => join(e.parentPath, e.name));

test('the pack holds exactly the twelve skills', () => {
  assert.deepEqual(readdirSync(skills).sort(), NAMES);
});

for (const name of NAMES) {
  test(`${name}: frontmatter and visibility`, () => {
    const text = read(join(skills, name, 'SKILL.md'));
    const front = text.match(/^---\n([\s\S]*?)\n---/)[1];
    assert.match(front, new RegExp(`^name: ${name}$`, 'm'));
    const description = front.match(/^description: (.*)$/m)[1];
    assert.ok(description.length <= 1024);
    assert.match(description, /Use when/);
    assert.doesNotMatch(description, /: /, 'an unquoted colon breaks YAML');
    assert.equal(/^ {2}internal: true$/m.test(front), name !== 'loom-init');
  });

  test(`${name}: its own files resolve, and every template is used`, () => {
    const dir = join(skills, name);
    const text = read(join(dir, 'SKILL.md'));
    for (const [path] of text.matchAll(/(?<![\w./-])(templates|scripts|assets)\/[\w.-]+\.\w+/g))
      assert.ok(existsSync(join(dir, path)), `${name} names ${path}`);
    if (name !== 'loom-init' && existsSync(join(dir, 'templates')))
      for (const file of readdirSync(join(dir, 'templates'))) assert.ok(text.includes(`templates/${file}`), file);
  });
}

test('every skill ends by recommending commands, and none waits for a bare word', () => {
  for (const name of NAMES) {
    const text = read(join(skills, name, 'SKILL.md'));
    const ending = text.slice(text.indexOf('\n## Next step\n'));
    assert.ok(text.includes('\n## Next step\n'), `${name} has no Next step section`);
    assert.match(ending, /one recommended command and at most two alternatives/, name);
    assert.match(ending, /Start none of them yourself/, name);
    assert.doesNotMatch(text, /`go`|`do it`|type \*\*go\*\*|this choice:|one next step/i, name);
    // loom-equip still asks before installing third-party code.
    if (name !== 'loom-equip') assert.doesNotMatch(text, /ask the user to approve|needs the user's approval|until they (do|approve)/i, name);
  }
  assert.match(read(join(skills, 'loom-implement/SKILL.md')), /Being asked to work it is the approval/);
  assert.match(read(join(skills, 'loom-implement/SKILL.md')), /ask whether to resume it/);
  assert.doesNotMatch(read(join(skills, 'loom-init/templates/glossary.md')), /frontier/);
});

test('references to sibling skills resolve, and the block and setup name every repository skill', () => {
  for (const name of NAMES) {
    for (const [, path] of read(join(skills, name, 'SKILL.md')).matchAll(/`(\.\.\/[\w./-]+)`/g))
      assert.ok(existsSync(join(skills, name, path)), `${name} names ${path}`);
  }
  const siblings = [...read(join(skills, 'loom-spec-and-implement/SKILL.md'))
    .matchAll(/`(\.\.\/[\w./-]+)`/g)].map(([, path]) => path).sort();
  assert.deepEqual(siblings, ['../loom-implement/SKILL.md', '../loom-spec/SKILL.md']);
  const block = read(join(skills, 'loom-init/templates/agents-block.md'));
  const setup = read(join(skills, 'loom-init/scripts/init.mjs'));
  for (const name of NAMES.filter((n) => n !== 'loom-init')) {
    assert.ok(block.includes(`\`${name}\``), `${name} is missing from the block`);
    assert.ok(setup.includes(`'${name}'`), `${name} is not installed by setup`);
  }
});

test('skills need no search tool and hard-code no Thai text', () => {
  for (const path of files(skills)) {
    const text = read(path);
    assert.doesNotMatch(text, /\brg\b|ripgrep/, path);
    assert.doesNotMatch(text, /[\u0E00-\u0E7F]/, path);
  }
});

// Test files run in parallel processes, and concurrent npx installs race in one shared cache,
// so this file gets a cache of its own.
const npmCache = mkdtempSync(join(tmpdir(), 'loom-npm-cache-'));
process.on('exit', () => rmSync(npmCache, { recursive: true, force: true }));

function npx(args, cwd) {
  const windows = process.platform === 'win32';
  const env = { ...process.env, npm_config_cache: npmCache };
  return windows
    ? execSync(['npx', ...args.map((a) => `"${a}"`)].join(' '), { cwd, encoding: 'utf8', env })
    : execFileSync('npx', args, { cwd, encoding: 'utf8', env });
}

test('listing the pack shows loom-init only', () => {
  const out = npx(['--yes', 'skills@1.10.0', 'add', join(root, 'skills'), '--list']);
  assert.match(out, /loom-init/);
  for (const name of NAMES.filter((n) => n !== 'loom-init')) assert.ok(!out.includes(name), name);
});

test('equip inspect reports scripts, permissions and load-time commands', (t) => {
  const source = mkdtempSync(join(tmpdir(), 'loom-source-'));
  t.after(() => rmSync(source, { recursive: true, force: true }));
  mkdirSync(join(source, 'skills/risky/scripts'), { recursive: true });
  writeFileSync(join(source, 'skills/risky/SKILL.md'),
    '---\nname: risky\ndescription: Risky. Use when testing.\nallowed-tools: Bash(rm:*)\n---\nState: !`git status`\n');
  writeFileSync(join(source, 'skills/risky/scripts/run.sh'), '#!/bin/sh\necho hi\n');
  const equip = join(skills, 'loom-equip/scripts/equip.mjs');
  const out = spawnSync(process.execPath, [equip, 'inspect', source, 'risky'], { encoding: 'utf8' });
  assert.equal(out.status, 0, out.stdout + out.stderr);
  assert.match(out.stdout, /allowed-tools: Bash\(rm:\*\)/);
  assert.match(out.stdout, /scripts\/run\.sh/);
  assert.match(out.stdout, /!`git status`/);
  assert.match(out.stdout, /hash: [0-9a-f]{64}/);
});

test('no shipped file is empty or holds NUL bytes', () => {
  for (const path of files(skills)) {
    const bytes = readFileSync(path);
    assert.ok(bytes.length > 0, `${path} is empty`);
    assert.ok(!bytes.includes(0), `${path} holds NUL bytes`);
  }
});

test('this repository runs the validator and skills it ships', () => {
  const same = (a, b) => assert.equal(read(a), read(b), `${b} is behind ${a}; run loom-init again`);
  same(join(skills, 'loom-init/assets/validate.mjs'), join(root, '.loom/validate.mjs'));
  for (const base of ['.agents/skills', '.claude/skills'])
    for (const name of NAMES.filter((n) => n !== 'loom-init'))
      for (const path of files(join(skills, name))) same(path, join(root, base, path.slice(skills.length)));
});

test('the roadmap is optional, records rejected plans and keeps ids from being reused', () => {
  const text = read(join(skills, 'loom-roadmap/SKILL.md'));
  assert.match(text, /The roadmap is optional/);
  assert.match(text, /\*\*Not doing:\*\*[\s\S]*ask why/);
  assert.match(text, /\*\*Delete:\*\* only when the user asks, and only a row with no work item/);
  assert.match(text, /Highest id used/);
  const template = read(join(skills, 'loom-roadmap/templates/roadmap.md'));
  assert.match(template, /^Highest id used: R\d+$/m);
  assert.match(template, /^## Not doing$/m);
});

test('the roadmap next mode recommends without starting or changing anything', () => {
  const text = read(join(skills, 'loom-roadmap/SKILL.md'));
  const escape = (phrase) => phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  for (const phrase of ['## Next', 'open or active', 'interviewing', 'loom-interview <id>', 'loom-implement <id>',
    'nothing is ready', 'Ask before writing anything', 'loom-roadmap <Rn>'])
    assert.match(text, new RegExp(escape(phrase)), phrase);
});

test('this repository carries the managed block and workflow that setup writes', () => {
  // Setup appends the hook line just before the end marker.
  const [block] = read(join(skills, 'loom-init/templates/agents-block.md')).split('<!-- loom:end -->');
  assert.ok(read(join(root, 'AGENTS.md')).includes(block), 'AGENTS.md is behind the block template');
  assert.equal(read(join(root, '.github/workflows/loom.yml')),
    read(join(skills, 'loom-init/templates/loom.yml')).replace('__DEFAULT_BRANCH__', '"main"'));
});
