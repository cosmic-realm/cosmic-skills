'use strict';
const {assert,exact,hash,sha,past,today,handle}=require('../pilot/common');
const {trustRegistry,verifyEnvelope}=require('../pilot/evidence');
const catalog=require('../../registry/skills.json').skills;
const lifecycle=require('../../registry/lifecycle.json');
// Key possession and external evidence references are not identity verification.
function onboard(entries,records,asOf=today()){
 const trust=trustRegistry(entries),seen=new Map();
 assert.ok(Array.isArray(records)&&records.length<=entries.length);
 for(const r of records){
  const p=verifyEnvelope(r,trust,'approver');
  exact(p,['kind','subject','keyFingerprint','identityEvidenceSha256','conflictEvidenceSha256','date','decision']);
  const subject=trust.get(p.subject),entry=entries.find(e=>e.id===p.subject);
  assert.ok(p.kind==='onboarding'&&subject&&r.signer!==p.subject&&!seen.has(p.subject)&&p.keyFingerprint===subject.fp&&p.identityEvidenceSha256===entry.identityEvidenceSha256&&sha(p.conflictEvidenceSha256));
  past(p.date,asOf);assert.equal(p.decision,'approve');seen.set(p.subject,p.date);
 }
 return {trust,onboarded:seen,identityVerified:false};
}
function subject(skill){return hash({name:skill.name,sourceSha256:skill.sha256});}
function reviewSkills(entries,onboarding,records,asOf=today()){
 const {trust,onboarded}=onboard(entries,onboarding,asOf),skills=new Map(catalog.map(s=>[s.name,s])),groups=new Map();
 assert.ok(Array.isArray(records)&&records.length<=2840);
 for(const r of records){
  const p=verifyEnvelope(r,trust,'reviewer');
  exact(p,['kind','skill','subjectSha256','author','sourceEvidenceSha256','reviewEvidenceSha256','date','conflict','decision']);
  const s=skills.get(p.skill);
  assert.ok(s&&p.kind==='skill-review'&&onboarded.has(r.signer)&&handle(p.author)&&p.author!==r.signer&&p.subjectSha256===subject(s)&&sha(p.sourceEvidenceSha256)&&sha(p.reviewEvidenceSha256)&&p.conflict===false&&['approve','reject'].includes(p.decision),'invalid skill evidence or conflict');
  past(p.date,asOf);assert.ok(p.date>=onboarded.get(r.signer),'review predates onboarding');
  const rows=groups.get(p.skill)||[];assert.ok(!rows.some(x=>x.signer===r.signer),'duplicate skill reviewer');rows.push({signer:r.signer,decision:p.decision});groups.set(p.skill,rows);
 }
 const byRisk=new Map(lifecycle.skills.map(s=>[s.skill,s.risk]));
 const results=catalog.map(s=>{const rows=groups.get(s.name)||[],required=byRisk.get(s.name)==='critical'?2:1;return {skill:s.name,required,approvals:rows.filter(r=>r.decision==='approve').length,rejected:rows.some(r=>r.decision==='reject')};});
 return {results,attestationConsensus:results.filter(r=>!r.rejected&&r.approvals>=r.required).length,independentlyVerified:0,sourceVerified:0};
}
module.exports={onboard,reviewSkills,subject};
