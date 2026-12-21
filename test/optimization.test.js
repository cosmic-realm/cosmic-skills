'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const {skills}=require('../registry/skills.json'),record=require('../registry/optimization-migration.json');
const {expectedFileHash,expectedSkillHash}=require('../governance/foundation-migration');
const {shortlist}=require('../context/planner'),{sum}=require('../context/measurement'),context=require('../registry/context.json');
const root=path.resolve(__dirname,'..'),sha=b=>crypto.createHash('sha256').update(b).digest('hex');
test('optimization migration maps exactly 108 skills without weakening unrelated hashes',()=>{
 assert.equal(record.baseCommit,'c014291caf193fd1b6cfbf90236d8592e3127744');
 assert.equal(skills.length,284);assert.equal(Object.keys(record.skillHashes).length,108);
 for(const [n,r] of Object.entries(record.skillHashes)){
  assert.notEqual(r.from,r.to);assert.equal(skills.find(s=>s.name===n).sha256,expectedSkillHash(n,r.to));
  assert.equal(expectedSkillHash(n,r.from),expectedSkillHash(n,r.to));assert.equal(expectedSkillHash(n,'0'.repeat(64)),'0'.repeat(64));
 }
 for(const [p,r] of Object.entries(record.files)){
  assert.notEqual(r.from,r.to);assert.equal(sha(fs.readFileSync(path.join(root,p))),expectedFileHash(p,r.to),p);
  assert.equal(expectedFileHash(p,r.from),expectedFileHash(p,r.to));assert.equal(expectedFileHash(p,'0'.repeat(64)),'0'.repeat(64));
 }
 assert.equal(sum(context.skills,'document').estimatedTokens,117289);
 assert.equal(sum(context.skills,'metadata').estimatedTokens,7843);
});
test('exact exclusion deprioritization remains advisory and does not hide explicit selections',()=>{
 const prompt='The task is standalone SQL performance tuning';
 const all=shortlist(prompt,{limit:284}),item=all.candidates.find(c=>c.skill==='spring-data-jpa');
 assert.ok(item?.exclusionMatch);
 assert.ok(all.candidates.findIndex(c=>c.skill==='spring-data-jpa')>0);
 const explicit=shortlist(prompt,{limit:1,include:['spring-data-jpa']});
 assert.equal(explicit.candidates[0].skill,'spring-data-jpa');
 assert.equal(explicit.candidates[0].exclusionMatch,true);
 assert.equal(explicit.automaticActivation,false);assert.equal(explicit.ambiguous,true);
});
