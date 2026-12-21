'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const {spawnSync} = require('node:child_process');
const root = path.resolve(__dirname,'..');
const catalog = require('../registry/skills.json').skills;
const actualPacks=require('../packs/packs.json');
const {newSkills}=require('../governance/foundation-migration');
const packs=Object.fromEntries(Object.entries(actualPacks).map(([k,v])=>[k,v.filter(n=>!newSkills.includes(n))]));
const cases = require('../evals/routing-cases.json').cases;
const baseline = require('./fixtures/devops-expansion-baseline.json');
const topics = {
  'infrastructure-engineering':6, 'cloud-engineering':4,
  'ci-cd-engineering':4, 'platform-engineering':3,
  'kubernetes-engineering':5, 'devsecops-engineering':4, 'sre-engineering':8
};
const byName = new Map(catalog.map(s => [s.name,s]));
const expansion = [...new Set(Object.keys(topics).flatMap(t => packs[t]))];
const fixture = t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(),'cosmic-devops-'));
  t.after(() => fs.rmSync(dir,{recursive:true,force:true}));
  return dir;
};
function install(dir,...flags) {
  const r=spawnSync(process.execPath,[path.join(root,'bin/install.js'),'--tool','codex','--dir',dir,...flags],{encoding:'utf8'});
  assert.equal(r.status,0,r.stderr);
  return r.stdout;
}
function installed(dir) {
  return fs.readdirSync(path.join(dir,'.agents/skills'),{withFileTypes:true}).filter(e=>e.isDirectory()).map(e=>e.name).sort();
}
test('DevOps expansion preserves baseline checksums and existing pack members', () => {
  assert.equal(Object.keys(baseline.skills).length,112);
  for(const [name,hash] of Object.entries(baseline.skills))
    assert.equal(byName.get(name)?.sha256,require('./fixtures/approved-checksum-migrations').expectedHash(name,hash),name);
  for(const [pack,members] of Object.entries(baseline.packs))
    for(const name of members) assert.ok(packs[pack].includes(name),pack+': '+name);
  assert.deepEqual(packs.reliability,baseline.packs.reliability);
});
test('seven topic packs cover 30 new DevOps skills with documented intentional overlaps', () => {
  assert.equal(expansion.length,30);
  for(const [pack,count] of Object.entries(topics)) {
    assert.equal(packs[pack].length,count,pack);
    assert.equal(new Set(packs[pack]).size,count,pack);
  }
  assert.equal(expansion.filter(n=>n in baseline.skills).length,0);
  for(const n of expansion) {
    const skill=byName.get(n);
    assert.equal(skill.domain,'devops',n);
    assert.equal(skill.source,'original',n);
    assert.ok(packs[skill.pack].includes(n));
    assert.ok(packs.devops.includes(n));
  }
  assert.deepEqual([...new Set([...baseline.packs.devops,...expansion])].sort(),[...packs.devops].sort());
});
test('DevOps routing examples match fixtures and adjacent skill names', () => {
  for(const n of expansion) {
    const content=fs.readFileSync(path.join(root,byName.get(n).path,'SKILL.md'),'utf8');
    const matches=cases.filter(c=>c.skill===n);
    assert.equal(matches.length,1,n);
    assert.equal(matches[0].positive.length,2,n);
    assert.equal(matches[0].negative.length,2,n);
    for(const p of matches[0].positive) assert.ok(content.includes('"'+p+'"'),n);
    const routes=[...content.matchAll(/^- Route "([^"]+)" to `([a-z0-9-]+)`\.$/gm)];
    assert.deepEqual(routes.map(r=>r[1]),matches[0].negative,n);
    for(const [,,target] of routes) assert.ok(n!==target&&byName.has(target),n+' -> '+target);
    assert.ok((content.match(/^- https:\/\//gm)||[]).length>=2,n);
  }
});
test('DevOps pack dry run and full install preserve bytes and include legacy profiling',t=>{
  const dir=fixture(t);
  assert.match(install(dir,'--pack','devops','--dry-run'),/would add terraform-opentofu/);
  assert.deepEqual(fs.readdirSync(dir),[]);
  install(dir,'--pack','devops');
  assert.deepEqual(installed(dir),[...packs.devops].sort());
  for(const n of packs.devops) {
    const original=path.join(root,byName.get(n).path,'SKILL.md');
    const target=path.join(dir,'.agents/skills',n,'SKILL.md');
    assert.deepEqual(fs.readFileSync(target),fs.readFileSync(original),n);
  }
});
test('combining overlapping topic packs deduplicates and supports skill filtering',t=>{
  const dir=fixture(t);
  install(dir,'--pack','infrastructure-engineering,cloud-engineering','--skill','terraform-opentofu');
  assert.deepEqual(installed(dir),['terraform-opentofu']);
  install(dir,'--pack','infrastructure-engineering,cloud-engineering');
  assert.deepEqual(installed(dir),[...new Set([...packs['infrastructure-engineering'],...packs['cloud-engineering']])].sort());
});
test('legacy reliability pack and a customized skill survive DevOps install and uninstall',t=>{
  const dir=fixture(t);
  install(dir,'--pack','reliability');
  assert.deepEqual(installed(dir),[...packs.reliability].sort());
  const file=path.join(dir,'.agents/skills/sre-incident-response/SKILL.md');
  fs.appendFileSync(file,'\nLocal customization\n');
  assert.match(install(dir,'--pack','devops'),/skip\s+sre-incident-response/);
  assert.deepEqual(installed(dir),[...packs.devops].sort());
  install(dir,'--pack','devops','--uninstall','--confirm-shared-removal');
  assert.deepEqual(installed(dir),['sre-incident-response']);
  assert.match(fs.readFileSync(file,'utf8'),/Local customization/);
});
