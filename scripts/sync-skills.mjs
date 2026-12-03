#!/usr/bin/env node
// For work on loom itself: refresh this repository's installed copies from the sources in skills/.
//   node scripts/sync-skills.mjs
// Rewrites .agents/skills, .claude/skills, skills-lock.json and .loom/validate.mjs.
import { spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const CLI = 'skills@1.10.0';
const LOCK = 'skills-lock.json';
const BASES = ['.agents/skills', '.claude/skills'];

process.chdir(fileURLToPath(new URL('..', import.meta.url)));
process.env.NoDefaultCurrentDirectoryInExePath = '1';

function fail(message) {
  console.error(`sync-skills: ${message}`);
  process.exit(1);
}

const json = (path) => JSON.parse(readFileSync(path, 'utf8'));
const pack = readdirSync('skills').filter((name) => existsSync(`skills/${name}/SKILL.md`)).sort();
// loom-init is installed by a person, never into the repository that holds its source.
const names = pack.filter((name) => name !== 'loom-init');
if (!names.length) fail('no skill found in skills/');
const harnesses = json('.loom/config.json').harnesses;
const lock = existsSync(LOCK) ? json(LOCK) : { skills: {}, version: 2 };

const drop = (name) => BASES.forEach((base) => rmSync(`${base}/${name}`, { recursive: true, force: true }));

// A skill that left the pack, or was renamed, leaves no copy behind. Other repository skills stay.
const gone = Object.entries(lock.skills)
  .filter(([name, entry]) => name.startsWith('loom-') && entry.source === '.' && !pack.includes(name))
  .map(([name]) => name);
// A name becomes a path to delete, so anything but a plain skill name stops the run first.
const odd = gone.filter((name) => !/^loom(-[a-z0-9]+)+$/.test(name));
if (odd.length) fail(`${LOCK} holds names that are not skill names: ${odd.join(', ')}`);
for (const name of gone) {
  drop(name);
  delete lock.skills[name];
  console.log(`removed ${name}`);
}
if (gone.length) writeFileSync(LOCK, `${JSON.stringify(lock, null, 2)}\n`);

// Old copies go first, so the CLI can only find the sources and no deleted file survives.
names.forEach(drop);
const agents = [...new Set(['codex', ...harnesses])];
const args = ['--yes', CLI, 'add', '.', '--skill', ...names, '-a', ...agents, '--copy', '-y'];
const options = { encoding: 'utf8', env: { ...process.env, DO_NOT_TRACK: '1' } };
// npx is a batch file on Windows, so it needs a shell; every argument is a fixed word or a folder name.
const out = process.platform === 'win32'
  ? spawnSync(['npx', ...args.map((a) => `"${a}"`)].join(' '), { ...options, shell: true })
  : spawnSync('npx', args, options);
const bases = harnesses.includes('claude-code') ? BASES : BASES.slice(0, 1);
const absent = names.filter((name) => bases.some((base) => !existsSync(`${base}/${name}/SKILL.md`)));
if (out.status !== 0 || absent.length)
  fail(`installing failed; restore the copies with git, then retry\n${out.stdout ?? ''}${out.stderr ?? ''}`);

copyFileSync('skills/loom-init/assets/validate.mjs', '.loom/validate.mjs');
console.log(`synced ${names.length} skills and the validator`);
