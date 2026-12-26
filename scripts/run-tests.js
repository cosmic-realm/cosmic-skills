'use strict';
// Resolve the suite explicitly: Node 22/24 cannot reliably run a directory
// argument, and unquoted shell globs expand differently on Windows.
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const ROOT = path.resolve(__dirname, '..');
const SUITE_COMMAND = 'node scripts/verify.js && node scripts/run-tests.js';
const TEST_FILE = /\.test\.(?:js|cjs|mjs)$/;

function discoverTests(root = ROOT) {
  const dir = path.join(root, 'test');
  const files = [];
  function walk(folder) {
    if (!fs.lstatSync(folder).isDirectory()) throw Error('Test directory must be a real directory: ' + folder);
    for (const entry of fs.readdirSync(folder, { withFileTypes: true })) {
      const file = path.join(folder, entry.name);
      // Fixtures are data and support helpers, never executable test entries.
      if (entry.name === 'fixtures' || entry.name === 'node_modules') continue;
      const stat = fs.lstatSync(file);
      if (stat.isSymbolicLink()) throw Error('Symbolic links are not allowed in test discovery: ' + file);
      if (stat.isDirectory()) walk(file);
      else if (TEST_FILE.test(entry.name)) {
        if (!stat.isFile()) throw Error('Test entry must be a regular file: ' + file);
        files.push(file);
      }
    }
  }
  walk(dir);
  files.sort();
  if (files.length === 0) throw Error('No test files discovered under test/');
  return files;
}

function runTests(root = ROOT, spawn = spawnSync) {
  const files = discoverTests(root);
  console.log('Discovered ' + files.length + ' test files (Node ' + process.versions.node + ')');
  // Explicit absolute filenames and no shell: spaces, glob metacharacters and
  // platform shell differences cannot change the discovered suite.
  // A launcher can itself be invoked from node:test. Inherited private
  // harness state makes a nested CLI silently skip execution with status 0.
  const env = { ...process.env };
  for (const name of Object.keys(env)) if (name.toUpperCase() === 'NODE_TEST_CONTEXT') delete env[name];
  const result = spawn(process.execPath, ['--test', ...files], {
    cwd: root, stdio: 'inherit', shell: false, env
  });
  if (result.error) throw result.error;
  if (result.signal || !Number.isInteger(result.status)) throw Error('Test runner terminated without an exit status: ' + (result.signal || 'unknown'));
  return result.status;
}

if (require.main === module) {
  try {
    if (process.argv.length !== 2) throw Error('Unexpected arguments: run the complete suite with npm test');
    process.exitCode = runTests();
  } catch (error) {
    console.error('Test discovery/execution failed: ' + error.message);
    process.exitCode = 1;
  }
}
module.exports = { discoverTests, runTests, SUITE_COMMAND };
