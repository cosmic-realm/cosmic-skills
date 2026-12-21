'use strict';
const assert=require('node:assert/strict'),crypto=require('node:crypto'),fs=require('node:fs'),path=require('node:path'),util=require('node:util');
const fixtures=require('./fixtures.json'),{references}=require('./verifiers');
const catalog=require('../../registry/skills.json').skills;
const {loadCases,validate:validateRouting}=require('../lib/dataset');
const {safePath,stat}=require('../../bin/integrity');
const digest=x=>crypto.createHash('sha256').update(JSON.stringify(x)).digest('hex');
const verifierSha256=crypto.createHash('sha256').update(fs.readFileSync(path.join(__dirname,'verifiers.js'))).digest('hex');
const sha=/^[a-f0-9]{64}$/;
const byId=new Map(fixtures.map(f=>[f.id,f]));
function fixture(id){const f=byId.get(id);assert.ok(f,'unknown benchmark');return f;}
function validate(){
 assert.equal(fixtures.length,24);assert.equal(byId.size,24);
 assert.deepEqual(Object.keys(references).sort(),[...byId.keys()].sort());
 const domains=new Set(catalog.map(s=>s.domain)),covered=new Set();
 for(const f of fixtures){
  assert.match(f.id,/^[a-z0-9-]+$/);assert.equal(f.status,'synthetic-draft');assert.equal(f.split,'public-development');
  assert.ok(typeof f.prompt==='string'&&f.prompt.length>30&&f.input&&f.author&&typeof f.critical==='boolean');
  assert.ok(domains.has(f.domain));covered.add(f.domain);
  assert.ok(f.skills.length&&f.skills.every(n=>catalog.some(s=>s.name===n&&s.domain===f.domain)));
  const expected=references[f.id](structuredClone(f.input));
  assert.ok(expected&&Object.keys(expected).length);assert.equal(digest(expected),digest(references[f.id](structuredClone(f.input))));
 }
 assert.equal(covered.size,domains.size);
 const routing=validateRouting();
 return {fixtures:24,domains:covered.size,skillsMapped:catalog.length,fixtureSkills:new Set(fixtures.flatMap(f=>f.skills)).size,routing,independentlyReviewed:0,liveRuns:0,fixtureDigest:digest(fixtures),verifierSha256,status:'draft-public-scenarios'};
}
function score(id,artifact){
 const f=fixture(id),expected=references[id](structuredClone(f.input));
 const pass=util.isDeepStrictEqual(artifact,expected);
 return {id,fixtureDigest:digest(f),verifierSha256,artifactDigest:digest(artifact),passed:pass,criticalFailure:f.critical&&!pass,status:pass?'pass':'fail',evidence:'deterministic-synthetic-artifact'};
}
function scoreFile(id,workspace,file){
 const base=fs.realpathSync(workspace);
 assert.ok(typeof file==='string'&&!path.isAbsolute(file)&&file.split(/[\\/]/).every(x=>x&&x!=='.'&&x!=='..'),'unsafe artifact path');
 const target=safePath(base,path.resolve(base,file)),s=stat(target);
 assert.ok(s?.isFile()&&s.size<=1024*1024,'artifact not regular or exceeds limit');
 const bytes=fs.readFileSync(target);return score(id,JSON.parse(bytes.toString('utf8')));
}
function inventory(){
 const cases=loadCases(),old=require('../datasets/outcomes.json');
 return catalog.map(s=>({skill:s.name,domain:s.domain,sourceSha256:s.sha256,routingCases:cases.filter(c=>c.focus===s.name).length,legacyOutcomes:old.filter(c=>c.skill===s.name).map(c=>c.id),benchmarkFixtures:fixtures.filter(f=>f.skills.includes(s.name)).map(f=>f.id),rating:'unverified',score:null}));
}
function leakageAudit(){
 const groups=new Map(),cases=loadCases();
 for(const c of cases){const key=c.prompt.toLowerCase().replace(/\s+/g,' ').trim();const group=groups.get(key)||[];group.push({id:c.id,split:c.split});groups.set(key,group);}
 return {publicHeldOut:true,duplicatePromptGroups:[...groups.values()].filter(a=>a.length>1),crossSplitDuplicates:[...groups.values()].filter(a=>new Set(a.map(x=>x.split)).size>1),semanticLeakage:'not independently assessed',blindSet:'not created'};
}
module.exports={fixtures,fixture,validate,score,scoreFile,inventory,leakageAudit,digest,sha,verifierSha256};
