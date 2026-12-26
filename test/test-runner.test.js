'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { discoverTests, runTests, SUITE_COMMAND } = require('../scripts/run-tests');
const { packagePolicy } = require('../governance/maintenance');
const pkg = require('../package.json');
const ROOT = path.resolve(__dirname, '..');

function fixture(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'cosmic test runner '));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.mkdirSync(path.join(root, 'test'));
  return root;
}
function put(root, relative, content = '') {
  const file = path.join(root, relative);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
  return file;
}
const passing = "require('node:test')('pass',()=>{});";
const failing = "require('node:test')('fail',()=>{throw Error('expected failure')});";

test('discovery is deterministic, recursive and excludes helpers, fixtures and dependencies', t => {
  const root = fixture(t);
  const z = put(root, 'test/z with spaces.test.js', passing);
  const a = put(root, 'test/a/nested.test.cjs', passing);
  const b = put(root, 'test/b.test.mjs', "import test from 'node:test';test('pass',()=>{});");
  put(root, 'test/helper.js', failing);
  put(root, 'test/fixtures/fixture.test.js', failing);
  put(root, 'test/node_modules/dependency.test.js', failing);
  put(root, 'outside.test.js', failing);
  assert.deepEqual(discoverTests(root), [a,b,z].sort());
});
test('missing and empty suites fail closed; fixture-only directories do not count', t => {
  const root = fixture(t);
  put(root, 'test/fixtures/example.test.js');
  assert.throws(() => discoverTests(root), /No test files/);
  fs.rmSync(path.join(root, 'test'), { recursive: true });
  assert.throws(() => discoverTests(root), /ENOENT/);
});
test('runner passes explicit files without shell expansion and propagates real child exit status', t => {
  const root = fixture(t);
  const file = put(root, 'test/path with spaces.test.js', passing);
  let observed;
  const spawn = (node, args, options) => {
    observed = { node, args, options };
    return spawnSync(node, args, { ...options, stdio: 'pipe', encoding: 'utf8' });
  };
  assert.equal(runTests(root, spawn), 0);
  assert.equal(observed.node, process.execPath);
  assert.deepEqual(observed.args, ['--test', file]);
  assert.equal(observed.options.shell, false);
  assert.equal(observed.options.cwd, root);
  assert.ok(!Object.keys(observed.options.env).some(name => name.toUpperCase() === 'NODE_TEST_CONTEXT'));
  put(root, 'test/path with spaces.test.js', failing);
  assert.notEqual(runTests(root, spawn), 0);
});
test('runner fails on child-launch errors and process termination', t => {
  const root = fixture(t);
  put(root, 'test/a.test.js', passing);
  assert.throws(() => runTests(root, () => ({ error: Error('launch failed') })), /launch failed/);
  assert.throws(() => runTests(root, () => ({ status: null, signal: 'SIGTERM' })), /SIGTERM/);
});
test('repository suite uses the governed runner and contains every existing test module', () => {
  assert.equal(pkg.scripts.test, SUITE_COMMAND);
  assert.ok(discoverTests(ROOT).includes(__filename));
  const expected = fs.readdirSync(path.join(ROOT, 'test')).filter(name => name.endsWith('.test.js')).map(name => path.join(ROOT, 'test', name));
  const actual = new Set(discoverTests(ROOT));
  assert.ok(expected.every(file => actual.has(file)));
  for (const cmd of ['node --test test', 'node --test', 'node --test test/*.test.js', 'echo success']) {
    assert.throws(() => packagePolicy({ ...pkg, scripts: { ...pkg.scripts, test: cmd } }), /test runner command/);
  }
});
test('checksum transition is exact and does not authorize other file/hash pairs', () => {
  const { createHash } = require('node:crypto');
  const record = require('../registry/ci-test-runner-migration.json');
  const { expectedFileHash } = require('../governance/foundation-migration');
  assert.equal(record.baseCommit, '71b5b77edb5fa96683671288de2d2bcec82f770b');
  assert.deepEqual(Object.keys(record.files).sort(), ['governance/foundation-migration.js', 'governance/maintenance.js', 'package.json']);
  for (const [name, transition] of Object.entries(record.files)) {
    assert.match(transition.from, /^[a-f0-9]{64}$/);
    assert.notEqual(transition.from, transition.to);
    assert.equal(createHash('sha256').update(fs.readFileSync(path.join(ROOT, name))).digest('hex'), transition.to);
    assert.equal(expectedFileHash(name, transition.from), transition.to);
    assert.equal(expectedFileHash(name, '0'.repeat(64)), '0'.repeat(64));
  }
  assert.equal(expectedFileHash('unrelated', '0'.repeat(64)), '0'.repeat(64));
});
test('discovery rejects linked test directories without executing them', t => {
  const root = fixture(t);
  const outside = path.join(root, 'other');
  fs.mkdirSync(outside);
  put(root, 'other/example.test.js', passing);
  // Directory junctions on Windows do not require symbolic-link privileges.
  fs.symlinkSync(outside, path.join(root, 'test', 'linked'), process.platform === 'win32' ? 'junction' : 'dir');
  assert.throws(() => discoverTests(root), /Symbolic links/);
});
