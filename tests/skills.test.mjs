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
    const heading = ENDINGS[name] ?? '\n## Next step\n';
    const ending = text.slice(text.indexOf(heading)).replace(/\s+/g, ' ');
    assert.ok(text.includes(heading), `${name} has no ${heading.trim()} section`);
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

test('references to sibling skills resolve, and the managed block names every repository skill', () => {
  for (const name of NAMES) {
    for (const [, path] of read(join(skills, name, 'SKILL.md')).matchAll(/`(\.\.\/[\w./-]+)`/g))
      assert.ok(existsSync(join(skills, name, path)), `${name} names ${path}`);
  }
  const siblings = [...read(join(skills, 'loom-implement/SKILL.md'))
    .matchAll(/`(\.\.\/[\w./-]+)`/g)].map(([, path]) => path);
  assert.ok(siblings.includes('../loom-spec/SKILL.md'), 'loom-implement writes its spec with loom-spec');
  const block = read(join(skills, 'loom-init/templates/agents-block.md'));
  for (const name of NAMES.filter((n) => n !== 'loom-init'))
    assert.ok(block.includes(`\`${name}\``), `${name} is missing from the block`);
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

test('no shipped file is empty or holds NUL bytes', () => {
  for (const path of files(skills)) {
    const bytes = readFileSync(path);
    assert.ok(bytes.length > 0, `${path} is empty`);
    assert.ok(!bytes.includes(0), `${path} holds NUL bytes`);
  }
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

test('this repository carries the managed block of the template', () => {
  // The finish mode line is the owner's choice, so it is left out of the comparison.
  const withoutMode = (text) => text.replace(/^- Finish mode: .*\n/m, '');
  const [block] = read(join(skills, 'loom-init/templates/agents-block.md')).split('<!-- loom:end -->');
  assert.ok(withoutMode(read(join(root, 'AGENTS.md'))).includes(withoutMode(block)), 'AGENTS.md is behind the block template');
});
