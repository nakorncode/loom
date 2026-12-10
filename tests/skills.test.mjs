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
// A person installs these for their own agent; every other skill is installed into the repository.
const PERSONAL = ['loom-init', 'loom-update'];
const REPOSITORY = NAMES.filter((n) => !PERSONAL.includes(n));
// The guide recommends from a Choose table rather than a Next step section, and changes nothing.
const ENDINGS = { 'loom-guide': '\n## Choose\n' };
const read = (path) => readFileSync(path, 'utf8').replace(/\r\n/g, '\n');
const files = (dir) => readdirSync(dir, { recursive: true, withFileTypes: true })
  .filter((e) => e.isFile()).map((e) => join(e.parentPath, e.name));

for (const name of NAMES) {
  test(`${name}: frontmatter and visibility`, () => {
    const text = read(join(skills, name, 'SKILL.md'));
    const front = text.match(/^---\n([\s\S]*?)\n---/)[1];
    assert.match(front, new RegExp(`^name: ${name}$`, 'm'));
    const description = front.match(/^description: (.*)$/m)[1];
    assert.ok(description.length <= 1024);
    assert.match(description, /Use when/);
    assert.doesNotMatch(description, /: /, 'an unquoted colon breaks YAML');
    assert.equal(/^ {2}internal: true$/m.test(front), !PERSONAL.includes(name));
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

test('every skill has the section that ends it', () => {
  for (const name of NAMES) {
    const text = read(join(skills, name, 'SKILL.md'));
    const heading = ENDINGS[name] ?? '\n## Next step\n';
    assert.ok(text.includes(heading), `${name} has no ${heading.trim()} section`);
  }
});

test('references to sibling skills resolve, and the managed block names every repository skill', () => {
  for (const name of NAMES) {
    for (const [, path] of read(join(skills, name, 'SKILL.md')).matchAll(/`(\.\.\/[\w./-]+)`/g))
      assert.ok(existsSync(join(skills, name, path)), `${name} names ${path}`);
  }
  const siblings = [...read(join(skills, 'loom-implement/SKILL.md'))
    .matchAll(/`(\.\.\/[\w./-]+)`/g)].map(([, path]) => path);
  assert.ok(siblings.includes('../loom-spec/SKILL.md'), 'loom-implement writes its spec with loom-spec');
  const block = read(join(skills, 'loom-init/templates/agents-block.md'));
  for (const name of REPOSITORY)
    assert.ok(block.includes(`\`${name}\``), `${name} is missing from the block`);
});

test('both install commands of loom-init name every repository skill', () => {
  const commands = read(join(skills, 'loom-init/SKILL.md')).split('\n').filter((line) => line.includes('--skill '));
  assert.equal(commands.length, 2);
  for (const command of commands)
    assert.deepEqual(command.split('--skill ')[1].split(' -a ')[0].split(' ').sort(), REPOSITORY);
});

test('skills hard-code no Thai text', () => {
  for (const path of files(skills)) {
    const text = read(path);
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

test('listing the pack shows the two personal skills only', () => {
  const out = npx(['--yes', 'skills@1.10.0', 'add', join(root, 'skills'), '--list']);
  for (const name of PERSONAL) assert.ok(out.includes(name), name);
  for (const name of REPOSITORY) assert.ok(!out.includes(name), name);
});

test('no shipped file is empty or holds NUL bytes', () => {
  for (const path of files(skills)) {
    const bytes = readFileSync(path);
    assert.ok(bytes.length > 0, `${path} is empty`);
    assert.ok(!bytes.includes(0), `${path} holds NUL bytes`);
  }
});

test('the roadmap template has the Highest id line and the Not doing heading', () => {
  const template = read(join(skills, 'loom-roadmap/templates/roadmap.md'));
  assert.match(template, /^Highest id used: R\d+$/m);
  assert.match(template, /^## Not doing$/m);
});

test('this repository carries the managed block of the template', () => {
  // The finish mode line is the owner's choice, so it is left out of the comparison.
  const withoutMode = (text) => text.replace(/^- Finish mode: .*\n/m, '');
  const [block] = read(join(skills, 'loom-init/templates/agents-block.md')).split('<!-- loom:end -->');
  assert.ok(withoutMode(read(join(root, 'AGENTS.md'))).includes(withoutMode(block)), 'AGENTS.md is behind the block template');
});
