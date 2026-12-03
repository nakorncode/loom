#!/usr/bin/env node
// loom document validator. One file, no dependencies.
//   node .loom/validate.mjs check [--staged]   refuse stray files and malformed loom documents
//   node .loom/validate.mjs index              rewrite the index of decisions in force
//   node .loom/validate.mjs controls <base>    in CI, flag changes to the allowlist, validator or workflow
//   node .loom/validate.mjs version            print the version
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { appendFileSync, existsSync, lstatSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const VERSION = '0.1.0';
const CONTROLS = ['.loom', '.github/workflows/loom.yml', '.github/CODEOWNERS'];
const ALLOW_FILE = '.loom/allow';
const CONFIG_FILE = '.loom/config.json';
const LOCK_FILE = 'skills-lock.json';
const INDEX_FILE = 'docs/decisions/INDEX.md';
const STAMPED = /^\d{8}-\d{4}-[a-z0-9]+(-[a-z0-9]+)*$/;
const TASK_FILE = /^(\d{2,})-[a-z0-9]+(-[a-z0-9]+)*\.md$/;
const MARKDOWN = /\.(md|markdown)$/i;
const ROOT_SCRATCH = new Set(['scratch', 'plans', 'planning']);
const ANY_SCRATCH = new Set(['.scratch', '.plans', '.planning']);
const BUILT_IN = [
  'README.md', 'AGENTS.md', 'CLAUDE.md', 'GLOSSARY.md', INDEX_FILE,
  '.agents/skills/**', '.claude/skills/**', '.claude/agents/loom-*.md', '.opencode/agents/loom-*.md',
];
const WORK_STATUS = ['open', 'active', 'done', 'dropped'];
const TASK_STATUS = ['open', 'claimed', 'blocked', 'done', 'dropped'];
const FINISHED = ['done', 'dropped'];

function git(root, args, input) {
  return execFileSync('git', ['-C', root, ...args], { input, maxBuffer: 1 << 30 });
}

/** Map of repository path to content, read from the working tree or from the index. */
function snapshot(root, staged) {
  const files = new Map();
  if (!staged) {
    const list = git(root, ['ls-files', '-z', '--cached', '--others', '--exclude-standard']).toString('utf8');
    for (const path of new Set(list.split('\0').filter(Boolean))) {
      const full = join(root, path);
      let stat;
      try { stat = lstatSync(full); } catch { continue; }
      if (stat.isFile()) files.set(path, () => readFileSync(full));
      else if (stat.isSymbolicLink()) files.set(path, () => Buffer.alloc(0));
    }
    return files;
  }
  const entries = git(root, ['ls-files', '-z', '--stage']).toString('utf8').split('\0').filter(Boolean)
    .map((line) => {
      const tab = line.indexOf('\t');
      const [mode, sha] = line.slice(0, tab).split(' ');
      return { mode, sha, path: line.slice(tab + 1) };
    })
    .filter((entry) => entry.mode !== '160000');
  const blobs = new Map();
  if (entries.length) {
    const out = git(root, ['cat-file', '--batch'], entries.map((e) => e.sha).join('\n') + '\n');
    let at = 0;
    while (at < out.length) {
      const end = out.indexOf(10, at);
      const [sha, , size] = out.subarray(at, end).toString('utf8').split(' ');
      blobs.set(sha, out.subarray(end + 1, end + 1 + Number(size)));
      at = end + 2 + Number(size);
    }
  }
  for (const entry of entries) files.set(entry.path, () => blobs.get(entry.sha));
  return files;
}

function globToRegExp(pattern) {
  const source = pattern.split(/(\*\*\/|\*\*|\*)/).map((part) => {
    if (part === '**/') return '(?:.*/)?';
    if (part === '**') return '.*';
    if (part === '*') return '[^/]*';
    return part.replace(/[.+?^${}()|[\]\\]/g, '\\$&');
  }).join('');
  return new RegExp(`^${source}$`);
}

function patterns(text) {
  return text.split(/\r?\n/).map((line) => line.trim()).filter((line) => line && !line.startsWith('#'));
}

function unquote(value) {
  return value.replace(/^(["'])(.*)\1$/, '$2');
}

/** Frontmatter subset: `key: value`, `key: [a, b]`, and block lists. */
function parse(text) {
  const lines = text.replace(/^﻿/, '').split(/\r?\n/);
  if (lines[0] !== '---') return null;
  const end = lines.indexOf('---', 1);
  if (end < 0) return null;
  const meta = {};
  let key = null;
  for (const line of lines.slice(1, end)) {
    const item = line.match(/^\s+-\s+(.*)$/);
    const pair = line.match(/^([A-Za-z_]+):\s*(.*)$/);
    if (item && key) {
      if (!Array.isArray(meta[key])) meta[key] = [];
      meta[key].push(unquote(item[1].trim()));
    } else if (pair) {
      key = pair[1];
      const value = pair[2].trim();
      const list = value.match(/^\[(.*)\]$/);
      meta[key] = list ? list[1].split(',').map((v) => unquote(v.trim())).filter(Boolean) : unquote(value);
    }
  }
  return { meta, ...outline(lines.slice(end + 1)) };
}

/** Title, level-two sections and fenced blocks of a document body. */
function outline(lines) {
  const sections = new Map();
  const fences = [];
  let title = '';
  let section = null;
  let fence = null;
  for (const line of lines) {
    const mark = line.match(/^\s*(`{3,}|~{3,})/);
    if (fence) {
      if (mark && mark[1].startsWith(fence.mark)) fence = null;
      else fence.lines.push(line);
    } else if (mark) {
      fence = { mark: mark[1], section, lines: [] };
      fences.push(fence);
    } else if (line.startsWith('## ')) {
      section = line.slice(3).trim();
      sections.set(section, []);
      continue;
    } else if (!title && line.startsWith('# ')) {
      title = line.slice(2).trim();
    }
    if (section) sections.get(section).push(line);
  }
  return { title, sections, fences };
}

function tables(lines) {
  const found = [];
  let block = [];
  for (const line of [...lines, '']) {
    if (line.trim().startsWith('|')) { block.push(line.trim()); continue; }
    if (block.length >= 2) {
      const cells = (row) => row.replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map((c) => c.trim());
      found.push({ header: cells(block[0]), rows: block.slice(2).map(cells) });
    }
    block = [];
  }
  return found;
}

function overlaps(a, b) {
  const clean = (p) => p.replace(/\\/g, '/').replace(/^\.\//, '').replace(/\/?\*+$/, '').replace(/\/+$/, '');
  const x = clean(a);
  const y = clean(b);
  if (x === '' || y === '' || x === '.' || y === '.') return true;
  return x === y || x.startsWith(`${y}/`) || y.startsWith(`${x}/`);
}

function findCycle(graph) {
  const state = new Map();
  const trail = [];
  const visit = (node) => {
    if (state.get(node) === 'done') return null;
    if (state.get(node) === 'visiting') return [...trail.slice(trail.indexOf(node)), node];
    state.set(node, 'visiting');
    trail.push(node);
    for (const next of graph.get(node) ?? []) {
      const cycle = visit(next);
      if (cycle) return cycle;
    }
    trail.pop();
    state.set(node, 'done');
    return null;
  };
  for (const node of graph.keys()) {
    const cycle = visit(node);
    if (cycle) return cycle;
  }
  return null;
}

/** Hash of one skill folder, matching `computedHash` of the skills CLI lock file (version 2). */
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

function inspect(files) {
  const problems = [];
  const report = (path, reason) => problems.push(`${path}: ${reason}`);
  const text = (path) => files.get(path)().toString('utf8');
  const allowed = files.has(ALLOW_FILE) ? patterns(text(ALLOW_FILE)).map(globToRegExp) : [];
  const builtIn = BUILT_IN.map(globToRegExp);

  const work = new Map();
  const records = { decisions: [], research: [], handoff: [] };

  for (const path of [...files.keys()].sort()) {
    const parts = path.split('/');
    const dirs = parts.slice(0, -1);
    const listed = allowed.some((re) => re.test(path));
    if (listed || builtIn.some((re) => re.test(path))) continue;
    const item = path.match(/^docs\/work\/([^/]+)\/(.+)$/);
    if (item && MARKDOWN.test(path)) {
      const [, id, rest] = item;
      const task = rest.startsWith('tasks/') && TASK_FILE.test(rest.slice(6));
      if (!STAMPED.test(id)) report(path, 'work item folder must be named YYYYMMDD-HHmm-slug');
      else if (!task && !['spec.md', 'interview.md', 'review.md'].includes(rest))
        report(path, 'a work item holds only spec.md, interview.md, review.md and tasks/NN-slug.md');
      else {
        if (!work.has(id)) work.set(id, new Map());
        work.get(id).set(rest, path);
      }
      continue;
    }
    const record = path.match(/^docs\/(decisions|research|handoff)\/([^/]+)\.md$/);
    if (record) {
      if (!STAMPED.test(record[2])) report(path, 'record file must be named YYYYMMDD-HHmm-slug.md');
      else records[record[1]].push({ id: record[2], path });
      continue;
    }
    if (dirs.some((d, i) => ANY_SCRATCH.has(d) || (i === 0 && ROOT_SCRATCH.has(d))))
      report(path, `scratch folder; keep notes in a work item, or add a line to ${ALLOW_FILE}`);
    else if (MARKDOWN.test(path))
      report(path, `Markdown outside the loom layout; add a line to ${ALLOW_FILE} if it belongs here`);
  }

  /** Parse a document and check its frontmatter and required sections. */
  const read = (path, { keys = [], sections = [] }) => {
    const doc = parse(text(path));
    if (!doc) { report(path, 'missing frontmatter'); return null; }
    for (const key of keys) {
      const value = doc.meta[key];
      if (value === undefined || value === '') report(path, `frontmatter needs "${key}"`);
    }
    for (const name of sections) if (!doc.sections.has(name)) report(path, `needs a "## ${name}" section`);
    return doc;
  };
  const oneOf = (path, doc, key, values) => {
    if (doc.meta[key] && !values.includes(doc.meta[key]))
      report(path, `${key} "${doc.meta[key]}" is not one of ${values.join(', ')}`);
  };
  const same = (path, doc, key, expected) => {
    if (doc.meta[key] && doc.meta[key] !== expected) report(path, `${key} must be "${expected}"`);
  };

  for (const [id, parts] of work) {
    const folder = `docs/work/${id}`;
    if (parts.has('interview.md')) {
      const path = parts.get('interview.md');
      const doc = read(path, { keys: ['work_item', 'created'], sections: ['Facts', 'Decisions'] });
      if (doc) {
        same(path, doc, 'work_item', id);
        for (const table of tables(doc.sections.get('Facts') ?? [])) {
          const column = table.header.indexOf('State');
          if (column < 0) report(path, 'the Facts table needs a State column');
          else if (table.rows.some((row) => !['verified', 'unverified'].includes(row[column])))
            report(path, 'every fact must be marked verified or unverified');
        }
      }
    }
    if (!parts.has('spec.md')) {
      if ([...parts.keys()].some((name) => name !== 'interview.md')) report(folder, 'work item has no spec.md');
      continue;
    }
    const specPath = parts.get('spec.md');
    const spec = read(specPath, {
      keys: ['id', 'status', 'created'], sections: ['Problem', 'Decisions', 'Acceptance', 'Out of scope'],
    });
    if (spec) {
      same(specPath, spec, 'id', id);
      oneOf(specPath, spec, 'status', WORK_STATUS);
      if (spec.fences.length) report(specPath, 'a spec holds no code blocks; put code in a task file');
      const sourced = tables(spec.sections.get('Decisions') ?? []);
      if (spec.sections.has('Decisions') && !sourced.length) report(specPath, 'Decisions needs a table with a Source column');
      for (const table of sourced) {
        const column = table.header.indexOf('Source');
        if (column < 0) report(specPath, 'every decision table needs a Source column');
        else for (const row of table.rows)
          if (!row[column]) report(specPath, `decision ${row[0]} has no source`);
      }
    }
    const status = spec?.meta.status;

    const tasks = new Map();
    for (const [name, path] of parts) {
      if (!name.startsWith('tasks/')) continue;
      const number = name.slice(6).match(TASK_FILE)[1];
      const doc = read(path, { keys: ['id', 'status', 'owns', 'verify'], sections: ['Goal', 'Acceptance', 'Evidence'] });
      if (tasks.has(number)) report(path, `task number ${number} is used twice`);
      if (!doc) continue;
      same(path, doc, 'id', number);
      oneOf(path, doc, 'status', TASK_STATUS);
      const list = (key) => {
        const value = doc.meta[key];
        if (value === undefined || value === '') return [];
        if (!Array.isArray(value)) { report(path, `${key} must be a list`); return []; }
        return value;
      };
      if (!('blocked_by' in doc.meta)) report(path, 'frontmatter needs "blocked_by"');
      const owns = list('owns');
      if (Array.isArray(doc.meta.owns) && !owns.length) report(path, 'owns must name at least one path');
      tasks.set(number, { path, doc, status: doc.meta.status, blockers: list('blocked_by'), owns });
    }
    const all = [...tasks.values()];
    for (const task of all) {
      for (const blocker of task.blockers)
        if (!tasks.has(blocker)) report(task.path, `blocked_by names task ${blocker}, which does not exist`);
      if (status === 'open' && ['claimed', 'done'].includes(task.status))
        report(task.path, 'the spec is still open (not approved), so no task can be claimed or done');
      if (task.status !== 'done') continue;
      for (const blocker of task.blockers)
        if (tasks.has(blocker) && !FINISHED.includes(tasks.get(blocker).status))
          report(task.path, `done while blocker ${blocker} is unfinished`);
      const command = `$ ${task.doc.meta.verify}`;
      const proven = task.doc.fences.some((f) => f.section === 'Evidence'
        && f.lines.some((l) => l.trim() === command) && f.lines.some((l) => l.trim() === 'exit 0'));
      if (!proven) report(task.path, `done needs Evidence with a fenced block holding "${command}", its output and "exit 0"`);
    }
    const cycle = findCycle(new Map([...tasks].map(([n, t]) => [n, t.blockers])));
    if (cycle) report(folder, `blocked_by cycle: ${cycle.join(' -> ')}`);
    const open = all.filter((t) => !FINISHED.includes(t.status));
    open.forEach((a, i) => open.slice(i + 1).forEach((b) => {
      for (const x of a.owns) for (const y of b.owns)
        if (overlaps(x, y)) report(b.path, `owns "${y}", which overlaps "${x}" of open ${a.path}`);
    }));

    let verdict = null;
    if (parts.has('review.md')) {
      const path = parts.get('review.md');
      const review = read(path, {
        keys: ['work_item', 'created', 'base', 'verdict'], sections: ['Checked', 'Findings', 'Accepted debt'],
      });
      if (review) {
        same(path, review, 'work_item', id);
        oneOf(path, review, 'verdict', ['pass', 'changes-required']);
        verdict = review.meta.verdict;
      }
    }
    if (status === 'done') {
      for (const task of all)
        if (!FINISHED.includes(task.status)) report(specPath, `done while ${task.path} is ${task.status}`);
      if (verdict !== 'pass') report(specPath, 'done needs a review.md with verdict pass');
    }
  }

  const knownWork = (path, doc) => {
    const id = doc.meta.work_item;
    if (id && id !== 'none' && ![...files.keys()].some((p) => p.startsWith(`docs/work/${id}/`)))
      report(path, `work_item "${id}" does not exist`);
  };
  const shapes = {
    decisions: { current: 'in-force', sections: ['Decision', 'Why'] },
    research: { current: 'current', sections: ['Question', 'Findings', 'Sources'] },
    handoff: { current: 'active', sections: ['Goal', 'State', 'Next step'] },
  };
  const inForce = [];
  for (const [kind, shape] of Object.entries(shapes)) {
    const successors = new Map();
    for (const { id, path } of records[kind]) {
      const doc = read(path, { keys: ['id', 'status', 'superseded_by', 'created', 'work_item'], sections: shape.sections });
      if (!doc) continue;
      same(path, doc, 'id', id);
      oneOf(path, doc, 'status', [shape.current, 'superseded']);
      knownWork(path, doc);
      const next = doc.meta.superseded_by;
      if (doc.meta.status === 'superseded') {
        if (!next || next === 'none' || next === id || !records[kind].some((r) => r.id === next))
          report(path, 'superseded needs superseded_by naming the record that replaces it');
        else successors.set(id, [next]);
      } else if (next && next !== 'none') report(path, 'superseded_by must be "none" unless status is superseded');
      if (kind === 'decisions' && doc.meta.status === 'in-force') inForce.push({ id, title: doc.title || id });
    }
    const cycle = findCycle(successors);
    if (cycle) report(`docs/${kind}`, `superseded_by cycle: ${cycle.join(' -> ')}`);
  }

  const index = [
    '<!-- Generated by .loom/validate.mjs index. Do not edit. -->', '', '# Decisions in force', '',
    ...(inForce.length ? inForce.sort((a, b) => a.id.localeCompare(b.id)).map((d) => `- [${d.title}](${d.id}.md)`) : ['None.']),
    '',
  ].join('\n');
  const hasIndex = files.has(INDEX_FILE);
  const indexListed = allowed.some((re) => re.test(INDEX_FILE));
  if (!indexListed && (records.decisions.length || hasIndex) && (!hasIndex || text(INDEX_FILE).replace(/\r\n/g, '\n') !== index))
    report(INDEX_FILE, 'decision index is stale; run "node .loom/validate.mjs index"');

  checkSkillCopies(files, text, report, (path) => allowed.some((re) => re.test(path)));
  return { problems, index, decisions: records.decisions.length, hasIndex };
}

function checkSkillCopies(files, text, report, listed) {
  const json = (path) => {
    if (!files.has(path)) return null;
    try { return JSON.parse(text(path)); } catch { report(path, 'is not valid JSON'); return null; }
  };
  const lock = json(LOCK_FILE);
  const harnesses = json(CONFIG_FILE)?.harnesses ?? [];
  const copies = { '.agents/skills': new Map(), '.claude/skills': new Map() };
  for (const [path, content] of files) {
    const match = path.match(/^(\.agents\/skills|\.claude\/skills)\/([^/]+)\/(.+)$/);
    if (!match) continue;
    const [, base, name, rest] = match;
    if (rest.split('/').pop() === 'metadata.json') continue;
    if (!copies[base].has(name)) copies[base].set(name, []);
    copies[base].get(name).push([rest, content()]);
  }
  const locked = lock?.skills ?? {};
  const names = new Set([...Object.keys(locked), ...copies['.agents/skills'].keys()]);
  for (const name of [...names].sort()) {
    const found = Object.entries(copies).filter(([, map]) => map.has(name))
      .map(([base, map]) => ({ path: `${base}/${name}`, hash: skillHash(map.get(name)) }));
    const expected = locked[name]?.computedHash;
    if (locked[name]) {
      if (!expected || lock.version !== 2) report(LOCK_FILE, `cannot check "${name}": unsupported lock format`);
      else for (const copy of found)
        if (copy.hash !== expected) report(copy.path, `differs from ${LOCK_FILE}`);
      if (!copies['.agents/skills'].has(name)) report(`.agents/skills/${name}`, `listed in ${LOCK_FILE} but missing`);
    } else if (new Set(found.map((c) => c.hash)).size > 1 && !listed(`.claude/skills/${name}/SKILL.md`)) {
      report(`.claude/skills/${name}`, `differs from .agents/skills/${name}`);
    }
    if (locked[name] && harnesses.includes('claude-code') && !copies['.claude/skills'].has(name))
      report(`.claude/skills/${name}`, 'missing copy for Claude Code');
  }
}

/** Warn about a pull request that changes what the check itself relies on. Never fails the build. */
function flagControls(root, base) {
  const out = git(root, ['diff', '--name-only', '-z', '--no-renames', `${base}...HEAD`, '--', ...CONTROLS]);
  const changed = out.toString('utf8').split('\0').filter(Boolean);
  if (!changed.length) {
    console.log('loom: no change to the allowlist, validator or workflow');
    return 0;
  }
  const message = 'This pull request changes what the loom check relies on; review it with care';
  for (const path of changed) console.log(`::warning file=${path}::${message}`);
  if (process.env.GITHUB_STEP_SUMMARY)
    appendFileSync(process.env.GITHUB_STEP_SUMMARY, `### loom: ${message}\n\n${changed.map((p) => `- \`${p}\``).join('\n')}\n`);
  return 0;
}

function main(argv) {
  const [command, ...flags] = argv;
  const known = {
    check: flags.every((f) => f === '--staged'),
    index: !flags.length,
    version: !flags.length,
    controls: flags.length === 1 && !flags[0].startsWith('-'),
  };
  if (!known[command]) {
    console.error('usage: validate.mjs check [--staged] | index | controls <base> | version');
    return 2;
  }
  if (command === 'version') {
    console.log(VERSION);
    return 0;
  }
  const root = execFileSync('git', ['rev-parse', '--show-toplevel']).toString('utf8').trim();
  if (command === 'controls') return flagControls(root, flags[0]);
  const result = inspect(snapshot(root, flags.includes('--staged')));
  if (command === 'index') {
    if (result.decisions || result.hasIndex || existsSync(join(root, INDEX_FILE))) {
      mkdirSync(join(root, 'docs/decisions'), { recursive: true });
      writeFileSync(join(root, INDEX_FILE), result.index);
      console.log(`wrote ${INDEX_FILE}`);
    } else console.log('no decision records');
    return 0;
  }
  if (!result.problems.length) {
    console.log('loom: documents ok');
    return 0;
  }
  for (const problem of result.problems) console.error(problem);
  console.error(`loom: ${result.problems.length} problem(s)`);
  return 1;
}

process.exitCode = main(process.argv.slice(2));
