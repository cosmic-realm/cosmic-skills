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
const baseline=require('./fixtures/security-expansion-baseline.json');
const topics={
  'security-architecture':5,'identity-access-security':6,
  'application-vulnerability-prevention':5,'data-protection-security':4,
  'appsec-testing':6,'security-operations':4
};
const byName=new Map(catalog.map(s=>[s.name,s]));
const expansion=Object.keys(topics).flatMap(t=>packs[t]);
const fixture=t=>{
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'cosmic-security-'));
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
test('Cybersecurity expansion retains baseline checksums and every existing pack member',()=>{
  assert.equal(Object.keys(baseline.skills).length,142);
  for(const [name,hash] of Object.entries(baseline.skills))assert.equal(byName.get(name)?.sha256,require('./fixtures/approved-checksum-migrations').expectedHash(name,hash),name);
  for(const [pack,members] of Object.entries(baseline.packs)){
    for(const name of members)assert.ok(packs[pack].includes(name),pack+': '+name);
    if(pack!=='security'&&pack!=='database'&&pack!=='ai-engineering'&&pack!=='vibe-coding')assert.deepEqual(packs[pack],members,pack);
  }
});
test('six security topics partition the 30 new skills and full security includes legacy five',()=>{
  assert.equal(expansion.length,30);
  assert.equal(new Set(expansion).size,30);
  for(const [pack,count] of Object.entries(topics)){
    assert.equal(packs[pack].length,count,pack);
    for(const name of packs[pack]){
      const s=byName.get(name);
      assert.ok(!(name in baseline.skills),name);
      assert.equal(s.domain,'security',name);
      assert.equal(s.pack,pack,name);
      assert.equal(s.source,'original',name);
    }
  }
  const domain=catalog.filter(s=>s.domain==='security'&&!newSkills.includes(s.name)).map(s=>s.name);
  assert.deepEqual([...packs.security].sort(),[...baseline.packs.security,...expansion].sort());
  assert.deepEqual([...packs.security].sort(),domain.sort());
});
test('security routing fixtures match positive examples and valid adjacent skill names',()=>{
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
test('security guardrails explicitly require scope and synthetic/read-only verification',()=>{
  for(const name of expansion){
    const content=fs.readFileSync(path.join(root,byName.get(name).path,'SKILL.md'),'utf8');
    const section=content.split('## Guardrails\n')[1].split('## Context budget')[0];
    assert.match(section,/authorization and environment before testing/,name);
    assert.match(section,/read-only inspection and isolated synthetic fixtures/,name);
    assert.match(section,/Report blocked or unexecuted checks explicitly/,name);
  }
  const guardFor=name=>fs.readFileSync(path.join(root,byName.get(name).path,'SKILL.md'),'utf8').split('## Guardrails\n')[1].split('## Context budget')[0];
  assert.match(guardFor('dast-engineering'),/Do not scan third-party or production systems/);
  assert.match(guardFor('secret-scanning-engineering'),/Never disclose, test, validate against a provider, reuse or transmit a discovered secret/);
  assert.match(guardFor('security-fuzzing'),/Do not fuzz real external services/);
  assert.match(guardFor('security-incident-response'),/without explicit authorization/);
});
test('security dry-run has no side effects and full pack install preserves bytes',t=>{
  const dir=fixture(t);
  assert.match(install(dir,'--pack','security','--dry-run'),/would add threat-modeling/);
  assert.deepEqual(fs.readdirSync(dir),[]);
  install(dir,'--pack','security');
  assert.deepEqual(installed(dir),[...actualPacks['security']].sort());
  for(const n of actualPacks['security']){
    const source=path.join(root,byName.get(n).path,'SKILL.md');
    const target=path.join(dir,'.agents/skills',n,'SKILL.md');
    assert.deepEqual(fs.readFileSync(source),fs.readFileSync(target),n);
  }
});
test('combining security and distinct DevSecOps topics installs only selected skills',t=>{
  const dir=fixture(t);
  install(dir,'--pack','appsec-testing,devsecops-engineering','--skill','secret-scanning-engineering');
  assert.deepEqual(installed(dir),['secret-scanning-engineering']);
  install(dir,'--pack','appsec-testing,devsecops-engineering');
  assert.deepEqual(installed(dir),[...new Set([...packs['appsec-testing'],...packs['devsecops-engineering']])].sort());
});
test('customized legacy security skill survives expanded pack install and uninstall',t=>{
  const dir=fixture(t);
  install(dir,'--skill','application-security');
  const file=path.join(dir,'.agents/skills/application-security/SKILL.md');
  fs.appendFileSync(file,'\nLocal customization\n');
  assert.match(install(dir,'--pack','security'),/skip\s+application-security/);
  assert.deepEqual(installed(dir),[...actualPacks['security']].sort());
  install(dir,'--pack','security','--uninstall','--confirm-shared-removal');
  assert.deepEqual(installed(dir),['application-security']);
  assert.match(fs.readFileSync(file,'utf8'),/Local customization/);
});
