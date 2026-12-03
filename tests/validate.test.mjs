import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const validator = join(root, 'skills/loom-init/assets/validate.mjs');
const sample = join(root, 'tests/fixtures/sample-repo');
const WORK = 'docs/work/20260105-0900-greeting-flag';
const SPEC = `${WORK}/spec.md`;
const TASK1 = `${WORK}/tasks/01-add-flag.md`;
const TASK2 = `${WORK}/tasks/02-document-flag.md`;
const OLD = 'docs/decisions/20260105-0910-names-from-a-file.md';

/** A throwaway git copy of the sample repository. */
function repo(t) {
  const dir = mkdtempSync(join(tmpdir(), 'loom-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  cpSync(sample, dir, { recursive: true });
  execFileSync('git', ['-C', dir, 'init', '-q']);
  const api = {
    dir,
    read: (path) => readFileSync(join(dir, path), 'utf8').replace(/\r\n/g, '\n'),
    write(path, content) {
      mkdirSync(dirname(join(dir, path)), { recursive: true });
      writeFileSync(join(dir, path), content);
    },
    edit(path, from, to) {
      const before = api.read(path);
      assert.ok(before.includes(from), `${path} lacks ${from}`);
      api.write(path, before.replace(from, to));
    },
    remove: (path) => rmSync(join(dir, path)),
    stage: () => execFileSync('git', ['-C', dir, 'add', '-A'], { stdio: 'ignore' }),
    run(...args) {
      const out = spawnSync(process.execPath, [validator, ...args], { cwd: dir, encoding: 'utf8' });
      return { status: out.status, text: out.stdout + out.stderr };
    },
    passes(...args) {
      const result = api.run('check', ...args);
      assert.equal(result.status, 0, result.text);
    },
    refuses(pattern, ...args) {
      const result = api.run('check', ...args);
      assert.equal(result.status, 1, result.text);
      assert.match(result.text, pattern);
    },
  };
  return api;
}

test('the sample repository passes, in the working tree and staged', (t) => {
  const r = repo(t);
  r.passes();
  r.stage();
  r.passes('--staged');
});

test('an allowlisted ordinary document is accepted and an unlisted one refused', (t) => {
  const r = repo(t);
  r.passes();
  r.write('.loom/allow', '');
  r.refuses(/docs\/guides\/api\.md: Markdown outside/);
});

for (const path of ['TODO.md', 'PLAN_v2_final.md', 'plans/auth.md', '.scratch/x/spec.md', 'plans/data.json', 'src/.scratch/a.txt', `${WORK}/notes.md`]) {
  test(`stray file ${path} is refused`, (t) => {
    const r = repo(t);
    r.write(path, '# stray\n');
    r.refuses(new RegExp(path.replace(/[.]/g, '\\.')));
  });
}

test('code is left alone', (t) => {
  const r = repo(t);
  r.write('src/plans/pricing.js', 'export {};\n');
  r.write('notes.txt', 'text\n');
  r.passes();
});

test('a cycle of blocking tasks is refused', (t) => {
  const r = repo(t);
  r.edit(TASK1, 'blocked_by: []', 'blocked_by: [02]');
  r.refuses(/blocked_by cycle: 0[12] -> 0[12]/);
});

test('a dangling blocker is refused', (t) => {
  const r = repo(t);
  r.edit(TASK2, 'blocked_by: [01]', 'blocked_by: [09]');
  r.refuses(/task 09, which does not exist/);
});

function reopen(r, owns1, owns2) {
  r.edit(SPEC, 'status: done', 'status: active');
  r.edit(TASK1, 'status: done', 'status: open');
  r.edit(TASK2, 'status: dropped', 'status: open');
  r.edit(TASK1, 'owns: [src/greet.js]', `owns: [${owns1}]`);
  r.edit(TASK2, 'owns: [docs/guides]', `owns: [${owns2}]`);
}

test('open tasks with separate paths are accepted', (t) => {
  const r = repo(t);
  reopen(r, 'src/greet.js', 'src/greet.test.js');
  r.passes();
});

for (const [a, b] of [['src/', 'src/a.ts'], ['src/a.ts', 'src'], ['src/**', 'src/lib/a.ts']]) {
  test(`nested ownership ${a} and ${b} is refused while both are open`, (t) => {
    const r = repo(t);
    reopen(r, a, b);
    r.refuses(/overlaps/);
  });
}

test('a done task needs the verify command, output and exit line', (t) => {
  const r = repo(t);
  r.edit(TASK1, 'exit 0\n', '');
  r.refuses(/done needs Evidence/);
});

test('a work item that is still open cannot hold finished tasks', (t) => {
  const r = repo(t);
  r.edit(SPEC, 'status: done', 'status: open');
  r.refuses(/not started/);
});

test('a staged malformed document is refused although the working copy is correct', (t) => {
  const r = repo(t);
  const good = r.read(SPEC);
  r.edit(SPEC, 'status: done', 'status: finished');
  r.stage();
  r.write(SPEC, good);
  r.passes();
  r.refuses(/status "finished"/, '--staged');
});

test('a correct staged document is accepted although the working copy is broken', (t) => {
  const r = repo(t);
  r.stage();
  r.write(SPEC, 'broken\n');
  r.passes('--staged');
});

test('a work item cannot be done without a passing review record', (t) => {
  const r = repo(t);
  r.edit(`${WORK}/review.md`, 'verdict: pass', 'verdict: changes-required');
  r.refuses(/review\.md with verdict pass/);
  r.remove(`${WORK}/review.md`);
  r.refuses(/review\.md with verdict pass/);
});

test('a spec rejects code blocks and unsourced decisions', (t) => {
  const r = repo(t);
  r.edit(SPEC, '| interview round 1 |', '|  |');
  r.edit(SPEC, '## Technical shape', '## Technical shape\n\n```js\n1\n```\n');
  r.refuses(/D1 has no source/);
  r.refuses(/no code blocks/);
});

test('a work item folder with only an interview is accepted, with only tasks refused', (t) => {
  const r = repo(t);
  const id = '20260106-0900-next';
  r.write(`docs/work/${id}/interview.md`, `---\nwork_item: ${id}\ncreated: 2026-01-06\n---\n\n## Facts\n\n## Decisions\n`);
  r.passes();
  r.write(`docs/work/${id}/tasks/01-a.md`, r.read(TASK2));
  r.refuses(/has no spec\.md/);
});

test('a superseded decision needs a successor', (t) => {
  const r = repo(t);
  r.edit(OLD, 'superseded_by: 20260105-0930-names-from-a-flag', 'superseded_by: none');
  r.refuses(/superseded needs superseded_by/);
});

test('the index lists exactly the decisions in force, and the index command rebuilds it', (t) => {
  const r = repo(t);
  r.edit('docs/decisions/INDEX.md', '- [Names come from a flag](20260105-0930-names-from-a-flag.md)\n', '');
  r.refuses(/index is stale/);
  assert.equal(r.run('index').status, 0);
  r.passes();
  assert.doesNotMatch(r.read('docs/decisions/INDEX.md'), /names-from-a-file/);
});

/** Content and lock hash produced by `skills add --copy` 1.10.0 for the same files. */
const SKILL = {
  'SKILL.md': '---\nname: loom-a\ndescription: Test skill a. Use when testing.\nmetadata:\n  internal: true\n---\nbody\n',
  'B.txt': 'b\n',
  'templates/x.md': 'tpl\r\n',
};
const CLI_HASH = '430dcafca2a9cb23b724f7ef629f70635e4b9718067e3decfb3dda071966ce53';

function installed(r) {
  for (const base of ['.agents/skills/loom-a', '.claude/skills/loom-a'])
    for (const [path, content] of Object.entries(SKILL)) r.write(`${base}/${path}`, content);
  r.write('skills-lock.json', JSON.stringify({ version: 2, skills: { 'loom-a': { computedHash: CLI_HASH } } }));
  r.write('.loom/config.json', JSON.stringify({ harnesses: ['claude-code', 'codex'] }));
}

test('skill copies that match the lock file are accepted', (t) => {
  const r = repo(t);
  installed(r);
  r.passes();
  r.stage();
  r.passes('--staged');
});

for (const base of ['.claude/skills/loom-a', '.agents/skills/loom-a']) {
  test(`an edit to ${base} alone is reported`, (t) => {
    const r = repo(t);
    installed(r);
    r.write(`${base}/B.txt`, 'changed\n');
    r.refuses(new RegExp(`${base.replace(/\./g, '\\.')}: differs from skills-lock`));
  });
}

test('a missing Claude Code copy is reported', (t) => {
  const r = repo(t);
  installed(r);
  rmSync(join(r.dir, '.claude/skills'), { recursive: true });
  r.refuses(/missing copy for Claude Code/);
});

test('an unlocked skill whose copies differ is reported', (t) => {
  const r = repo(t);
  r.write('.agents/skills/mine/SKILL.md', 'a\n');
  r.write('.claude/skills/mine/SKILL.md', 'b\n');
  r.refuses(/differs from \.agents\/skills\/mine/);
});

test('a change to the allowlist is flagged for review, other changes are not', (t) => {
  const r = repo(t);
  const git = (...args) => execFileSync('git', ['-C', r.dir, '-c', 'user.email=t@example.invalid', '-c', 'user.name=t', ...args], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
  const commit = () => { r.stage(); git('commit', '-qm', 'x'); return git('rev-parse', 'HEAD').trim(); };
  const base = commit();
  r.write('src/a.js', '1\n');
  commit();
  assert.doesNotMatch(r.run('controls', base).text, /::warning/);
  r.write('.loom/allow', '**\n');
  commit();
  const out = r.run('controls', base);
  assert.equal(out.status, 0, out.text);
  assert.match(out.text, /::warning file=\.loom\/allow::/);
});
