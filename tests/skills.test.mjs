import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, execSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const skills = join(root, 'skills');
const NAMES = readdirSync(skills).sort();
// Skills that only the owner may start.
const OWNER_STARTED = ['loom-autopilot', 'loom-confirm', 'loom-improve', 'loom-init', 'loom-spec'];
const read = (path) => readFileSync(path, 'utf8').replace(/\r\n/g, '\n');
const files = (dir) => readdirSync(dir, { recursive: true, withFileTypes: true })
  .filter((e) => e.isFile()).map((e) => join(e.parentPath, e.name));

for (const name of NAMES) {
  test(`${name}: frontmatter and who may start it`, () => {
    const front = read(join(skills, name, 'SKILL.md')).match(/^---\n([\s\S]*?)\n---/)[1];
    assert.match(front, new RegExp(`^name: ${name}$`, 'm'));
    const description = front.match(/^description: (.*)$/m)[1];
    assert.ok(description.length <= 1024);
    assert.match(description, /Use when/);
    assert.doesNotMatch(description, /: /, 'an unquoted colon breaks YAML');
    assert.doesNotMatch(front, /internal: true/, 'a hidden skill is not installed globally');
    const owner = OWNER_STARTED.includes(name);
    assert.equal(/^disable-model-invocation: true$/m.test(front), owner);
    assert.equal(existsSync(join(skills, name, 'agents/openai.yaml')), owner);
  });

  test(`${name}: the files it names resolve, and every template is used`, () => {
    const dir = join(skills, name);
    const text = read(join(dir, 'SKILL.md'));
    for (const [path] of text.matchAll(/(?<![\w./-])(templates|references|scripts)\/[\w.-]+\.\w+/g))
      assert.ok(existsSync(join(dir, path)), `${name} names ${path}`);
    for (const [, path] of text.matchAll(/`(\.\.\/[\w./-]+)`/g))
      assert.ok(existsSync(join(dir, path)), `${name} names ${path}`);
    if (existsSync(join(dir, 'templates')))
      for (const file of readdirSync(join(dir, 'templates'))) assert.ok(text.includes(`templates/${file}`), file);
  });
}

test('the LOOM.md template is versioned and names every skill', () => {
  const template = read(join(skills, 'loom-init/templates/loom.md'));
  assert.match(template, /^<!-- loom v:\d+ -->\n/);
  for (const name of NAMES) assert.ok(template.includes(`\`${name}\``), `${name} is missing`);
});

test('no skill names a skill that does not exist', () => {
  for (const path of files(skills)) {
    for (const [, name] of read(path).matchAll(/`(loom-[a-z-]+)[` ]/g))
      assert.ok(NAMES.includes(name), `${path} names ${name}`);
  }
});

test('skills hard-code no Thai text', () => {
  for (const path of files(skills)) assert.doesNotMatch(read(path), /[\u0E00-\u0E7F]/, path);
});

test('no shipped file is empty or holds NUL bytes', () => {
  for (const path of files(skills)) {
    const bytes = readFileSync(path);
    assert.ok(bytes.length > 0, `${path} is empty`);
    assert.ok(!bytes.includes(0), `${path} holds NUL bytes`);
  }
});

test('the plan template has the Highest id line and the Not doing heading', () => {
  const template = read(join(skills, 'loom-plan/templates/plan.md'));
  assert.match(template, /^Highest id used: P\d+$/m);
  assert.match(template, /^## Not doing$/m);
});

test('ideas have a list, a rule for every session and a step in the skills that sum up', () => {
  const template = read(join(skills, 'loom-init/templates/loom.md'));
  assert.match(template, /^## Ideas$/m);
  for (const name of ['loom-goal', 'loom-interview', 'loom-plan'])
    assert.match(read(join(skills, name, 'SKILL.md')), /docs\/IDEAS\.md/, name);
  assert.match(read(join(skills, 'loom-plan/templates/ideas.md')), /^Highest id used: I\d+$/m);
});

// Test files run in parallel processes, and concurrent npx installs race in one shared cache,
// so this file gets a cache of its own.
const npmCache = mkdtempSync(join(tmpdir(), 'loom-npm-cache-'));
process.on('exit', () => rmSync(npmCache, { recursive: true, force: true }));

function npx(args) {
  const env = { ...process.env, npm_config_cache: npmCache, DO_NOT_TRACK: '1' };
  return process.platform === 'win32'
    ? execSync(['npx', ...args.map((a) => `"${a}"`)].join(' '), { encoding: 'utf8', env })
    : execFileSync('npx', args, { encoding: 'utf8', env });
}

test('the skills CLI lists every skill of the pack', () => {
  const out = npx(['--yes', 'skills@1.10.0', 'add', skills, '--list']);
  for (const name of NAMES) assert.ok(out.includes(name), name);
});
