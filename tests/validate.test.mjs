import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { copyFileSync, cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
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

test('an allowlisted file inside a loom folder is accepted and an unlisted one refused', (t) => {
  const r = repo(t);
  r.write('docs/decisions/0001-old.md', '# old\n');
  r.refuses(/docs\/decisions\/0001-old\.md: record file must be named/);
  r.write('.loom/allow', 'docs/decisions/0001-old.md\n');
  r.passes();
});

for (const path of ['docs/decisions/notes/a.md', 'docs/research/plan.md', 'docs/handoff/x/y.md', 'docs/work/loose.md', `${WORK}/notes.md`]) {
  test(`misplaced ${path} is refused`, (t) => {
    const r = repo(t);
    r.write(path, '# stray\n');
    r.refuses(new RegExp(path.replace(/[.]/g, '\\.')));
  });
}

for (const path of [
  'TODO.md', 'CONTRIBUTING.md', 'SECURITY.md', '.github/PULL_REQUEST_TEMPLATE.md', 'packages/b/README.md',
  'docs/intro.md', 'docs/guide/new-page.md', 'docs/adr/0001-x.md', 'plans/auth.md', '.scratch/x/spec.md',
  'packages/a/docs/work/x/spec.md', 'docs/research/data.json', `${WORK}/diagram.svg`,
]) {
  test(`${path} is left alone`, (t) => {
    const r = repo(t);
    r.write(path, '# free\n');
    r.passes();
  });
}

test('blocker cycles, overlapping ownership and free document shapes are accepted', (t) => {
  const r = repo(t);
  r.edit(SPEC, '| interview round 1 |', '|  |');
  r.edit(SPEC, '## Technical shape', '## Technical shape\n\n```js\n1\n```\n');
  r.edit(SPEC, '## Problem', '## Context');
  r.write(`${WORK}/interview.md`, '---\nwork_item: 20260105-0900-greeting-flag\ncreated: 2026-01-05\n---\n\nfree text\n');
  r.passes();
  reopen(r, 'src/', 'src/a.ts');
  r.edit(TASK1, 'blocked_by: []', 'blocked_by: [02]');
  r.passes();
});

test('a dangling blocker is refused', (t) => {
  const r = repo(t);
  r.edit(TASK2, 'blocked_by: [01]', 'blocked_by: [09]');
  r.refuses(/task 09, which does not exist/);
});

function reopen(r, owns1, owns2) {
  r.edit(SPEC, 'status: done', 'status: active');
  r.edit(ROADMAP, '| done |', '| in progress |');
  r.edit(TASK1, 'status: done', 'status: open');
  r.edit(TASK2, 'status: dropped', 'status: open');
  r.edit(TASK1, 'owns: [src/greet.js]', `owns: [${owns1}]`);
  r.edit(TASK2, 'owns: [docs/guides]', `owns: [${owns2}]`);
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

test('an active work item whose tasks are all finished gets a notice and still passes', (t) => {
  const r = repo(t);
  r.edit(SPEC, 'status: done', 'status: active');
  r.edit(ROADMAP, '| done |', '| in progress |');
  r.edit(TASK2, 'status: dropped', 'status: done');
  r.edit(TASK2, '## Evidence', '## Evidence\n\n```\n$ node src/greet.js --help\nUsage: greet\nexit 0\n```\n');
  r.remove(`${WORK}/review.md`);
  const out = r.run('check');
  assert.equal(out.status, 0, out.text);
  assert.match(out.text, /every task is finished and there is no passing review yet/);
});

test('a work item folder with only an interview is accepted, with only tasks refused', (t) => {
  const r = repo(t);
  const id = '20260106-0900-next';
  r.write(`docs/work/${id}/interview.md`, `---\nwork_item: ${id}\ncreated: 2026-01-06\n---\n\n## Facts\n\n## Decisions\n`);
  r.passes();
  r.write(`docs/work/${id}/tasks/01-a.md`, r.read(TASK2));
  r.refuses(/has no spec\.md/);
});

test('a work item may hold questions.md, at its top level and beside a spec only', (t) => {
  const r = repo(t);
  const questions = '| Decision | Work | Status |\n|---|---|---|\n| names | greeting | open |\n\nCommits: 0000000\n';
  r.write(`${WORK}/questions.md`, questions);
  r.passes();
  r.stage();
  r.passes('--staged');
  r.write(`${WORK}/tasks/questions.md`, questions);
  r.refuses(/tasks\/questions\.md: a work item holds only/);
  r.remove(`${WORK}/tasks/questions.md`);
  r.write('docs/work/20260106-0900-next/questions.md', questions);
  r.refuses(/20260106-0900-next: work item has no spec\.md/);
  r.write('docs/work/20260106-0900-next/interview.md', '---\nwork_item: 20260106-0900-next\ncreated: 2026-01-06\n---\n\nfree text\n');
  r.refuses(/20260106-0900-next: work item has no spec\.md/);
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

for (const path of ['.loom/validate.mjs', '.github/workflows/loom.yml']) {
  test(`controls flags a changed ${path}`, (t) => {
    const r = repo(t);
    const git = (...args) => execFileSync('git', ['-C', r.dir, '-c', 'user.email=t@example.invalid', '-c', 'user.name=t', ...args], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
    const commit = () => { r.stage(); git('commit', '-qm', 'x'); return git('rev-parse', 'HEAD').trim(); };
    const base = commit();
    r.write(path, 'changed\n');
    commit();
    const out = r.run('controls', base);
    assert.equal(out.status, 0, out.text);
    assert.match(out.text, new RegExp(`::warning file=${path.replace(/[./]/g, '\\$&')}::`));
  });
}

const ROADMAP = 'docs/ROADMAP.md';

/** Status cell of a roadmap row in the working copy. */
const statusOf = (r, id) => r.read(ROADMAP).split('\n').find((line) => line.startsWith(`| ${id} |`))
  .split(/(?<!\\)\|/)[4].trim();

test('a stale roadmap status is refused, and roadmap rewrites it', (t) => {
  const r = repo(t);
  r.edit(ROADMAP, '| done |', '| in progress |');
  r.refuses(/docs\/ROADMAP\.md: R1 status "in progress" should be "done"; run node \.loom\/validate\.mjs roadmap/);
  const out = r.run('roadmap');
  assert.equal(out.status, 0, out.text);
  assert.match(out.text, /R1: "in progress" -> "done"/);
  assert.equal(statusOf(r, 'R1'), 'done');
  r.passes();
});

test('a staged roadmap status is checked', (t) => {
  const r = repo(t);
  r.edit(ROADMAP, '| done |', '| in progress |');
  r.stage();
  r.edit(ROADMAP, '| in progress |', '| done |');
  r.passes();
  r.refuses(/should be "done"/, '--staged');
});

test('each roadmap status follows its work item', (t) => {
  const r = repo(t);
  const id = '20260106-0900-next';
  r.write(`docs/work/${id}/interview.md`, `---\nwork_item: ${id}\ncreated: 2026-01-06\n---\n\n## Facts\n\n## Decisions\n`);
  r.edit(ROADMAP, '| none | not started |', `| ${id} | x |`);
  const cases = [
    ['status: done', 'status: active', 'in progress'],
    ['status: active', 'status: open', 'specified'],
    ['status: open', 'status: dropped', 'dropped'],
    ['status: dropped', 'status: done', 'done'],
  ];
  for (const [from, to, want] of cases) {
    r.edit(SPEC, from, to);
    assert.equal(r.run('roadmap').status, 0);
    assert.equal(statusOf(r, 'R1'), want);
  }
  assert.equal(r.run('roadmap').status, 0);
  assert.equal(statusOf(r, 'R2'), 'interviewing');
  r.passes();
});

test('a roadmap row naming no work item is refused', (t) => {
  const r = repo(t);
  r.edit(ROADMAP, '| dropped | dropped |', '| 20260107-0900-none | dropped |');
  r.refuses(/R3: Work "20260107-0900-none" must be/);
});

test('roadmap writes nothing without a roadmap or when the roadmap is allowlisted', (t) => {
  const r = repo(t);
  r.edit(ROADMAP, '| done |', '| in progress |');
  r.write('.loom/allow', 'docs/guides/**\ndocs/ROADMAP.md\n');
  const before = r.read(ROADMAP);
  assert.equal(r.run('roadmap').status, 0);
  assert.equal(r.read(ROADMAP), before);
  r.passes();
  r.remove(ROADMAP);
  assert.equal(r.run('roadmap').status, 0);
  assert.throws(() => r.read(ROADMAP));
});

test('index refuses to replace a decision index it did not generate', (t) => {
  const r = repo(t);
  r.write('docs/decisions/INDEX.md', '# My index\n');
  const out = r.run('index');
  assert.equal(out.status, 1, out.text);
  assert.match(out.text, /not generated by loom/);
  assert.equal(r.read('docs/decisions/INDEX.md'), '# My index\n');
});

test('a skill only under .claude/skills is reported unless allowlisted', (t) => {
  const r = repo(t);
  r.write('.claude/skills/loom-b/SKILL.md', 'b\n');
  r.refuses(/^\.claude\/skills\/loom-b: /m);
  r.write('.loom/allow', 'docs/guides/**\n.claude/skills/loom-b/SKILL.md\n');
  r.passes();
});

test('a locked skill only under .claude/skills is reported', (t) => {
  const r = repo(t);
  installed(r);
  rmSync(join(r.dir, '.agents/skills'), { recursive: true });
  r.refuses(/^\.claude\/skills\/loom-a: has no copy in \.agents\/skills/m);
});

test('an allowlisted unlocked skill folder is exempt from the drift check', (t) => {
  const r = repo(t);
  r.write('.agents/skills/mine/SKILL.md', 'a\n');
  r.write('.claude/skills/mine/SKILL.md', 'b\n');
  r.write('.loom/allow', 'docs/guides/**\n.claude/skills/mine/**\n');
  r.passes();
});

test('an allowlisted locked skill folder is exempt from the drift check', (t) => {
  const r = repo(t);
  installed(r);
  r.write('.claude/skills/loom-a/B.txt', 'changed\n');
  r.write('.loom/allow', 'docs/guides/**\n.claude/skills/loom-a/**\n');
  r.passes();
});

test('roadmap leaves a table with a wrong header and a fenced example alone', (t) => {
  const r = repo(t);
  const extra = [
    '', '## Risks', '', '| ID | Risk | Owner | Note |', '|---|---|---|---|', '| R7 | disk | none | keep |', '',
    '## Example', '', '```', '| ID | Item | Work | Status |', '|---|---|---|---|', '| R8 | x | none | EXAMPLE |', '```', '',
  ].join('\n');
  r.write('docs/ROADMAP.md', r.read('docs/ROADMAP.md') + extra);
  const before = r.read('docs/ROADMAP.md');
  r.run('roadmap');
  assert.equal(r.read('docs/ROADMAP.md'), before);
  r.refuses(/a table needs the header/);
});

test('a broad allowlist pattern does not switch off the skill drift check', (t) => {
  const r = repo(t);
  installed(r);
  r.write('.loom/allow', `${r.read('.loom/allow')}**/*.md\n**\n`);
  r.write('.claude/skills/loom-a/B.txt', 'changed\n');
  r.refuses(/differs from skills-lock/);
});

test('inline code at the start of a line opens no fence', (t) => {
  const r = repo(t);
  r.edit(ROADMAP, '## Next', '```node x.mjs``` rewrites status.\n\n## Next');
  r.edit(ROADMAP, '| done |', '| not started |');
  r.refuses(/should be "done"/);
});

test('a roadmap fence left open is reported', (t) => {
  const r = repo(t);
  r.edit(ROADMAP, '## Next', '```\n\n## Next');
  r.refuses(/never closed/);
});

test('check runs no Git program planted in the repository', { skip: process.platform !== 'win32' }, (t) => {
  const r = repo(t);
  copyFileSync(process.execPath, join(r.dir, 'git.exe'));
  const env = { ...process.env };
  delete env.NoDefaultCurrentDirectoryInExePath;
  const out = spawnSync(process.execPath, [validator, 'check'], { cwd: r.dir, encoding: 'utf8', env });
  assert.equal(out.status, 0, out.stdout + out.stderr);
});

test('a roadmap filled in from the template passes', (t) => {
  const r = repo(t);
  const template = readFileSync(join(root, 'skills/loom-roadmap/templates/roadmap.md'), 'utf8').replace(/\r\n/g, '\n');
  r.write('docs/ROADMAP.md', template.replace(/<[^>]*>/g, 'Filled'));
  r.passes();
});
