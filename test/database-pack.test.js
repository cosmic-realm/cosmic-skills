'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const os=require('node:os');
const {spawnSync}=require('node:child_process');
const root=path.resolve(__dirname,'..');
const catalog=require('../registry/skills.json').skills;
const actualPacks=require('../packs/packs.json');
const {newSkills}=require('../governance/foundation-migration');
const packs=Object.fromEntries(Object.entries(actualPacks).map(([k,v])=>[k,v.filter(n=>!newSkills.includes(n))]));
const cases=require('../evals/routing-cases.json').cases;
const baseline=require('./fixtures/database-expansion-baseline.json');
const topics={
  'relational-database-engineering':8,'nosql-search-engineering':6,
  'database-reliability-engineering':7,'data-pipeline-engineering':9,
  'analytics-data-platform':6
};
const byName=new Map(catalog.map(s=>[s.name,s]));
const expansion=Object.keys(topics).flatMap(t=>packs[t]);
const fixture=t=>{
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'cosmic-database-'));
  t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
  return dir;
};
function install(dir,...flags){
  const r=spawnSync(process.execPath,[path.join(root,'bin/install.js'),'--tool','codex','--dir',dir,...flags],{encoding:'utf8'});
  assert.equal(r.status,0,r.stderr);return r.stdout;
}
function installed(dir){
  return fs.readdirSync(path.join(dir,'.agents/skills'),{withFileTypes:true}).filter(e=>e.isDirectory()).map(e=>e.name).sort();
}
test('Database expansion retains all 172 baseline checksums and other pack memberships',()=>{
  assert.equal(Object.keys(baseline.skills).length,172);
  for(const [name,hash] of Object.entries(baseline.skills))assert.equal(byName.get(name)?.sha256,require('./fixtures/approved-checksum-migrations').expectedHash(name,hash),name);
  for(const [pack,members] of Object.entries(baseline.packs)){
    for(const name of members)assert.ok(packs[pack].includes(name),pack+': '+name);
    if(pack!=='database'&&pack!=='ai-engineering'&&pack!=='vibe-coding')assert.deepEqual(packs[pack],members,pack);
  }
});
test('five database topics partition the 36 new skills; aggregate includes 15 pipeline and analytics skills',()=>{
  assert.equal(expansion.length,36);
  assert.equal(new Set(expansion).size,36);
  for(const [pack,count] of Object.entries(topics)){
    assert.equal(packs[pack].length,count,pack);
    for(const name of packs[pack]){
      const s=byName.get(name);
      assert.ok(!(name in baseline.skills),name);
      assert.equal(s.domain,'database',name);
      assert.equal(s.pack,pack,name);
      assert.equal(s.source,'original',name);
    }
  }
  const domain=catalog.filter(s=>s.domain==='database'&&!newSkills.includes(s.name)).map(s=>s.name);
  assert.deepEqual([...packs.database].sort(),[...baseline.packs.database,...expansion].sort());
  assert.deepEqual([...packs.database].sort(),domain.sort());
  assert.equal(packs.database.length,40);
  assert.equal(packs['data-engineering'].length,15);
  assert.deepEqual([...packs['data-engineering']].sort(),[...packs['data-pipeline-engineering'],...packs['analytics-data-platform']].sort());
});
test('database routing fixtures match positive examples and valid adjacent skill names',()=>{
  for(const name of expansion){
    const content=fs.readFileSync(path.join(root,byName.get(name).path,'SKILL.md'),'utf8');
    const matches=cases.filter(c=>c.skill===name);
    assert.equal(matches.length,1,name);
    assert.equal(matches[0].positive.length,2,name);
    assert.equal(matches[0].negative.length,2,name);
    for(const p of matches[0].positive)assert.ok(content.includes('"'+p+'"'),name);
    const routes=[...content.matchAll(/^- Route "([^"]+)" to `([a-z0-9-]+)`\.$/gm)];
    assert.deepEqual(routes.map(r=>r[1]),matches[0].negative,name);
    for(const [,,target] of routes)assert.ok(name!==target&&byName.has(target),name+' -> '+target);
    assert.ok((content.match(/^- https:\/\//gm)||[]).length>=2,name);
  }
});
test('database guardrails explicitly require scope and synthetic/read-only verification',()=>{
  for(const name of expansion){
    const content=fs.readFileSync(path.join(root,byName.get(name).path,'SKILL.md'),'utf8');
    const section=content.split('## Guardrails\n')[1].split('## Context budget')[0];
    assert.match(section,/environment, ownership and authorization before testing or changing state/,name);
    assert.match(section,/read-only inspection and isolated synthetic fixtures/,name);
    assert.match(section,/Report blocked or unexecuted checks explicitly/,name);
  }
  const guardFor=name=>fs.readFileSync(path.join(root,byName.get(name).path,'SKILL.md'),'utf8').split('## Guardrails\n')[1].split('## Context budget')[0];
  assert.match(guardFor('postgresql-query-optimization'),/EXPLAIN ANALYZE executes statements/);
  assert.match(guardFor('database-backup-recovery'),/Never restore over live data/);
  assert.match(guardFor('database-sharding'),/Never reshard production/);
  assert.match(guardFor('stream-processing'),/Never replay live topics/);
  assert.match(guardFor('vector-database-engineering'),/Never upload private embeddings/);
});
test('database dry-run has no side effects and full pack install preserves bytes',t=>{
  const dir=fixture(t);
  assert.match(install(dir,'--pack','database','--dry-run'),/would add relational-data-modeling/);
  assert.deepEqual(fs.readdirSync(dir),[]);
  install(dir,'--pack','database');
  assert.deepEqual(installed(dir),[...actualPacks['database']].sort());
  for(const n of actualPacks['database']){
    const source=path.join(root,byName.get(n).path,'SKILL.md');
    const target=path.join(dir,'.agents/skills',n,'SKILL.md');
    assert.deepEqual(fs.readFileSync(source),fs.readFileSync(target),n);
  }
});
test('combining overlapping data-engineering aggregate and pipeline pack deduplicates and filters',t=>{
  const dir=fixture(t);
  install(dir,'--pack','data-engineering,data-pipeline-engineering','--skill','change-data-capture');
  assert.deepEqual(installed(dir),['change-data-capture']);
  install(dir,'--pack','data-engineering,data-pipeline-engineering');
  assert.deepEqual(installed(dir),[...packs['data-engineering']].sort());
});
test('customized legacy database skill survives expanded pack install and uninstall',t=>{
  const dir=fixture(t);
  install(dir,'--skill','mysql-schema-design');
  const file=path.join(dir,'.agents/skills/mysql-schema-design/SKILL.md');
  fs.appendFileSync(file,'\nLocal customization\n');
  assert.match(install(dir,'--pack','database'),/skip\s+mysql-schema-design/);
  assert.deepEqual(installed(dir),[...actualPacks['database']].sort());
  install(dir,'--pack','database','--uninstall','--confirm-shared-removal');
  assert.deepEqual(installed(dir),['mysql-schema-design']);
  assert.match(fs.readFileSync(file,'utf8'),/Local customization/);
});
