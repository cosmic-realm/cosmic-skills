'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { spawnSync } = require('node:child_process');
const root = path.resolve(__dirname, '..');
const catalog = require('../registry/skills.json').skills;
const packs = require('../packs/packs.json');
const cases = require('../evals/routing-cases.json').cases;
const frontend = catalog.filter(s => s.domain === 'frontend');
const names = frontend.map(s => s.name);
const topics = ['frontend-core', 'frontend-production', 'frontend-advanced'];
function fixture(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cosmic-frontend-'));
  t.after(() => fs.rmSync(dir, {recursive:true, force:true}));
  return dir;
}
function install(dir, ...flags) {
  const r = spawnSync(process.execPath, [path.join(root, 'bin/install.js'), '--tool', 'codex', '--dir', dir, ...flags], {encoding:'utf8'});
  assert.equal(r.status, 0, r.stderr);
  return r.stdout;
}
function installed(dir) {
  return fs.readdirSync(path.join(dir, '.agents/skills'), {withFileTypes:true}).filter(e=>e.isDirectory()).map(e=>e.name).sort();
}

test('frontend topic packs partition the domain without duplicates or unrelated skills', () => {
  assert.ok(frontend.length >= 26);
  assert.deepEqual([...packs.frontend].sort(), [...names].sort());
  const union = topics.flatMap(p => packs[p]);
  assert.equal(new Set(union).size, union.length);
  assert.deepEqual(union.sort(), [...names].sort());
  for (const skill of frontend) assert.ok(packs[skill.pack].includes(skill.name));
});

test('frontend fixtures match skill examples and route to existing named skills', () => {
  const allNames = new Set(catalog.map(s => s.name));
  for (const skill of frontend) {
    const content = fs.readFileSync(path.join(root, skill.path, 'SKILL.md'), 'utf8');
    const fixture = cases.filter(c => c.skill === skill.name);
    assert.equal(fixture.length, 1, skill.name);
    const {positive, negative} = fixture[0];
    assert.ok(positive.length >= 2 && negative.length >= 2, skill.name);
    for (const p of positive) assert.ok(content.includes('"'+p+'"'), skill.name+' positive');
    const routes = [...content.matchAll(/^- Route "([^"]+)" to `([a-z0-9-]+)`\.$/gm)];
    assert.deepEqual(routes.map(r=>r[1]), negative, skill.name+' negative fixtures');
    for (const [, , target] of routes) assert.ok(target !== skill.name && allNames.has(target), skill.name+' route '+target);
    assert.ok((content.match(/^- https:\/\//gm)||[]).length >= 2, skill.name+' primary references');
  }
});

test('frontend pack dry run has no filesystem side effects; real install matches source', t => {
  const dir = fixture(t);
  const out = install(dir, '--pack', 'frontend', '--dry-run');
  assert.match(out, /would add react-engineering/);
  assert.deepEqual(fs.readdirSync(dir), []);
  install(dir, '--pack', 'frontend');
  assert.deepEqual(installed(dir), [...names].sort());
  for (const skill of frontend) {
    const file = path.join(dir, '.agents/skills', skill.name, 'SKILL.md');
    assert.deepEqual(fs.readFileSync(file), fs.readFileSync(path.join(root, skill.path, 'SKILL.md')));
  }
});

test('topic pack filters can be combined and intersected with a single skill', t => {
  const dir = fixture(t);
  install(dir, '--pack', 'frontend-core,frontend-production', '--skill', 'react-engineering');
  assert.deepEqual(installed(dir), ['react-engineering']);
  install(dir, '--pack', 'frontend-advanced');
  assert.deepEqual(installed(dir), ['react-engineering', ...packs['frontend-advanced']].sort());
});
