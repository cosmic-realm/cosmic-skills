'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const {spawnSync} = require('node:child_process');
const root = path.resolve(__dirname, '..');
const catalog = require('../registry/skills.json').skills;
const packs = require('../packs/packs.json');
const cases = require('../evals/routing-cases.json').cases;
const qa = catalog.filter(s => s.domain === 'qa');
const legacy = ['tdd', 'testing-testcontainers'];
const topics = ['qa-foundation', 'qa-automation', 'qa-api-data', 'qa-advanced'];
const newQa = qa.filter(s => !legacy.includes(s.name));
function fixture(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cosmic-qa-'));
  t.after(() => fs.rmSync(dir, {recursive:true, force:true}));
  return dir;
}
function install(dir, ...flags) {
  const r = spawnSync(process.execPath, [path.join(root, 'bin/install.js'), '--tool', 'codex', '--dir', dir, ...flags], {encoding:'utf8'});
  assert.equal(r.status, 0, r.stderr);
  return r.stdout;
}
function installed(dir) {
  return fs.readdirSync(path.join(dir,'.agents/skills'),{withFileTypes:true}).filter(e=>e.isDirectory()).map(e=>e.name).sort();
}
test('QA domain includes the original testing pack and non-overlapping topic packs', () => {
  assert.ok(newQa.length >= 28);
  assert.deepEqual([...packs.testing].sort(), [...legacy].sort());
  assert.deepEqual([...packs.qa].sort(), qa.map(s=>s.name).sort());
  const union = topics.flatMap(p=>packs[p]);
  assert.equal(union.length, new Set(union).size);
  assert.deepEqual(union.sort(), newQa.map(s=>s.name).sort());
  for(const s of newQa) assert.ok(packs[s.pack].includes(s.name));
});
test('QA routing prompts match skill examples and all referenced sibling skills exist', () => {
  const allNames = new Set(catalog.map(s=>s.name));
  for(const s of newQa) {
    const content=fs.readFileSync(path.join(root,s.path,'SKILL.md'),'utf8');
    const fixture=cases.filter(c=>c.skill===s.name);
    assert.equal(fixture.length,1,s.name);
    const {positive,negative}=fixture[0];
    assert.ok(positive.length>=2&&negative.length>=2,s.name);
    for(const p of positive) assert.ok(content.includes('"'+p+'"'),s.name+' positive');
    const routes=[...content.matchAll(/^- Route "([^"]+)" to `([a-z0-9-]+)`\.$/gm)];
    assert.deepEqual(routes.map(r=>r[1]),negative,s.name+' negative');
    for(const [,,target] of routes) assert.ok(target!==s.name&&allNames.has(target),s.name+' route '+target);
    assert.ok((content.match(/^- https:\/\//gm)||[]).length>=2,s.name+' references');
  }
});
test('QA installer dry run writes nothing; full domain installs identical files only', t => {
  const dir=fixture(t);
  const out=install(dir,'--pack','qa','--dry-run');
  assert.match(out,/would add qa-test-strategy/);
  assert.deepEqual(fs.readdirSync(dir),[]);
  install(dir,'--pack','qa');
  assert.deepEqual(installed(dir),qa.map(s=>s.name).sort());
  for(const s of qa) {
    const f=path.join(dir,'.agents/skills',s.name,'SKILL.md');
    assert.deepEqual(fs.readFileSync(f),fs.readFileSync(path.join(root,s.path,'SKILL.md')));
  }
});
test('QA topic packs can combine and filter to one skill', t => {
  const dir=fixture(t);
  install(dir,'--pack','qa-foundation,qa-automation','--skill','playwright-testing');
  assert.deepEqual(installed(dir),['playwright-testing']);
  install(dir,'--pack','qa-api-data,qa-advanced');
  assert.deepEqual(installed(dir),['playwright-testing',...packs['qa-api-data'],...packs['qa-advanced']].sort());
});
test('legacy QA install and user-edited skills survive full pack install and managed uninstall', t => {
  const dir=fixture(t);
  install(dir,'--pack','testing');
  assert.deepEqual(installed(dir),[...legacy].sort());
  const file=path.join(dir,'.agents/skills/tdd/SKILL.md');
  fs.appendFileSync(file,'\nLocal customization\n');
  const out=install(dir,'--pack','qa');
  assert.match(out,/skip\s+tdd/);
  assert.match(fs.readFileSync(file,'utf8'),/Local customization/);
  assert.deepEqual(installed(dir),qa.map(s=>s.name).sort());
  install(dir,'--pack','qa','--uninstall','--confirm-shared-removal');
  assert.deepEqual(installed(dir),['tdd']);
  assert.match(fs.readFileSync(file,'utf8'),/Local customization/);
});
