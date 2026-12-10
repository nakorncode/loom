#!/usr/bin/env node
// For work on loom itself: link the two skills a person installs into a Claude Code skills folder.
// A repository skill is never linked, because a personal skill would shadow every repository's copy.
//   node scripts/link-skills.mjs [--dir <folder>]           link them (default: ~/.claude/skills)
//   node scripts/link-skills.mjs [--dir <folder>] --remove  remove the links that point into skills/
import { existsSync, lstatSync, mkdirSync, readdirSync, readlinkSync, statSync, symlinkSync, unlinkSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, isAbsolute, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const USAGE = 'usage: node scripts/link-skills.mjs [--dir <folder>] [--remove]';
const WIN = process.platform === 'win32';
const SOURCES = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'skills');

function fail(message) {
  console.error(`link-skills: ${message}`);
  process.exit(1);
}

function usage(message) {
  console.error(`link-skills: ${message}`);
  console.error(USAGE);
  process.exit(1);
}

// Windows reports a junction target with a \\?\ prefix, so the prefix goes before comparing.
const stripPrefix = (path) => (path.startsWith('\\\\?\\') ? path.slice(4) : path);
// Compare paths case-insensitively on Windows; resolve() also drops trailing separators.
const key = (path) => {
  const clean = resolve(path);
  return WIN ? clean.toLowerCase() : clean;
};
const SKILLS_KEY = key(SOURCES);

const lstatOrNull = (path) => {
  try {
    return lstatSync(path);
  } catch {
    return null;
  }
};

// The key of the path a link points at, or null when the link cannot be read.
const targetOf = (link) => {
  try {
    return key(resolve(dirname(link), stripPrefix(readlinkSync(link))));
  } catch {
    return null;
  }
};

// True when a key is skills/ itself or a path inside it.
const within = (pathKey) => {
  const rel = relative(SKILLS_KEY, pathKey);
  return rel === '' || (!isAbsolute(rel) && rel.split(/[\\/]/)[0] !== '..');
};

let dirArg;
let remove = false;
const argv = process.argv.slice(2);
for (let i = 0; i < argv.length; i++) {
  const arg = argv[i];
  if (arg === '--remove') {
    remove = true;
  } else if (arg === '--dir') {
    const value = argv[i + 1];
    if (!value || value.startsWith('--')) usage('--dir needs a folder');
    dirArg = value;
    i++;
  } else {
    usage(`unknown argument ${arg}`);
  }
}

const target = resolve(dirArg ?? join(homedir(), '.claude', 'skills'));
const sources = ['loom-init', 'loom-update'].filter((name) => existsSync(join(SOURCES, name, 'SKILL.md')));

let targetIsDir = false;
try {
  targetIsDir = statSync(target).isDirectory();
} catch {
  // Missing, or a dangling link: handled below.
}
if (!targetIsDir && lstatOrNull(target)) fail(`${target} exists and is not a folder`);
const entries = targetIsDir ? readdirSync(target) : [];

if (remove) {
  let count = 0;
  for (const name of entries) {
    const path = join(target, name);
    if (!lstatOrNull(path)?.isSymbolicLink()) continue;
    const dest = targetOf(path);
    if (dest === null || !within(dest)) continue;
    unlinkSync(path);
    console.log(`removed ${name}`);
    count++;
  }
  console.log(`link-skills: removed ${count} links`);
  process.exit(0);
}

// Plan everything before changing anything: a conflict must leave the folder as it was.
// A link into skills/ whose source is gone, or that is not one of the two, is stale and goes.
const stale = [];
for (const name of entries) {
  const path = join(target, name);
  if (!lstatOrNull(path)?.isSymbolicLink()) continue;
  const dest = targetOf(path);
  if (dest === null || !within(dest)) continue;
  if (!existsSync(dest) || !sources.includes(name)) stale.push(name);
}
const staleSet = new Set(stale);

const toLink = [];
const kept = [];
const conflicts = [];
for (const name of sources) {
  const dest = join(target, name);
  const st = lstatOrNull(dest);
  if (!st || staleSet.has(name)) {
    toLink.push(name);
  } else if (st.isSymbolicLink() && targetOf(dest) === key(join(SOURCES, name))) {
    kept.push(name);
  } else {
    conflicts.push(dest);
  }
}

if (conflicts.length) {
  console.error('link-skills: these paths exist and do not link to this repository\'s skills; nothing was changed:');
  for (const path of conflicts) console.error(`  ${path}`);
  process.exit(1);
}

try {
  if (!targetIsDir) mkdirSync(target, { recursive: true });
  for (const name of stale) {
    unlinkSync(join(target, name));
    console.log(`removed ${name} (stale)`);
  }
  for (const name of toLink) {
    symlinkSync(join(SOURCES, name), join(target, name), WIN ? 'junction' : 'dir');
    console.log(`linked ${name}`);
  }
} catch (error) {
  fail(error.message);
}

console.log(`link-skills: linked ${toLink.length}, already linked ${kept.length}, removed ${stale.length} stale`);
