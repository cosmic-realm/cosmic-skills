'use strict';
const assert=require('node:assert/strict');
const {fixtures,digest,verifierSha256}=require('../evals/quality/core');
const {loadCases}=require('../evals/lib/dataset');
const {assessReview}=require('../evals/quality/review');
const {exact,bounded,handle,past,DIGEST}=require('./common');
function subjects(){
 return [...fixtures.map(f=>({kind:'fixture',id:f.id,sha256:digest({fixture:f,verifierSha256}),author:f.author,priority:f.critical?'critical':'high',split:f.split})),
 ...loadCases().map(c=>({kind:'routing',id:c.id,sha256:digest(c),author:null,priority:c.kind==='adversarial'||c.kind==='negative'?'high':'standard',split:c.split}))];
}
// Records are operator attestations, never authenticated identities. Keep records local;
// even consensus does not establish a blind benchmark or independently verified quality.
function reviewQueue({records=[],asOf,items=subjects()}){
 assert.ok(Array.isArray(records)&&records.length<=10000,'invalid review records');
 const map=new Map(items.map(x=>[x.kind+':'+x.id,x])),groups=new Map();
 for(const r of records){
  exact(r,['kind','id','subjectSha256','reviewer','independentAttestation','conflictOfInterest','evidence','reason','decision','date']);
  const key=r.kind+':'+r.id,s=map.get(key);
  assert.ok(s&&DIGEST.test(r.subjectSha256)&&handle(r.reviewer)&&r.reviewer!==s.author?.toLowerCase(),'invalid/unknown/self review');
  assert.ok(r.independentAttestation===true&&r.conflictOfInterest===false&&bounded(r.evidence)&&bounded(r.reason)&&['approve','reject'].includes(r.decision),'invalid review attestation');
  past(r.date,asOf);
  const rows=groups.get(key)||[];assert.ok(rows.length<20&&!rows.some(x=>x.reviewer===r.reviewer&&x.subjectSha256===r.subjectSha256),'duplicate reviewer');
  rows.push(r);groups.set(key,rows);
 }
 const order={critical:0,high:1,standard:2};
 return items.map(s=>{
  const rows=groups.get(s.kind+':'+s.id)||[],current=rows.filter(r=>r.subjectSha256===s.sha256);
  // Reuse P5 review contract for current evidence. No provider is invoked.
  const result=current.length?assessReview(s.kind,s.id,current):{state:'pending',approve:0,reject:0};
  return {...s,state:result.state,approve:result.approve,reject:result.reject,staleRecords:rows.length-current.length,identityVerified:false,independentlyVerified:false};
 }).sort((a,b)=>order[a.priority]-order[b.priority]||a.kind.localeCompare(b.kind)||a.id.localeCompare(b.id));
}
module.exports={subjects,reviewQueue};
