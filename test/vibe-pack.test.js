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
const baseline=require('./fixtures/vibe-expansion-baseline.json');
const topics={
  'specification-planning-engineering':5,'coding-agent-workspace':5,
  'ai-assisted-implementation':5,'ai-code-verification':5,
  'coding-agent-evaluation':4
};
const byName=new Map(catalog.map(s=>[s.name,s]));
const expansion=Object.keys(topics).flatMap(t=>packs[t]);
const fixture=t=>{
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'cosmic-vibe-'));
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

test('Vibe expansion retains 248 baseline checksums and all unrelated and legacy pack memberships',()=>{
  assert.equal(Object.keys(baseline.skills).length,248);
  for(const [name,hash] of Object.entries(baseline.skills))assert.equal(byName.get(name)?.sha256,require('./fixtures/approved-checksum-migrations').expectedHash(name,hash),name);
  for(const [pack,members] of Object.entries(baseline.packs)){
    for(const name of members)assert.ok(packs[pack].includes(name),pack+': '+name);
    if(pack!=='vibe-coding')assert.deepEqual(packs[pack],members,pack);
  }
});
test('five Vibe topic packs partition the 24 additions and aggregate includes 27 skills',()=>{
  assert.equal(expansion.length,24);
  assert.equal(new Set(expansion).size,24);
  for(const [pack,count] of Object.entries(topics)){
    assert.equal(packs[pack].length,count,pack);
    for(const name of packs[pack]){
      const s=byName.get(name);
      assert.ok(!(name in baseline.skills),name);
      assert.equal(s.domain,'vibe-coding',name);
      assert.equal(s.pack,pack,name);
      assert.equal(s.source,'original',name);
    }
  }
  assert.equal(baseline.packs['vibe-coding'].length,3);
  assert.deepEqual(packs.vibe,baseline.packs.vibe);
  assert.deepEqual([...packs['vibe-coding']].sort(),[...baseline.packs['vibe-coding'],...expansion].sort());
  assert.deepEqual([...packs['vibe-coding']].sort(),catalog.filter(s=>s.domain==='vibe-coding'&&!newSkills.includes(s.name)).map(s=>s.name).sort());
  assert.equal(packs['vibe-coding'].length,27);
});
test('Vibe routing fixtures match positive examples and valid adjacent skill names',()=>{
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

test('Vibe guardrails require authorized isolated verification and explicit limitations',()=>{
  const guardFor=name=>fs.readFileSync(path.join(root,byName.get(name).path,'SKILL.md'),'utf8').split('## Guardrails\n')[1].split('## Context budget')[0];
  for(const name of expansion){
    const g=guardFor(name);
    assert.match(g,/scope, environment and authorization before testing or changing state/,name);
    assert.match(g,/read-only inspection and isolated synthetic fixtures/,name);
    assert.match(g,/Report blocked or unexecuted checks explicitly/,name);
  }
  assert.match(guardFor('git-worktree-engineering'),/Never force-remove worktrees/);
  assert.match(guardFor('ai-dependency-api-verification'),/Never install a hallucinated/);
  assert.match(guardFor('ai-test-integrity-review'),/Never alter tests to manufacture a pass/);
  assert.match(guardFor('ai-assisted-pr-delivery'),/merge without authorization/);
  assert.match(guardFor('skill-routing-evaluation'),/structural checks as behavioral accuracy/);
});
test('Vibe dry-run has no side effects and aggregate install preserves bytes',t=>{
  const dir=fixture(t);
  assert.match(install(dir,'--pack','vibe-coding','--dry-run'),/would add repository-onboarding/);
  assert.deepEqual(fs.readdirSync(dir),[]);
  install(dir,'--pack','vibe-coding');
  assert.deepEqual(installed(dir),[...actualPacks['vibe-coding']].sort());
  for(const n of actualPacks['vibe-coding']){
    assert.deepEqual(fs.readFileSync(path.join(root,byName.get(n).path,'SKILL.md')),fs.readFileSync(path.join(dir,'.agents/skills',n,'SKILL.md')),n);
  }
});
test('Vibe aggregate and overlapping topic deduplicate and honor skill filter',t=>{
  const dir=fixture(t);
  install(dir,'--pack','vibe-coding,coding-agent-workspace','--skill','git-worktree-engineering');
  assert.deepEqual(installed(dir),['git-worktree-engineering']);
  install(dir,'--pack','vibe-coding,coding-agent-workspace');
  assert.deepEqual(installed(dir),[...actualPacks['vibe-coding']].sort());
});
test('customized legacy Vibe skill survives expanded pack install and uninstall',t=>{
  const dir=fixture(t);
  install(dir,'--skill','spec-driven-planning');
  const file=path.join(dir,'.agents/skills/spec-driven-planning/SKILL.md');
  fs.appendFileSync(file,'\nLocal customization\n');
  assert.match(install(dir,'--pack','vibe-coding'),/skip\s+spec-driven-planning/);
  assert.deepEqual(installed(dir),[...actualPacks['vibe-coding']].sort());
  install(dir,'--pack','vibe-coding','--uninstall','--confirm-shared-removal');
  assert.deepEqual(installed(dir),['spec-driven-planning']);
  assert.match(fs.readFileSync(file,'utf8'),/Local customization/);
});
