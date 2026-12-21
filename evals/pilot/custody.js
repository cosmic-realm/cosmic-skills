'use strict';
const {assert,exact,handle,id,sha,hash,past,date,read}=require('./common');
const catalog=require('../../registry/skills.json').skills,byName=new Map(catalog.map(s=>[s.name,s]));
const slots=require('./private-slots.json');
const domains=[...new Set(catalog.map(s=>s.domain))].sort();
const catalogSha256=hash(catalog.map(s=>[s.name,s.sha256]));
function validateSlots(s=slots){
 exact(s,['schemaVersion','state','slots']);assert.equal(s.schemaVersion,1);assert.equal(s.state,'not-created');
 assert.equal(s.slots.length,24);const seen=new Set(),counts={};
 for(const r of s.slots){exact(r,['slot','domain','risk','state']);assert.ok(id(r.slot)&&domains.includes(r.domain)&&!seen.has(r.slot));seen.add(r.slot);assert.equal(r.state,'unassigned');assert.ok(['critical','standard'].includes(r.risk));counts[r.domain]=(counts[r.domain]||0)+1;}
 assert.ok(domains.every(d=>counts[d]>=2));assert.deepEqual(domains.filter(d=>counts[d]===3),['ai-engineering','backend','devops','security']);
 assert.ok(s.slots.filter(r=>r.risk==='critical').length>=4);
 return {reservedSlots:24,independentlyAuthored:0,privateManifestCreated:false};
}
// A private manifest is commitments only, not prompt/solution files. Salt/contents and
// actual access-control verification stay with a separate custodian outside this repo.
function validateManifest(m,asOf){
 exact(m,['schemaVersion','kind','datasetId','frozenOn','custodian','catalogSha256','tasks']);
 assert.equal(m.schemaVersion,1);assert.ok(['private-commitments','synthetic-rehearsal','public-canary'].includes(m.kind)&&id(m.datasetId)&&handle(m.custodian));
 past(m.frozenOn,asOf);assert.equal(m.catalogSha256,catalogSha256);
 assert.ok(Array.isArray(m.tasks)&&m.tasks.length===(m.kind==='public-canary'?4:24));
 const seen=new Set(),families=new Set(),commitments=new Set(),usedSlots=new Set();
 for(const t of m.tasks){
  exact(t,['id','slot','domain','familyCommitment','taskCommitment','verifierCommitment','oracleCommitment','author','skills','critical']);
  assert.ok(id(t.id)&&!seen.has(t.id)&&handle(t.author)&&t.author!==m.custodian&&domains.includes(t.domain)&&typeof t.critical==='boolean','invalid task or custodian conflict');seen.add(t.id);
  assert.ok(id(t.slot)&&!usedSlots.has(t.slot),'duplicate slot');usedSlots.add(t.slot);
  assert.ok(sha(t.familyCommitment)&&!families.has(t.familyCommitment),'duplicate family commitment');families.add(t.familyCommitment);
  for(const h of [t.taskCommitment,t.verifierCommitment,t.oracleCommitment]){assert.ok(sha(h)&&!commitments.has(h),'duplicate or invalid content commitment');commitments.add(h);}
  assert.ok(Array.isArray(t.skills)&&t.skills.length>0&&t.skills.length<=8&&new Set(t.skills).size===t.skills.length&&t.skills.every(n=>byName.has(n)&&byName.get(n).domain===t.domain),'unknown or cross-domain skill');
  if(m.kind==='private-commitments'){
   const slot=slots.slots.find(s=>s.slot===t.slot);assert.ok(slot&&slot.domain===t.domain&&(slot.risk!=='critical'||t.critical),'private slot mismatch');
  }
 }
 return {datasetSha256:hash(m),kind:m.kind,tasks:m.tasks.length,privacyVerified:false,independentlyAuthored:false,contaminationCleared:false};
}
function overlap(manifests,asOf){
 assert.ok(Array.isArray(manifests)&&manifests.length>=2&&manifests.length<=10);
 const seen=new Map(),collisions=[];
 for(const m of manifests){validateManifest(m,asOf);for(const t of m.tasks)for(const h of [t.familyCommitment,t.taskCommitment,t.verifierCommitment,t.oracleCommitment]){if(seen.has(h))collisions.push({commitment:h,first:seen.get(h),second:m.datasetId});else seen.set(h,m.datasetId);}}
 return {exactCommitmentCollisions:collisions,semanticLeakageChecked:false,privacyVerified:false};
}
function reviewSubject(m,t){return hash({datasetSha256:hash(m),task:t,catalogSha256});}
module.exports={validateSlots,validateManifest,overlap,reviewSubject,catalogSha256,slots};
