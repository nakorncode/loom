import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));

test('package.json names the scoped package under MIT and refuses to publish', () => {
  assert.equal(pkg.name, '@nakorncode/loom');
  assert.equal(pkg.license, 'MIT');
  assert.equal(pkg.private, true);
});

test('the package version is an alpha with a changelog section', () => {
  assert.match(pkg.version, /^0\.\d+\.\d+-alpha\.\d+$/);
  const changelog = readFileSync(new URL('../CHANGELOG.md', import.meta.url), 'utf8');
  assert.ok(changelog.split(/\r?\n/).some((line) => line.startsWith(`## [${pkg.version}] - `)), pkg.version);
});
