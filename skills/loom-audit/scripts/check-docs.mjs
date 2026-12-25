#!/usr/bin/env node
// Checks the loom documents of a project. It only reads, and needs nothing but Node and Git.
//   node check-docs.mjs [--dir <project>]                   every error and warning, for an audit
//   node check-docs.mjs [--dir <project>] --changes [base]  errors in the documents the change touches, commits
//                                                           after base without a reason, and the documents to
//                                                           compare with the change
// base is a commit or branch, HEAD when left out: only the uncommitted change.
// A missing reason on a commit that a remote already has is only noted, because pushed history stays as it is.
// Exit code: 0 no error, 1 errors, 2 the check could not run. Warnings never change it.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { basename, join, resolve } from 'node:path';

const PLAN_LINES = 200;
const PLAN_DONE_ROWS = 20;
const OPEN_CHOICES = 10;
const CHOICE_DAYS = 14;
const GLOSSARY_FROM = 5; // decisions and work files together
// Documents that loom itself keeps. A commit that changes only these needs no Why line.
const LOOM_DOCS = /^docs\/(?:(?:LOOM|GOAL|PLAN|IDEAS|CHOICES|GLOSSARY)\.md$|(?:ideas|work|decisions|research|tools|handoff)\/)/;
const ID = /\b\d{8}-\d{4}-[a-z0-9]+(?:-[a-z0-9]+)*/g;

function stop(message) {
  console.error(`check-docs: ${message}`);
  process.exit(2);
}

process.on('uncaughtException', (problem) => stop(problem.message));

let dir = '.';
let base = null;
const argv = process.argv.slice(2);
for (let i = 0; i < argv.length; i++) {
  const next = argv[i + 1];
  const value = next && !next.startsWith('-') ? next : null;
  if (argv[i] === '--dir') {
    if (!value) stop('--dir needs a folder');
    dir = value;
    i++;
  } else if (argv[i] === '--changes') {
    base = value ?? 'HEAD';
    if (value) i++;
  } else stop(`unknown argument ${argv[i]}`);
}

const git = (...args) => execFileSync('git', ['-c', 'core.quotePath=false', ...args],
  { cwd: dir, encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'pipe'] });
const succeeds = (...args) => {
  try {
    git(...args);
    return true;
  } catch {
    return false;
  }
};

if (!existsSync(dir)) stop(`${dir} does not exist`);
if (!succeeds('rev-parse', '--git-dir')) stop(`${dir} is not in a Git repository`);
// A project may be a subfolder of its repository. Every Git path below is relative to the project.
dir = existsSync(join(dir, 'docs')) ? resolve(dir) : git('rev-parse', '--show-toplevel').trim();
const hasHead = succeeds('rev-parse', '--verify', '-q', 'HEAD');
if (!existsSync(join(dir, 'docs'))) stop(`${dir} has no docs folder`);

const errors = [];
const warnings = [];
// `about` is a second document whose change can cause the error, such as the work file of a plan row.
const error = (file, message, about) => errors.push({ text: `${file}: ${message}`, files: [file, about] });
const warn = (file, message) => warnings.push(`${file}: ${message}`);

const read = (path) => (existsSync(join(dir, path)) ? readFileSync(join(dir, path), 'utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n') : null);
const list = (folder) => (existsSync(join(dir, folder))
  ? readdirSync(join(dir, folder)).filter((name) => name.endsWith('.md')).sort() : []);
const load = (folder) => list(folder).map((name) => {
  const text = read(`${folder}/${name}`);
  const front = text.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '';
  const field = (key) => front.match(new RegExp(`^${key}:[ \\t]*(.*)$`, 'm'))?.[1].trim();
  return { path: `${folder}/${name}`, id: name.slice(0, -3), text, field, title: text.match(/^# (.+)$/m)?.[1] ?? name };
});
// The text under a heading, up to the next one of the same level; under the last one when it is repeated.
const section = (text, heading) => {
  const lines = text.split('\n');
  const start = lines.lastIndexOf(`## ${heading}`);
  if (start < 0) return null;
  const end = lines.findIndex((line, i) => i > start && /^## /.test(line));
  return lines.slice(start + 1, end < 0 ? undefined : end).join('\n').trim();
};
const days = (date) => Math.floor((Date.now() - new Date(date)) / 86400000);

const decisions = load('docs/decisions');
const works = load('docs/work');

const inHistory = (path) => hasHead && git('log', '-1', '--format=%h', '--', `:(literal)${path}`).trim() !== '';
const quoted = (text) => [...new Set([...text.matchAll(/`([^`\n]+)`/g)].map((m) => m[1]))];
// Quoted text that is a path of this project: its first part exists, or Git knows it from before. A placeholder
// such as <id>, a command and a path that leaves the project never match.
const pathsIn = (text) => quoted(text).map((name) => name.replace(/\/$/, ''))
  .filter((name) => /^[\p{L}\p{M}\p{N}_.@-]+(\/[\p{L}\p{M}\p{N}_.@-]+)+$/u.test(name) && !/(^|\/)\.\.?(\/|$)/.test(name))
  .filter((name) => existsSync(join(dir, name.split('/')[0])) || inHistory(name));

for (const { path, id, text, field } of decisions) {
  const replaced = field('superseded_by');
  if (!field('id') || !field('status')) error(path, 'its header lacks an id or a status');
  else if (field('id') !== id) error(path, 'its id is not the file name');
  if ((field('status') && field('status') !== 'in-force') || (replaced && replaced !== 'none'))
    error(path, 'it is not in force; state what still binds in its successor and delete this file');
  for (const name of pathsIn(text))
    if (!existsSync(join(dir, name)) && !LOOM_DOCS.test(`${name}/`) && !LOOM_DOCS.test(name)
      && !succeeds('check-ignore', '-q', name))
      warn(path, `it names ${name}, which does not exist; it may be stale`);
}

const known = new Set(['decisions', 'work', 'research', 'ideas'].flatMap((folder) =>
  (existsSync(join(dir, 'docs', folder)) ? readdirSync(join(dir, 'docs', folder)) : []).map((n) => n.replace(/\.md$/, ''))));
// An id inside a path outside docs/ is the name of some other folder, not of a document.
const documentIds = (text) => new Set(text.replace(/[\w.@-]+\/[\w.@/-]+/g, (path) => (path.startsWith('docs/') ? path : '')).match(ID) ?? []);
for (const { path, text } of decisions)
  for (const id of documentIds(text))
    if (!known.has(id)) warn(path, `it names ${id}, which does not exist`);

for (const { path, text, field } of works) {
  const status = field('status');
  const result = section(text, 'Result');
  const hasResult = Boolean(result) && !result.startsWith('<');
  if (!['open', 'active', 'blocked', 'done'].includes(status)) {
    error(path, `its status is ${status || 'missing'}, not open, active, blocked or done`);
  } else if (status === 'done') {
    if (!hasResult) error(path, 'it is done and has no Result');
    const open = (section(text, 'Tasks') ?? '').match(/^- \[ \]/gm);
    if (open) error(path, `it is done with ${open.length} task(s) not ticked`);
  } else {
    warn(path, `it is ${status}${hasResult ? '' : ' without a Result'}, last committed ${lastCommit(path)}`);
  }
}

function lastCommit(path) {
  const date = hasHead ? git('log', '-1', '--format=%cs', '--', path).trim() : '';
  return date || 'never';
}

// Reports ids used twice and a "Highest id used" line that is behind.
function checkIds(file, text, ids) {
  for (const id of new Set(ids.filter((id, i) => ids.indexOf(id) !== i))) error(file, `${id} is used twice`);
  const highest = Number(text.match(/^Highest id used: [A-Z](\d+)/m)?.[1] ?? NaN);
  const used = Math.max(0, ...ids.map((id) => Number(id.slice(1))));
  if (Number.isNaN(highest)) error(file, 'the line "Highest id used" is missing');
  else if (highest < used) error(file, `"Highest id used" is ${highest}, but ${used} is in use`);
}

const plan = read('docs/PLAN.md');
if (plan) {
  // Each table names its columns, because an older plan has them in another order.
  const rows = [];
  let columns = [];
  for (const line of plan.split('\n').filter((text) => text.startsWith('|'))) {
    const cells = line.trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map((cell) => cell.trim());
    if (cells[0] === 'ID') columns = cells;
    else if (/^[PR]\d+$/.test(cells[0]))
      rows.push({
        id: cells[0],
        status: cells[columns.indexOf('Status')]?.match(/\b(todo|doing|done|blocked|later|dropped)\b/)?.[1],
        work: cells[columns.indexOf('Work')] ?? '',
      });
  }
  checkIds('docs/PLAN.md', plan, rows.map((row) => row.id));
  for (const { id, status, work } of rows) {
    const name = work.match(ID)?.[0];
    if (!name) continue;
    const file = works.find((w) => w.id === name);
    if (!file) {
      if (!existsSync(join(dir, 'docs/work', name))) error('docs/PLAN.md', `${id} names the work ${name}, which does not exist`, `docs/work/${name}.md`);
      continue;
    }
    const state = file.field('status');
    if (['later', 'dropped'].includes(status)) continue;
    if ((status === 'done') !== (state === 'done') || (status === 'blocked') !== (state === 'blocked'))
      error('docs/PLAN.md', `${id} is ${status}, but its work file is ${state}`, file.path);
  }
  const lines = plan.trimEnd().split('\n').length;
  const done = rows.filter((row) => row.status === 'done').length;
  if (lines > PLAN_LINES || done > PLAN_DONE_ROWS)
    warn('docs/PLAN.md', `it is too long to read: ${lines} lines, ${done} done rows; clean it up with loom-plan`);
}

const choices = read('docs/CHOICES.md');
if (choices) {
  const entries = choices.split(/^(?=## C\d+\b)/m).slice(1);
  const ids = entries.map((entry) => entry.match(/^## (C\d+)/)[1]);
  checkIds('docs/CHOICES.md', choices, ids);
  entries.forEach((entry, i) => {
    const date = entry.match(/^- Date: (\d{4}-\d{2}-\d{2})/m)?.[1];
    const own = entry.match(/^- Work: (.*)$/m)?.[1] ?? '';
    if (date && days(date) > CHOICE_DAYS) warn('docs/CHOICES.md', `${ids[i]} has waited ${days(date)} days for an answer`);
    // An id is YYYYMMDD-HHmm, so its first eight digits compare with the date of the choice.
    const cited = [...decisions, ...works].filter((doc) => !own.includes(doc.id)
      && (!date || doc.id.slice(0, 8) >= date.replaceAll('-', '')) && new RegExp(`\\b${ids[i]}\\b`).test(doc.text));
    for (const doc of cited) warn('docs/CHOICES.md', `${ids[i]} is named by the later ${doc.path}; it may be overtaken`);
  });
  if (entries.length > OPEN_CHOICES) warn('docs/CHOICES.md', `${entries.length} choices wait for the owner`);
}

if (!read('docs/GOAL.md')) warn('docs/GOAL.md', 'it is missing');
if (!read('docs/GLOSSARY.md') && decisions.length + works.length >= GLOSSARY_FROM)
  warn('docs/GLOSSARY.md', `it is missing, with ${decisions.length} decisions and ${works.length} work files`);

let reading = null;
let earlier = 0;
const notes = [];
if (base) {
  const resolves = hasHead && succeeds('rev-parse', '--verify', '-q', `${base}^{commit}`);
  // HEAD~n before the first commit means everything.
  if (hasHead && !resolves && !/^HEAD~\d+$/.test(base)) stop(`${base} is not a commit`);
  // From the point where the work left base, so that later commits on base are not counted as changed here.
  let from = null;
  if (resolves) {
    try {
      from = git('merge-base', base, 'HEAD').trim();
    } catch {
      stop(`${base} and HEAD share no commit`);
    }
  }
  const split = (out) => out.split('\0').filter(Boolean);
  const changed = [...new Set([
    ...(from ? split(git('diff', '--relative', '--name-only', '--no-renames', '-z', from)) : split(git('ls-files', '-z'))),
    ...split(git('ls-files', '--others', '--exclude-standard', '-z')),
  ])].sort();
  // What the change did not touch was wrong before it, and must not hold it up.
  const touching = errors.filter(({ files }) => files.some((file) => changed.includes(file)));
  earlier = errors.length - touching.length;
  errors.splice(0, errors.length, ...touching);
  if (hasHead) {
    const commits = (...more) => git('rev-list', '--no-merges', from ? `${from}..HEAD` : 'HEAD', ...more).split('\n').filter(Boolean);
    const unpushed = new Set(commits('--not', '--remotes'));
    for (const hash of commits()) {
      const touched = split(git('diff-tree', '--root', '--relative', '--no-commit-id', '--name-only', '-r', '-z', hash));
      if (touched.every((path) => LOOM_DOCS.test(path))) continue;
      const [subject, ...body] = git('log', '-1', '--format=%B', hash).split('\n');
      if (body.some((line) => /^Why: *\S/.test(line))) continue;
      if (unpushed.has(hash)) error(`commit ${hash.slice(0, 7)}`, `"${subject}" has no "Why:" line`);
      else notes.push(`note   commit ${hash.slice(0, 7)}: "${subject}" has no "Why:" line and is pushed; leave it`);
    }
  }
  const work = changed.filter((path) => !LOOM_DOCS.test(path));
  const named = [];
  const others = [];
  for (const doc of decisions) {
    const names = quoted(doc.text);
    const hits = work.filter((path) => names.some((name) => path === name || basename(path) === name
      || (name.includes('/') && path.startsWith(`${name.replace(/\/$/, '')}/`))));
    (hits.length ? named : others).push(`  ${doc.path} - ${doc.title}${hits.length ? ` (names ${hits.slice(0, 3).join(', ')})` : ''}`);
  }
  reading = [`Changed outside the loom documents: ${work.length} file(s)`];
  if (work.length) {
    reading.push('Compare the change with:');
    if (read('docs/GOAL.md')) reading.push('  docs/GOAL.md');
    reading.push(...named);
    if (others.length) reading.push('Read each of these whose title bears on the change:', ...others);
  }
}

for (const { text } of errors) console.log(`error  ${text}`);
if (!base) for (const line of warnings) console.log(`warn   ${line}`);
for (const line of notes) console.log(line);
if (reading) console.log(reading.join('\n'));
if (earlier) console.log(`${earlier} earlier error(s) in documents this change does not touch; run without --changes to see them`);
console.log(`check-docs: ${errors.length} error(s)${base ? '' : `, ${warnings.length} warning(s)`}`);
process.exitCode = errors.length ? 1 : 0;
