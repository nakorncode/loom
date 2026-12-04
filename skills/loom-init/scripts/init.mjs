#!/usr/bin/env node
// Set up loom in the git repository around the current directory. Safe to run again.
// It commits the paths it wrote as "chore: set up loom", unless other changes were already staged.
//   node init.mjs --harnesses claude-code,codex,opencode,kiro [--ci off|github|gitlab] [--hook on|off]
//                 [--finish commit-branch|commit-branch-merge|commit-branch-merge-push|do-nothing]
//                 [--source <skills source>]
import { execFileSync, spawnSync } from 'node:child_process';
import { cpSync, existsSync, lstatSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { basename, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const CLI = 'skills@1.10.0';
const SKILLS = [
  'loom-roadmap', 'loom-interview', 'loom-spec', 'loom-implement', 'loom-spec-and-implement',
  'loom-research', 'loom-handoff', 'loom-equip', 'loom-autopilot', 'loom-review-proposed', 'loom-review',
];
const HARNESSES = ['claude-code', 'codex', 'opencode', 'kiro'];
// The skills CLI names the Kiro target kiro-cli; the other harnesses keep their names.
const TARGET = { kiro: 'kiro-cli' };
// The folder each harness reads besides .agents/skills, which codex and opencode share.
const OWN_FOLDER = { 'claude-code': '.claude/skills', kiro: '.kiro/skills' };
// The advice file each harness reads; OpenCode is covered by the Codex advice, which shares its folder.
const ADVICE = { opencode: 'codex' };
const HOOK_DIR = '.loom/hooks';
const HOOK_PATH = `${HOOK_DIR}/pre-commit`;
const CHMOD_COMMAND = `git add --chmod=+x -- ${HOOK_PATH}`;
const WORKFLOW = '.github/workflows/loom.yml';
const GITLAB_JOB = '.gitlab/loom.yml';
const GITLAB_CI = '.gitlab-ci.yml';
const PROVIDERS = ['off', 'github', 'gitlab'];
const FINISHES = ['commit-branch', 'commit-branch-merge', 'commit-branch-merge-push', 'do-nothing'];
// Saved before the four modes existed; converted once here and saved under the new name.
const OLD_FINISH = { branch: 'commit-branch', merge: 'commit-branch-merge' };
const IGNORED = ['.loom/worktrees/', '.loom/merge.lock'];
const COMMIT_MESSAGE = 'chore: set up loom';
const BLOCK = /<!-- loom:start v:\d+ -->[\s\S]*?<!-- loom:end -->\n?/;

// Setup runs inside a repository it does not trust: Windows must not take a program from its folder.
process.env.NoDefaultCurrentDirectoryInExePath = '1';

const skillRoot = fileURLToPath(new URL('..', import.meta.url));
const shipped = (path) => readFileSync(join(skillRoot, path), 'utf8').replace(/\r\n/g, '\n');
const notes = [];
// Every path setup writes, copies, removes or installs; the setup commit stages exactly these.
const written = new Set();
let changed = 0;

function fail(message) {
  console.error(`loom-init: ${message}`);
  process.exit(1);
}

function git(...args) {
  const out = spawnSync('git', args, { encoding: 'utf8' });
  return out.status === 0 ? out.stdout.trim() : '';
}

const root = git('rev-parse', '--show-toplevel') || fail('run this inside a git repository');
process.chdir(root);
const read = (path) => (existsSync(path) ? readFileSync(path, 'utf8') : null);
const lf = (text) => text?.replace(/\r\n/g, '\n');

/** Write a file only when its content differs, ignoring line endings. */
function put(path, content) {
  const before = read(path);
  if (before !== null && lf(before) === lf(content)) return;
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, content);
  written.add(path);
  changed += 1;
  console.log(`${before === null ? 'created' : 'updated'} ${path}`);
}

function drop(path) {
  if (!existsSync(path)) return;
  rmSync(path);
  written.add(path);
  changed += 1;
  console.log(`removed ${path}`);
}

function options(argv) {
  const known = ['harnesses', 'ci', 'hook', 'finish', 'source'];
  const given = {};
  for (let i = 0; i < argv.length; i += 2) {
    const key = argv[i].replace(/^--/, '');
    if (!argv[i].startsWith('--') || !known.includes(key) || argv[i + 1] === undefined) fail(`unknown or incomplete option ${argv[i]}`);
    given[key] = argv[i + 1];
  }
  const saved = JSON.parse(read('.loom/config.json') ?? '{}');
  const flag = (key, fallback) => {
    if (given[key] === undefined) return saved[key] ?? fallback;
    if (!['on', 'off'].includes(given[key])) fail(`--${key} takes on or off`);
    return given[key] === 'on';
  };
  // Earlier setups saved a switch, and on meant the GitHub workflow.
  const provider = () => {
    const value = given.ci ?? saved.ci ?? 'off';
    const named = value === true || value === 'on' ? 'github' : value === false ? 'off' : value;
    if (!PROVIDERS.includes(named)) fail(`--ci takes ${PROVIDERS.join(', ')}`);
    return named;
  };
  const harnesses = given.harnesses?.split(',').map((h) => h.trim()).filter(Boolean) ?? saved.harnesses;
  if (!harnesses?.length) fail(`--harnesses is required (${HARNESSES.join(', ')})`);
  for (const h of harnesses) if (!HARNESSES.includes(h)) fail(`unknown harness "${h}" (${HARNESSES.join(', ')})`);
  // A saved old value converts here, once; a missing file or key means commit-branch.
  const savedFinish = Object.hasOwn(OLD_FINISH, saved.finish) ? OLD_FINISH[saved.finish] : saved.finish;
  const finish = given.finish ?? savedFinish ?? 'commit-branch';
  if (!FINISHES.includes(finish)) fail(`--finish takes ${FINISHES.join(', ')}`);
  // A trailing backslash would escape the closing quote on Windows.
  const source = (given.source ?? 'nakorncode/loom').replace(/(?<=[^\\/:])[\\/]+$/, '');
  if (/["\r\n%]/.test(source)) fail('--source holds characters a source cannot have');
  return {
    config: {
      harnesses: HARNESSES.filter((h) => harnesses.includes(h)),
      ci: provider(), hook: flag('hook', true), finish,
    },
    source,
  };
}

const versionOf = (text) => text?.match(/^const VERSION = '(\d+\.\d+\.\d+)';/m)?.[1];
const newer = (a, b) => a.localeCompare(b, undefined, { numeric: true }) > 0;

/** Install or upgrade the validator, and never replace a newer one with an older one. */
function writeValidator() {
  const path = '.loom/validate.mjs';
  const ours = shipped('assets/validate.mjs');
  const theirs = versionOf(read(path));
  if (theirs && newer(theirs, versionOf(ours))) {
    notes.push(`${path} is version ${theirs}, newer than this loom-init (${versionOf(ours)}); kept. Update loom-init.`);
    return;
  }
  put(path, ours);
}

function describeHarnesses(config) {
  const received = {
    'claude-code': '.claude/skills/, CLAUDE.md, AGENTS.md',
    codex: '.agents/skills/, AGENTS.md',
    opencode: '.agents/skills/, AGENTS.md',
    kiro: '.kiro/skills/, AGENTS.md',
  };
  for (const harness of config.harnesses)
    console.log(`harness ${harness}: ${received[harness]}; advice in ${join(skillRoot, 'references', `harness-${ADVICE[harness] ?? harness}.md`)}`);
  console.log(config.ci === 'off'
    ? 'no CI check was written; to run it in your own CI: node .loom/validate.mjs check'
    : `to make the check binding, read ${join(skillRoot, 'references', 'protect.md')}`);
}

function installSkills(config, source) {
  const lock = JSON.parse(read('skills-lock.json') ?? '{}').skills ?? {};
  const earlier = SKILLS.filter((name) => lock[name]);
  const shared = ['.agents/skills', ...Object.values(OWN_FOLDER)];
  const bases = ['.agents/skills', ...config.harnesses.map((h) => OWN_FOLDER[h]).filter(Boolean)];
  const has = (base, name) => existsSync(`${base}/${name}/SKILL.md`);
  // A copy already here may hold local edits: fill a missing folder from it, never from the source.
  for (const name of [...new Set([...Object.keys(lock), ...SKILLS])].sort()) {
    const from = /^\w[\w.-]*$/.test(name) && shared.find((base) => has(base, name));
    if (!from) continue;
    for (const base of bases.filter((b) => !has(b, name))) {
      cpSync(`${from}/${name}`, `${base}/${name}`, { recursive: true });
      written.add(`${base}/${name}`);
      changed += 1;
      console.log(`copied ${from}/${name} to ${base}/${name}`);
    }
  }
  // A project-level install of loom-init is locked too, so every shared folder needs its copy.
  const managed = lock['loom-init'] ? ['loom-init', ...SKILLS] : SKILLS;
  const missing = managed.filter((s) => !shared.some((b) => has(b, s)));
  for (const name of managed.filter((s) => !lock[s] && !missing.includes(s)))
    notes.push(`${name} is present but not in skills-lock.json; kept as it is. To install it again, remove its folders and rerun.`);
  if (!missing.length) return;
  // The codex target is the shared .agents/skills directory, which every setup keeps.
  const agents = [...new Set(['codex', ...config.harnesses])].map((h) => TARGET[h] ?? h);
  const args = ['--yes', CLI, 'add', source, '--skill', ...missing, '-a', ...agents, '--copy', '-y'];
  const windows = process.platform === 'win32';
  const options = { encoding: 'utf8', env: { ...process.env, DO_NOT_TRACK: '1' } };
  // npx is a batch file on Windows, so it needs a shell; every argument is validated above and quoted.
  const out = windows
    ? spawnSync(['npx', ...args.map((a) => `"${a}"`)].join(' '), { ...options, shell: true })
    : spawnSync('npx', args, options);
  const absent = missing.filter((s) => bases.some((b) => !has(b, s)));
  if (out.status !== 0 || absent.length) fail(`installing skills failed\n${out.stdout ?? ''}${out.stderr ?? ''}`);
  for (const name of missing) for (const base of bases) written.add(`${base}/${name}`);
  written.add('skills-lock.json');
  changed += missing.length;
  console.log(`installed ${missing.join(', ')}`);
  if (earlier.length) {
    notes.push(`Added ${missing.join(', ')} to an existing setup; the skills installed earlier `
      + 'were not updated. Update them with loom-equip.');
  }
}

/** Replacing the managed block is safe only when its markers pair up; check before writing anything. */
function checkMarkers() {
  const text = read('AGENTS.md') ?? '';
  const starts = [...text.matchAll(/<!-- loom:start v:\d+ -->/g)];
  const ends = [...text.matchAll(/<!-- loom:end -->/g)];
  const paired = starts.length === ends.length && starts.length <= 1
    && (!starts.length || starts[0].index < ends[0].index);
  if (!paired) fail('AGENTS.md has unpaired or repeated loom markers; repair them, then run setup again');
}

function writeInstructions(config) {
  let block = shipped('templates/agents-block.md');
  if (config.hook) block = block.replace('<!-- loom:end -->', `- Once per clone, enable the commit check: \`git config core.hooksPath ${HOOK_DIR}\`. This replaces the\n  hooks in the clone's own hooks folder; when it has some, add \`node .loom/validate.mjs check --staged\`\n  to its pre-commit hook instead.\n<!-- loom:end -->`);
  const before = read('AGENTS.md');
  if (before === null) put('AGENTS.md', `# ${basename(root)}\n\n${block}`);
  else {
    const eol = before.includes('\r\n') ? '\r\n' : '\n';
    const text = block.replace(/\n/g, eol);
    const gap = before.endsWith(eol) ? eol : eol + eol;
    put('AGENTS.md', BLOCK.test(before.replace(/\r\n/g, '\n'))
      ? before.replace(/\r\n/g, '\n').replace(BLOCK, () => block).replace(/\n/g, eol)
      : before + gap + text);
  }
  const claude = read('CLAUDE.md');
  if (claude === null) {
    if (config.harnesses.includes('claude-code')) put('CLAUDE.md', '@AGENTS.md\n');
  } else if (!lstatSync('CLAUDE.md').isSymbolicLink() && !/^@(\.\/)?AGENTS\.md[ \t\r]*$/m.test(claude)) {
    const eol = claude.includes('\r\n') ? '\r\n' : '\n';
    put('CLAUDE.md', `${claude}${claude === '' || claude.endsWith('\n') ? '' : eol}@AGENTS.md${eol}`);
  }
}

/** Append the ignore lines the file lacks; a rerun finds them and writes nothing. */
function writeIgnore() {
  const before = read('.gitignore');
  const lines = new Set(lf(before ?? '').split('\n'));
  const missing = IGNORED.filter((line) => !lines.has(line));
  if (!missing.length) return;
  const eol = before?.includes('\r\n') ? '\r\n' : '\n';
  const gap = before && !before.endsWith('\n') ? eol : '';
  put('.gitignore', `${before ?? ''}${gap}${missing.map((line) => `${line}${eol}`).join('')}`);
}

/** The branch pushes are checked on: the remote's head, else what is already written, else a likely local one. */
function defaultBranch(written) {
  const remote = git('symbolic-ref', '--short', 'refs/remotes/origin/HEAD').replace(/^origin\//, '');
  if (remote) return remote;
  const guess = written
    || ['main', 'master'].find((name) => git('rev-parse', '--verify', '--quiet', `refs/heads/${name}`))
    || git('symbolic-ref', '--short', 'HEAD') || 'main';
  notes.push(`No remote default branch is known, so ${WORKFLOW} checks pushes to "${guess}"; edit its branches list if that is wrong.`);
  return guess;
}

function writeGithub(config) {
  const template = shipped('templates/loom.yml');
  const render = (branch) => template.replace('__DEFAULT_BRANCH__', () => JSON.stringify(branch));
  const current = lf(read(WORKFLOW));
  const written = current?.match(/^ {4}branches: \["([^"\n]+)"\]$/m)?.[1];
  if (config.ci === 'github') return put(WORKFLOW, render(defaultBranch(written)));
  // Remove only a workflow the owner left as setup wrote it, in this or the earlier shape.
  const earlier = template.replace(/^on:\n(?: .*\n)+/m, 'on: [push, pull_request]\n');
  if (current === earlier || (written && current === render(written))) drop(WORKFLOW);
  else if (current !== undefined) notes.push(`${WORKFLOW} was kept because it differs from what setup writes; it runs until you remove it.`);
}

function writeGitlab(config) {
  const job = shipped('templates/gitlab-job.yml');
  const include = shipped('templates/gitlab-ci.yml');
  const same = (path, content) => lf(read(path)) === content;
  const pipeline = read(GITLAB_CI);
  // A commented-out entry includes nothing.
  const included = pipeline?.split('\n').some((line) => !line.trim().startsWith('#') && line.includes(GITLAB_JOB));
  if (config.ci === 'gitlab') {
    put(GITLAB_JOB, job);
    // An existing pipeline belongs to the repository owner.
    if (pipeline === null) put(GITLAB_CI, include);
    else if (!included)
      notes.push(`${GITLAB_CI} was left unchanged. To run the check, add this entry under its include key: - local: ${GITLAB_JOB} `
        + '(the job uses the test stage, so list that stage if the file declares stages; if its other jobs have no rules, '
        + 'merge request pipelines may then hold only this job).');
    return;
  }
  const present = existsSync(GITLAB_JOB);
  const untouched = !present || same(GITLAB_JOB, job);
  // Removing a file that a pipeline includes would break that whole pipeline.
  if (same(GITLAB_CI, include) && untouched) {
    drop(GITLAB_CI);
    drop(GITLAB_JOB);
  } else if (!present) return;
  else if (included) notes.push(`${GITLAB_JOB} was kept because ${GITLAB_CI} includes it; remove that entry, then run setup again.`);
  else if (untouched) drop(GITLAB_JOB);
  else notes.push(`${GITLAB_JOB} was kept because it differs from what setup writes.`);
}

/** Returns true when the index does not yet record the hook as executable; the setup commit step sets the bit. */
function writeHook(config) {
  const path = HOOK_PATH;
  const current = git('config', '--get', 'core.hooksPath');
  if (!config.hook) {
    drop(path);
    if (current === HOOK_DIR) git('config', '--unset', 'core.hooksPath');
    return false;
  }
  put(path, '#!/bin/sh\nexec node .loom/validate.mjs check --staged\n');
  // Windows cannot express the executable bit on disk, so the index records it; this step stages nothing.
  // The bit is needed for a hook setup wrote now, or one the index tracks without it; an ignored hook is never staged.
  const entry = git('ls-files', '--stage', '--', path);
  const bit = !ignoredAmong([path]).length && (entry ? !entry.startsWith('100755') : written.has(path));
  if (entry && bit && !written.has(path)) {
    written.add(path);
    changed += 1;
    console.log(`marked ${path} for the setup commit`);
  }
  if (process.platform !== 'win32') execFileSync('chmod', ['+x', path]);
  if (current === HOOK_DIR) return bit;
  // Pointing Git at another folder disables every hook in this one, not only pre-commit.
  const own = join(git('rev-parse', '--git-common-dir'), 'hooks');
  const active = existsSync(own) ? readdirSync(own).filter((name) => !name.endsWith('.sample')) : [];
  if (current || active.length) {
    const found = current || active.map((name) => join(own, name)).join(', ');
    notes.push(`This clone already has Git hooks (${found}), left unchanged. Add this line to its pre-commit hook: node .loom/validate.mjs check --staged`);
  } else {
    git('config', 'core.hooksPath', HOOK_DIR);
    changed += 1;
    console.log(`set core.hooksPath to ${HOOK_DIR}`);
  }
  return bit;
}

/** List every pre-existing file the validator objects to, once, when the allowlist is first made. */
function seedAllowlist(existing) {
  if (existsSync('.loom/allow')) return;
  const header = shipped('templates/allow');
  const listed = new Set();
  const write = () => writeFileSync('.loom/allow', header + [...listed].sort().map((l) => `${l}\n`).join(''));
  write();
  for (let round = 0; round < 3; round += 1) {
    const out = spawnSync(process.execPath, ['.loom/validate.mjs', 'check'], { encoding: 'utf8' });
    if (out.status === 0) break;
    const before = listed.size;
    for (const line of out.stderr.split('\n')) {
      const path = line.slice(0, line.indexOf(': '));
      if (!path || line.startsWith('loom: ')) continue;
      const own = existing.filter((f) => f === path || f.startsWith(`${path}/`));
      if (own.length) listed.add(own[0] === path ? path : `${path}/**`);
    }
    if (listed.size === before) break;
    write();
  }
  written.add('.loom/allow');
  changed += 1;
  console.log(`created .loom/allow with ${listed.size} existing path(s)`);
}

function reportShadows() {
  const homes = ['.claude/skills', '.agents/skills', '.codex/skills', '.config/opencode/skills', '.kiro/skills'];
  const mine = new Set(SKILLS);
  for (const home of homes) {
    const dir = join(homedir(), home);
    if (!existsSync(dir)) continue;
    for (const name of readdirSync(dir))
      if (mine.has(name)) notes.push(`Personal copy may shadow this repository's: ${join(dir, name)} (remove it yourself if unwanted)`);
  }
}

// Git is asked about all paths at once: one call per path would nearly double the time of a setup run.
const NONE = { status: 0, stderr: '' };

/** Runs a Git command whose output is NUL-separated names; a status outside okStatuses is a failure. */
function names(args, input, okStatuses = [0]) {
  const out = spawnSync('git', args, { encoding: 'utf8', input });
  return {
    ok: okStatuses.includes(out.status),
    list: (out.stdout ?? '').split('\0').filter(Boolean),
    status: out.status,
    stderr: out.stderr || out.error?.message || '',
  };
}

/** The names from a Git command; a failing command stops setup with Git's message. */
function namesOrFail(args, input, okStatuses) {
  const found = names(args, input, okStatuses);
  if (!found.ok) fail(`git ${args[0]} failed\n${found.stderr}`);
  return found.list;
}

/** The paths among these that Git ignores. A removed path is never ignored, and neither is one that holds a tracked file. */
function ignoredAmong(paths) {
  const present = paths.filter((path) => existsSync(path));
  if (!present.length) return [];
  // check-ignore exits 1 when no path is ignored; any other status is a failure.
  const matched = namesOrFail(['check-ignore', '-z', '--stdin'], present.map((path) => path + '\0').join(''), [0, 1]);
  if (!matched.length) return [];
  // A tracked file stays under Git's control even when an ignore rule matches its folder.
  const tracked = namesOrFail(['ls-files', '-z', '--', ...matched], undefined, [0]);
  return matched.filter((path) => !tracked.some((file) => file === path || file.startsWith(path + '/')));
}

/** Stage the paths setup wrote: removals, tracked changes, then the new files that Git does not ignore. */
function stagePaths(paths) {
  const removed = paths.filter((path) => !existsSync(path));
  const present = paths.filter((path) => existsSync(path));
  // A file list can be long, so git add reads it from its input.
  const add = (files, ...flags) => spawnSync('git', ['add', ...flags, '--pathspec-from-file=-', '--pathspec-file-nul'],
    { encoding: 'utf8', input: files.join('\0') });
  if (removed.length) {
    const step = spawnSync('git', ['rm', '-q', '--cached', '--ignore-unmatch', '-r', '--', ...removed], { encoding: 'utf8' });
    if (step.status !== 0) return step;
  }
  if (!present.length) return NONE;
  const tracked = names(['ls-files', '-z', '--', ...present]);
  if (!tracked.ok) return tracked;
  if (tracked.list.length) {
    const step = add(tracked.list, '-u');
    if (step.status !== 0) return step;
  }
  const fresh = names(['ls-files', '-z', '--others', '--exclude-standard', '--', ...present]);
  if (!fresh.ok) return fresh;
  return fresh.list.length ? add(fresh.list) : NONE;
}

/** Take back the paths setup staged, and return Git's error when that failed, else null. Setup stages only when nothing was staged before, so the owner's work is untouched. */
function unstage(paths) {
  if (!paths.length) return null;
  const born = spawnSync('git', ['rev-parse', '--verify', '--quiet', 'HEAD'], { encoding: 'utf8' }).status === 0;
  // Without a commit, -f lets Git unstage a path whose staged content differs from the file, as after a hook edits it.
  const step = born
    ? spawnSync('git', ['reset', '-q', '--', ...paths], { encoding: 'utf8' })
    : spawnSync('git', ['rm', '-q', '--cached', '-f', '--ignore-unmatch', '-r', '--', ...paths], { encoding: 'utf8' });
  return step.status === 0 ? null : step.stderr || step.error?.message || 'git did not run';
}

/** The clause a failure message gives about the paths setup staged, after it has tried to take them back. */
function undoStaging(paths) {
  const error = unstage(paths);
  return error === null ? 'setup unstaged its paths' : `its paths may still be staged, Git said:\n${error}`;
}

/** Commit exactly the paths setup wrote that Git does not ignore. Changes staged before setup began are left for the owner. */
function commitSetup(stagedBefore, bit) {
  const paths = [...written].sort();
  const left = ignoredAmong(paths);
  const stage = paths.filter((path) => !left.includes(path));
  if (left.length) {
    notes.push(`Git ignores ${left.join(' ')}, so setup left ${left.length === 1 ? 'it' : 'them'} out of the setup commit`);
  }
  if (!stage.length) return;
  const mark = bit ? `. Mark the hook executable with: ${CHMOD_COMMAND}` : '';
  if (stagedBefore.length) {
    notes.push(`other changes were already staged, so setup committed nothing. Commit these paths by hand: ${stage.join(' ')}${mark}`);
    return;
  }
  const step = stagePaths(stage);
  if (step.status !== 0) fail(`could not stage the setup paths; ${undoStaging(stage)}\n${step.stderr}`);
  if (bit && stage.includes(HOOK_PATH)) {
    const step = spawnSync('git', ['add', '--chmod=+x', '--', HOOK_PATH], { encoding: 'utf8' });
    if (step.status !== 0) fail(`could not mark ${HOOK_PATH} executable; ${undoStaging(stage)}\n${step.stderr}`);
  } else if (bit) {
    notes.push(`${HOOK_PATH} is not in the setup commit; mark it executable with: ${CHMOD_COMMAND}`);
  }
  if (spawnSync('git', ['diff', '--cached', '--quiet'], { encoding: 'utf8' }).status === 0) return;
  const commit = spawnSync('git', ['commit', '-q', '-m', COMMIT_MESSAGE], { encoding: 'utf8' });
  if (commit.status !== 0) fail(`commit failed; ${undoStaging(stage)}\n${commit.stdout}${commit.stderr}`);
  console.log(`committed: ${COMMIT_MESSAGE}`);
}

const { config, source } = options(process.argv.slice(2));
const existing = git('ls-files', '-z', '--cached', '--others', '--exclude-standard').split('\0').filter(Boolean);
// Read before any write, so the owner's staged changes are told apart from anything setup stages.
const stagedBefore = git('diff', '--cached', '--name-only').split('\n').filter(Boolean);

checkMarkers();
installSkills(config, source);
writeValidator();
// Off is saved as false, which earlier setups also read as off.
put('.loom/config.json', `${JSON.stringify({ ...config, ci: config.ci === 'off' ? false : config.ci }, null, 2)}\n`);
writeInstructions(config);
if (!existsSync('GLOSSARY.md')) put('GLOSSARY.md', shipped('templates/glossary.md'));
// Loom's records have a place from the first run. Git keeps an empty folder only with a file in it.
const folders = ['docs/work', 'docs/decisions', 'docs/research', 'docs/handoff'];
const files = ['docs', ...folders].filter((path) => existsSync(path) && !statSync(path).isDirectory());
if (files.length) notes.push(`No document folders were created, because ${files.join(', ')} is a file and not a folder.`);
else for (const folder of folders) if (!existsSync(folder)) put(`${folder}/.gitkeep`, '');
writeIgnore();
writeGithub(config);
writeGitlab(config);
const bit = writeHook(config);
seedAllowlist(existing);
reportShadows();
describeHarnesses(config);

const check = spawnSync(process.execPath, ['.loom/validate.mjs', 'check'], { encoding: 'utf8' });
if (check.status === 0) commitSetup(stagedBefore, bit);
else if (written.size) {
  // A rerun after the fix rewrites little, so the owner needs the whole list now.
  const left = ignoredAmong([...written]).sort();
  const rest = [...written].filter((path) => !left.includes(path)).sort();
  // The check reads only the skill folders it can see, so an ignored skill folder needs its rule removed first.
  const skill = left.some((path) => /^\.(agents|claude)\/skills(\/|$)/.test(path));
  notes.push('the validator check failed, so setup committed nothing'
    + (bit ? `. Mark the hook executable with: ${CHMOD_COMMAND}` : '')
    + (rest.length ? `. After fixing the problems below, commit these paths by hand: ${rest.join(' ')}` : '')
    + (left.length ? `. Git ignores ${left.join(' ')}; commit them after the ignore rule is removed` : '')
    + (left.length && skill ? '. The check cannot see an ignored skill folder, so remove such a rule' : ''));
}
for (const note of notes) console.log(`note: ${note}`);
console.log(changed ? `loom-init: ${changed} change(s)` : 'loom-init: nothing to change');
if (check.status !== 0) {
  console.error(check.stderr);
  process.exitCode = 1;
}
