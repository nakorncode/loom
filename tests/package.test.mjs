import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));

test('package.json names the public scoped package at version 1.0.0 under MIT', () => {
  const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
  assert.equal(pkg.name, '@nakorncode/loom');
  assert.equal(pkg.version, '1.0.0');
  assert.equal(pkg.license, 'MIT');
  assert.equal(pkg.private, undefined);
  assert.equal(pkg.publishConfig.access, 'public');
});

test('npm pack --dry-run ships the skills and the validator, and nothing else', () => {
  const stdout = execFileSync('npm', ['pack', '--dry-run', '--json'], {
    cwd: root,
    encoding: 'utf8',
    shell: process.platform === 'win32',
  });
  const [entry] = JSON.parse(stdout);
  const paths = entry.files.map((file) => file.path);
  assert.ok(paths.includes('skills/loom-roadmap/SKILL.md'), paths.join('\n'));
  assert.ok(paths.includes('.loom/validate.mjs'), paths.join('\n'));
  const allowed = (path) =>
    path.startsWith('skills/') ||
    ['.loom/validate.mjs', 'package.json', 'README.md', 'LICENSE'].includes(path);
  assert.deepEqual(
    paths.filter((path) => !allowed(path)),
    [],
    'unexpected paths in the tarball',
  );
});
