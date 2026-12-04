#!/usr/bin/env node
// Runs the validator and the tests that cover the changed files.
//   node scripts/check.mjs                  check the uncommitted changes
//   node scripts/check.mjs <base>           check before a merge into <base>; changed code runs the full suite
//   node scripts/check.mjs --all            run the full suite
//   node scripts/check.mjs --list <path>... print the tests that cover the paths, and run nothing
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Every rule that matches a path adds its tests. A path that no rule matches runs the full suite.
const RULES = [
  [/^docs\//, []],
  [/^\.loom\/(config\.json|allow)$/, []],
  [/^[^/]+\.md$/, ['skills']],
  [/^\.github\//, ['skills']],
  [/^(skills|\.agents\/skills|\.claude\/skills)\/|^skills-lock\.json$/, ['skills']],
  [/^skills\/loom-init\//, ['init']],
  [/^skills\/loom-equip\/scripts\//, ['equip']],
  [/^skills\/[^/]+\/templates\//, ['fixtures', 'validate']],
  [/^(skills\/loom-init\/assets|\.loom)\/validate\.mjs$/, ['skills', 'validate', 'fixtures']],
  [/^scripts\/sync-skills\.mjs$/, ['sync', 'skills']],
  [/^scripts\/check\.mjs$/, ['check']],
  [/^package\.json$/, ['package', 'skills']],
  [/^tests\/fixtures\//, ['fixtures', 'validate']],
  [/^tests\/([a-z-]+)\.test\.mjs$/, (match) => [match[1]]],
];
const CODE = /^(?!docs\/).*(\.m?js|(^|\/)package\.json)$/;

// Returns the test names that cover the paths, or null for the full suite.
function select(paths, beforeMerge) {
  if (beforeMerge && paths.some((path) => CODE.test(path))) return null;
  const names = new Set();
  for (const path of paths) {
    const hits = RULES.map(([pattern, tests]) => [path.match(pattern), tests]).filter(([match]) => match);
    if (!hits.length) return null;
    for (const [match, tests] of hits) for (const name of typeof tests === 'function' ? tests(match) : tests) names.add(name);
  }
  return [...names].sort();
}

const root = fileURLToPath(new URL('..', import.meta.url));
const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8' });
const list = (...args) => git(...args).split('\0').filter(Boolean);
const run = (args) => {
  const { status } = spawnSync(process.execPath, args, { cwd: root, stdio: 'inherit', env: { ...process.env, DO_NOT_TRACK: '1' } });
  if (status !== 0) process.exit(status ?? 1);
};
const describe = (names) => names === null ? 'full suite' : names.join(' ') || 'none';

const args = process.argv.slice(2);
if (args[0] === '--list') {
  console.log(describe(select(args.slice(1), false)));
} else {
  const all = args[0] === '--all';
  const base = all ? undefined : args[0];
  const from = base ? git('merge-base', base, 'HEAD').trim() : 'HEAD';
  const paths = [...new Set([
    ...list('diff', '--name-only', '--no-renames', '-z', from),
    ...list('ls-files', '--others', '--exclude-standard', '-z'),
  ])];
  const names = all ? null : select(paths, Boolean(base));
  console.log(`check: ${paths.length} changed files, tests: ${describe(names)}`);
  run(['.loom/validate.mjs', 'check']);
  const files = (names ?? readdirSync(join(root, 'tests')).filter((n) => n.endsWith('.test.mjs')).map((n) => n.slice(0, -9)))
    .map((name) => `tests/${name}.test.mjs`)
    .filter((file) => existsSync(join(root, file)));
  if (files.length) run(['--test', ...files]);
}
