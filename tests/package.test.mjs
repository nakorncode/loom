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
  assert.deepEqual(pkg.files, ['skills', '.loom/validate.mjs']);
  assert.equal(pkg.publishConfig.access, 'public');
});

test('npm pack --dry-run ships the skills and the validator, and no docs, tests or installed copies', () => {
  const stdout = execFileSync('npm', ['pack', '--dry-run', '--json'], {
    cwd: root,
    encoding: 'utf8',
    shell: process.platform === 'win32',
  });
  const [entry] = JSON.parse(stdout);
  const paths = entry.files.map((file) => file.path);
  assert.ok(paths.includes('skills/loom-roadmap/SKILL.md'), paths.join('\n'));
  assert.ok(paths.includes('.loom/validate.mjs'), paths.join('\n'));
  for (const prefix of ['docs/', 'tests/', '.claude/', '.agents/']) {
    assert.deepEqual(
      paths.filter((path) => path.startsWith(prefix)),
      [],
      `unexpected ${prefix} paths in the tarball`,
    );
  }
});
