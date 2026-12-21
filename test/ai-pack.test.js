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
const baseline=require('./fixtures/ai-expansion-baseline.json');
const topics={
  'llm-application-engineering':8,'advanced-rag-engineering':8,
  'agent-runtime-engineering':8,'ai-evaluation-engineering':6,
  'llmops-engineering':6,'ai-safety-governance':4
};
const byName=new Map(catalog.map(s=>[s.name,s]));
const expansion=Object.keys(topics).flatMap(t=>packs[t]);
const fixture=t=>{
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'cosmic-ai-'));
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

test('AI expansion retains 208 baseline checksums and all unrelated and legacy pack memberships',()=>{
  assert.equal(Object.keys(baseline.skills).length,208);
  for(const [name,hash] of Object.entries(baseline.skills))assert.equal(byName.get(name)?.sha256,require('./fixtures/approved-checksum-migrations').expectedHash(name,hash),name);
  for(const [pack,members] of Object.entries(baseline.packs)){
    for(const name of members)assert.ok(packs[pack].includes(name),pack+': '+name);
    if(pack!=='ai-engineering'&&pack!=='vibe-coding')assert.deepEqual(packs[pack],members,pack);
  }
});
test('six AI topic packs partition the 40 additions and aggregate includes 57 AI skills',()=>{
  assert.equal(expansion.length,40);
  assert.equal(new Set(expansion).size,40);
  for(const [pack,count] of Object.entries(topics)){
    assert.equal(packs[pack].length,count,pack);
    for(const name of packs[pack]){
      const s=byName.get(name);
      assert.ok(!(name in baseline.skills),name);
      assert.equal(s.domain,'ai-engineering',name);
      assert.equal(s.pack,pack,name);
      assert.equal(s.source,'original',name);
    }
  }
  assert.equal(baseline.packs['ai-engineering'].length,17);
  assert.deepEqual([...packs['ai-engineering']].sort(),[...baseline.packs['ai-engineering'],...expansion].sort());
  assert.deepEqual([...packs['ai-engineering']].sort(),catalog.filter(s=>s.domain==='ai-engineering'&&!newSkills.includes(s.name)).map(s=>s.name).sort());
  assert.equal(packs['ai-engineering'].length,57);
});
test('AI routing fixtures match positive examples and valid adjacent skill names',()=>{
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

test('AI guardrails require authorized isolated verification and explicit limitations',()=>{
  const guardFor=name=>fs.readFileSync(path.join(root,byName.get(name).path,'SKILL.md'),'utf8').split('## Guardrails\n')[1].split('## Context budget')[0];
  for(const name of expansion){
    const g=guardFor(name);
    assert.match(g,/scope, environment and authorization before testing or changing state/,name);
    assert.match(g,/read-only inspection and isolated synthetic fixtures/,name);
    assert.match(g,/Report blocked or unexecuted checks explicitly/,name);
  }
  assert.match(guardFor('computer-use-agent-engineering'),/Do not bypass login, CAPTCHA, access controls or user consent/);
  assert.match(guardFor('ai-red-team-testing'),/Never attack third-party systems/);
  assert.match(guardFor('agent-sandbox-engineering'),/Never execute untrusted code on a privileged host/);
  assert.match(guardFor('mcp-authorization-engineering'),/Never disclose tokens/);
  assert.match(guardFor('ai-privacy-engineering'),/never send private data to an unapproved provider/);
});
test('AI dry-run has no side effects and aggregate install preserves bytes',t=>{
  const dir=fixture(t);
  assert.match(install(dir,'--pack','ai-engineering','--dry-run'),/would add prompt-engineering/);
  assert.deepEqual(fs.readdirSync(dir),[]);
  install(dir,'--pack','ai-engineering');
  assert.deepEqual(installed(dir),[...actualPacks['ai-engineering']].sort());
  for(const n of actualPacks['ai-engineering']){
    assert.deepEqual(fs.readFileSync(path.join(root,byName.get(n).path,'SKILL.md')),fs.readFileSync(path.join(dir,'.agents/skills',n,'SKILL.md')),n);
  }
});
test('AI aggregate and overlapping topic deduplicate and honor skill filter',t=>{
  const dir=fixture(t);
  install(dir,'--pack','ai-engineering,advanced-rag-engineering','--skill','rag-chunking-engineering');
  assert.deepEqual(installed(dir),['rag-chunking-engineering']);
  install(dir,'--pack','ai-engineering,advanced-rag-engineering');
  assert.deepEqual(installed(dir),[...actualPacks['ai-engineering']].sort());
});
test('customized legacy agent skill survives expanded pack install and uninstall',t=>{
  const dir=fixture(t);
  install(dir,'--skill','agent-harness-engineering');
  const file=path.join(dir,'.agents/skills/agent-harness-engineering/SKILL.md');
  fs.appendFileSync(file,'\nLocal customization\n');
  assert.match(install(dir,'--pack','ai-engineering'),/skip\s+agent-harness-engineering/);
  assert.deepEqual(installed(dir),[...actualPacks['ai-engineering']].sort());
  install(dir,'--pack','ai-engineering','--uninstall','--confirm-shared-removal');
  assert.deepEqual(installed(dir),['agent-harness-engineering']);
  assert.match(fs.readFileSync(file,'utf8'),/Local customization/);
});
