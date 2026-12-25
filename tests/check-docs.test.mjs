import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const SCRIPT = fileURLToPath(new URL('../skills/loom-audit/scripts/check-docs.mjs', import.meta.url));
const TODAY = new Date().toISOString().slice(0, 10);

const decision = (id, body = 'Text.', status = 'in-force') =>
  `---\nid: ${id}\nstatus: ${status}\nsuperseded_by: none\n---\n\n# Title of ${id}\n\n${body}\n`;
const work = (status, rest = '') => `---\nstatus: ${status}\n---\n\n# Work\n\n${rest}`;
const plan = (rows, highest = 9) => `# Plan\n\nHighest id used: P${highest}\n\n| ID | Status | Item | Work |\n|---|---|---|---|\n${rows}\n`;

// A committed project with a goal and the given files.
function project(t, files = {}) {
  const dir = mkdtempSync(join(tmpdir(), 'loom-check-docs-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const git = (...args) => execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@example.com', '-c', 'commit.gpgsign=false', ...args],
    { cwd: dir, encoding: 'utf8', stdio: 'pipe' });
  const write = (path, text) => {
    mkdirSync(dirname(join(dir, path)), { recursive: true });
    writeFileSync(join(dir, path), text);
  };
  const commit = (...messages) => {
    git('add', '-A');
    git('commit', '-q', ...messages.flatMap((m) => ['-m', m]));
  };
  const run = (...args) => {
    const { status, stdout, stderr } = spawnSync(process.execPath, [SCRIPT, '--dir', dir, ...args], { encoding: 'utf8' });
    return { status, out: stdout + stderr };
  };
  git('init', '-q', '-b', 'main');
  for (const [path, text] of Object.entries({ 'docs/GOAL.md': '# Goal\n', ...files })) write(path, text);
  commit('start');
  return { dir, write, commit, run, git };
}

test('a sound project has no error and no warning', (t) => {
  const { run } = project(t, {
    'src/a.js': '',
    'src/20260101-0000-folder/b.js': '',
    'docs/decisions/20260101-0000-a.md': decision('20260101-0000-a', 'Uses `src/a.js`, `docs/handoff/` and `src/20260101-0000-folder/`.'),
    'docs/work/20260101-0000-b.md': work('done', '## Tasks\n\n- [x] T1\n\n## Result\n\nBuilt.\n'),
    'docs/PLAN.md': plan('| P1 | ✅ done | x | 20260101-0000-b |'),
  });
  const { status, out } = run();
  assert.equal(status, 0, out);
  assert.match(out, /0 error\(s\), 0 warning\(s\)/);
});

test('broken records are errors', (t) => {
  const { run } = project(t, {
    'docs/decisions/20260101-0000-a.md': decision('20260101-0000-a', 'x', 'superseded'),
    'docs/decisions/20260101-0000-b.md': decision('other'),
    'docs/work/20260101-0000-c.md': work('done', '## Tasks\n\n- [ ] T1\n\n## Result\n\n<Written when the work closes>\n'),
    'docs/decisions/20260101-0000-e.md': '# No header\n',
    'docs/work/20260101-0000-d.md': work('finished'),
    'docs/PLAN.md': plan('| P1 | ⏳ doing | x | 20260101-0000-c |\n| P1 | ⬜ todo | x | 20260101-0000-gone |\n| P3 | ⬜ todo | x | - |', 2),
  });
  const { status, out } = run();
  assert.equal(status, 1);
  for (const text of ['a.md: it is not in force', 'b.md: its id is not', 'e.md: its header lacks', 'c.md: it is done and has no Result',
    'c.md: it is done with 1 task', 'd.md: its status is finished', 'P1 is doing, but its work file is done',
    'gone, which does not exist', 'P1 is used twice', '"Highest id used" is 2, but 3'])
    assert.ok(out.includes(text), `${text}\n${out}`);
});

test('drift shows as warnings, which do not fail the check', (t) => {
  const { run } = project(t, {
    'src/a.js': '',
    'docs/decisions/20260101-0000-a.md': decision('20260101-0000-a', 'Uses `src/gone.js`, as 20250101-0000-old says.'),
    'docs/decisions/20260301-0000-b.md': decision('20260301-0000-b', 'Settles C1.'),
    'docs/work/20260101-0000-c.md': work('active', '## Tasks\n\n- [ ] T1\n'),
    'docs/work/20260101-0000-d.md': work('open'),
    'docs/work/20260101-0000-e.md': work('blocked'),
    'docs/PLAN.md': plan(Array.from({ length: 21 }, (_, i) => `| P${i + 1} | ✅ done | x | - |`).join('\n'), 21),
    'docs/CHOICES.md': `Highest id used: C2\n\n## C1 - x\n\n- Date: 2026-02-01\n\n## C2 - y\n\n- Date: ${TODAY}\n`,
  });
  const { status, out } = run();
  assert.equal(status, 0, out);
  for (const text of ['it names src/gone.js', 'it names 20250101-0000-old', 'it is active without a Result',
    'it is too long to read', 'C1 has waited', 'C1 is named by the later docs/decisions/20260301-0000-b.md', 'GLOSSARY.md: it is missing'])
    assert.ok(out.includes(text), `${text}\n${out}`);
  assert.doesNotMatch(out, /C2 has waited/);
});

test('--changes lists the decisions to compare, the ones that name a changed file first', (t) => {
  const { run, write } = project(t, {
    'src/a.js': '',
    'docs/decisions/20260101-0000-other.md': decision('20260101-0000-other'),
    'docs/decisions/20260102-0000-named.md': decision('20260102-0000-named', 'All of `src/` is shared; see `src/a.js`.'),
  });
  assert.match(run('--changes').out, /Changed outside the loom documents: 0 file/);
  write('src/a.js', 'changed');
  const { status, out } = run('--changes');
  assert.equal(status, 0, out);
  assert.match(out, /Compare the change with:\n {2}docs\/GOAL\.md\n {2}docs\/decisions\/20260102-0000-named\.md - .*names src\/a\.js/);
  assert.match(out, /whose title bears on the change:\n {2}docs\/decisions\/20260101-0000-other\.md/);
});

test('--changes <base> reports a commit without a Why line, except one of loom documents only', (t) => {
  const { run, write, commit, git } = project(t);
  git('switch', '-q', '-c', 'topic');
  write('src/a.js', '1');
  commit('feat: with a reason', 'Why: the owner wants it');
  write('docs/IDEAS.md', 'x');
  commit('docs: note an idea');
  assert.equal(run('--changes', 'main').status, 0);
  write('src/a.js', '2');
  commit('feat: no reason', 'Only what it does.');
  const { status, out } = run('--changes', 'main');
  assert.equal(status, 1);
  assert.match(out, /"feat: no reason" has no "Why:" line/);
  assert.doesNotMatch(out, /with a reason|note an idea/);
});

test('--changes fails for the documents the change touches, not for earlier errors elsewhere', (t) => {
  const { run, write } = project(t, {
    'docs/work/20260101-0000-old.md': work('done'),
    'docs/work/20260102-0000-now.md': work('active'),
    'docs/PLAN.md': plan('| P1 | ⏳ doing | x | 20260102-0000-now |'),
  });
  const before = run('--changes');
  assert.equal(before.status, 0, before.out);
  assert.match(before.out, /1 earlier error/);
  write('docs/work/20260102-0000-now.md', work('done', '## Result\n\nBuilt.\n'));
  const { status, out } = run('--changes');
  assert.equal(status, 1);
  assert.match(out, /P1 is doing, but its work file is done/);
  assert.doesNotMatch(out, /old\.md/);
});

test('a commit without a Why line that is already pushed is noted and does not fail', (t) => {
  const { run, write, commit, git } = project(t);
  const start = git('rev-parse', 'HEAD').trim();
  write('src/a.js', '1');
  commit('wip');
  assert.equal(run('--changes', start).status, 1);
  git('update-ref', 'refs/remotes/origin/main', 'HEAD');
  const { status, out } = run('--changes', start);
  assert.equal(status, 0, out);
  assert.match(out, /note .*"wip" has no "Why:" line and is pushed/);
});

test('a project in a subfolder is checked by its own documents', (t) => {
  const { dir, write, commit } = project(t);
  write('app/docs/work/20260101-0000-a.md', work('finished'));
  write('app/docs/decisions/20260101-0000-b.md', decision('20260101-0000-b', 'See `src/a.js`.'));
  write('app/src/a.js', '');
  commit('app');
  write('app/src/a.js', 'changed');
  const app = (...args) => spawnSync(process.execPath, [SCRIPT, '--dir', join(dir, 'app'), ...args], { encoding: 'utf8' });
  assert.match(app().stdout, /its status is finished/);
  assert.match(app('--changes').stdout, /names src\/a\.js/);
});

test('a deleted folder, a name with spaces and a Thai name are matched', (t) => {
  const thai = '\u0E07\u0E32\u0E19/x.md';
  const { dir, run, commit } = project(t, {
    'legacy/x.js': '', 'my files/y.js': '', [thai]: '',
    'docs/decisions/20260101-0000-a.md': decision('20260101-0000-a', `\`legacy/x.js\`, \`my files/y.js\`, \`${thai}\`, \`../other/z.js\`.`),
  });
  assert.doesNotMatch(run().out, /decisions/);
  for (const name of ['legacy', 'my files', thai.split('/')[0]]) rmSync(join(dir, name), { recursive: true });
  assert.ok(!existsSync(join(dir, 'legacy')));
  const { out } = run('--changes');
  for (const name of ['legacy/x.js', 'my files/y.js', thai]) assert.ok(out.includes(name), `${name}\n${out}`);
  commit('gone');
  assert.match(run().out, /it names legacy\/x\.js, which does not exist/);
});

test('a byte order mark and the older plan columns are read', (t) => {
  const { run } = project(t, {
    'docs/decisions/20260101-0000-a.md': `\uFEFF${decision('20260101-0000-a')}`,
    'docs/work/20260101-0000-b.md': work('active'),
    'docs/PLAN.md': 'Highest id used: P1\n\n| ID | Item | Status | Work |\n|---|---|---|---|\n| P1 | Show done items | doing | 20260101-0000-b |\n',
  });
  const { status, out } = run();
  assert.equal(status, 0, out);
});

test('a repository with no commit, or only one, can be checked', (t) => {
  const { dir, run, git } = project(t, { 'src/a.js': '', 'docs/work/20260101-0000-a.md': work('active') });
  assert.equal(run('--changes', 'HEAD~1').status, 1, 'the first commit has no Why line');
  rmSync(join(dir, '.git'), { recursive: true, force: true });
  git('init', '-q');
  for (const args of [[], ['--changes']]) {
    const { status, out } = run(...args);
    assert.equal(status, 0, out);
  }
});

test('it says so when it cannot run', (t) => {
  const { run } = project(t);
  assert.equal(run('--changes', 'no-such-branch').status, 2);
  assert.equal(run('--what').status, 2);
});
