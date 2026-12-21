'use strict';
const assert=require('node:assert/strict');
const {validateCatalog,verifySource}=require('../bin/integrity');
const {root,read,readBytes,date,today,addDays,past,exact,bounded,handle,https,DIGEST,objectDigest}=require('./common');
const RISK=Object.freeze({critical:30,high:90,standard:180});
const critical=/auth|security|secret|credential|cryptograph|tenant|incident|privacy|guardrail|sandbox|injection|authorization|permission|disaster|backup|migration|billing|entitlement|supply-chain|payment/;
function riskFor(skill){
 return skill.domain==='security'||critical.test(skill.name)?'critical':['ai-engineering','devops','frontend','database','vibe-coding'].includes(skill.domain)?'high':'standard';
}
function references(bytes){
 const urls=[...new Set(bytes.toString('utf8').match(/https:\/\/[^\s<>`\)\]"']+/g)||[])].sort();
 urls.forEach(https);return urls;
}
function evidence(record,asOf,source=false){
 exact(record,source?['reviewer','date','subjectSha256','evidence','version']:['reviewer','date','subjectSha256','evidence','decision']);
 assert.ok(handle(record.reviewer)&&bounded(record.evidence)&&DIGEST.test(record.subjectSha256),'invalid review evidence');
 past(record.date,asOf);
 if(source)assert.ok(bounded(record.version,120),'source version/scope required');
 else assert.ok(['accept','changes-required'].includes(record.decision),'invalid review decision');
}
function assess(record,expected,risk,asOf){
 if(record===null)return {state:'unverified',nextReview:null};
 const nextReview=addDays(record.date,RISK[risk]);
 return {state:record.subjectSha256!==expected?'stale-content':record.decision==='changes-required'?'changes-required':date(asOf)>=date(nextReview)?'overdue':'operator-attested',nextReview};
}
function inventory({base=root,asOf=today(),registry=read('registry/lifecycle.json',base),catalog=read('registry/skills.json',base).skills,verify=true}={}){
 date(asOf);exact(registry,['schemaVersion','skills']);assert.equal(registry.schemaVersion,1);
 validateCatalog(catalog);
 assert.ok(Array.isArray(registry.skills)&&registry.skills.length===catalog.length,'lifecycle coverage mismatch');
 const byName=new Map(catalog.map(s=>[s.name,s])),seen=new Set();
 return registry.skills.map(r=>{
  exact(r,['skill','sourceSha256','risk','owner','status','review','sourceReview','references','deprecation']);
  const s=byName.get(r.skill);
  assert.ok(s&&!seen.has(r.skill),'unknown or duplicate lifecycle skill');seen.add(r.skill);
  assert.equal(r.sourceSha256,s.sha256,'stale lifecycle hash: '+r.skill);
  assert.equal(r.risk,riskFor(s),'risk classification mismatch');
  assert.ok(r.owner===null||handle(r.owner),'invalid owner');
  assert.ok(['active','review-required','deprecated'].includes(r.status),'invalid lifecycle state');
  if(verify)verifySource(base,s);
  const refs=references(readBytes(s.path+'/SKILL.md',base));
  assert.ok(refs.length,'source links missing');
  assert.deepEqual(r.references,refs,'source references drift');
  if(r.review!==null)evidence(r.review,asOf);
  if(r.sourceReview!==null)evidence(r.sourceReview,asOf,true);
  if(r.status==='deprecated'){
   exact(r.deprecation,['announcedOn','replacement','reason','decisionRef']);
   past(r.deprecation.announcedOn,asOf);
   assert.ok(byName.has(r.deprecation.replacement)&&r.deprecation.replacement!==r.skill&&bounded(r.deprecation.reason)&&bounded(r.deprecation.decisionRef),'invalid migration');
   assert.ok(registry.skills.find(x=>x.skill===r.deprecation.replacement)?.status==='active','replacement must be active');
  }else assert.equal(r.deprecation,null);
  return {skill:r.skill,domain:s.domain,risk:r.risk,owner:r.owner,status:r.status,sourceSha256:s.sha256,
    references:refs.length,review:assess(r.review,s.sha256,r.risk,asOf),
    sourceReview:assess(r.sourceReview,objectDigest({sourceSha256:s.sha256,references:refs}),r.risk,asOf),
    sourceSubjectSha256:objectDigest({sourceSha256:s.sha256,references:refs}),
    replacement:r.deprecation?.replacement??null,earliestRemovalConsideration:r.deprecation?addDays(r.deprecation.announcedOn,90):null};
 });
}
module.exports={RISK,riskFor,references,evidence,assess,inventory};
