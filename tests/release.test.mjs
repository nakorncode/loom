import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const raw = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8').replace(/\r\n/g, '\n');
const flat = (path) => raw(path).replace(/\s+/g, ' ');
const skill = () => flat('skills/loom-release/SKILL.md');
const has = (...patterns) => {
  const text = skill();
  for (const pattern of patterns) assert.match(text, pattern);
};

test('a version or a request to release performs it, and a plan run changes only the guide', () => {
  has(/A version number or a plain request to release is a release run/,
    /Anything else is a plan run/,
    /question, even one that names a version/,
    /Change no other file/);
});

test('an existing release document, scheme and tool are kept', () => {
  has(/it is the guide; create no second file/,
    /Change an existing guide only when the user asks/,
    /consistent existing scheme/,
    /A release tool does its own part/);
});

test('the version rules follow SemVer and leave 1.0.0 to the owner', () => {
  has(/Semantic Versioning 2\.0\.0/,
    /breaking raises major, a feature minor, a fix patch/,
    /Below 1\.0\.0 a breaking change and a feature raise minor/,
    /never bump to it on your own/,
    /`0\.1\.0-alpha\.1`/);
});

test('a young project gets alpha, beta or rc, and the owner moves the stage', () => {
  has(/no release yet/, /experimental, alpha, preview or not ready for production/, /breaking changes in recent history/,
    /`alpha`/, /`beta`/, /`rc`/,
    /Moving to another stage or to a stable version is the owner's call/);
});

test('a release run checks first, waits for a yes outward and respects do-nothing', () => {
  has(/on the default branch, with no uncommitted changes/,
    /its tag is unused/,
    /Run only what the user says yes to/,
    /A command that pushes, publishes or uploads belongs to step 5/,
    /Under `do-nothing`, edit only/,
    /run no command of the guide's steps on this machine or of those that leave it/,
    /any other value stops the run/,
    /No other loom skill releases/);
});

test('a release run refuses a stale branch, tags before a tag-versioned build and can resume', () => {
  has(/stop when the fetch fails or the default branch is behind its remote/,
    /When the build reads its version from the tag, create the tag before those steps/,
    /A release is unfinished, not new/,
    /only the outward steps not yet done/);
});

test('the guide template has every part of a release method', () => {
  const headings = [...raw('skills/loom-release/templates/release.md').matchAll(/^## (.+)$/gm)].map((m) => m[1]);
  assert.deepEqual(headings, ['Scheme', 'Stage', 'Version lives in', 'Changelog', 'Tag', 'Steps on this machine',
    'Steps that leave this machine', 'Check', 'Undo']);
});

test('loom-init installs loom-release', () => {
  const commands = raw('skills/loom-init/SKILL.md').split('\n').filter((line) => line.includes('--skill '));
  assert.equal(commands.length, 2);
  for (const command of commands) assert.match(command, / loom-release /);
});
