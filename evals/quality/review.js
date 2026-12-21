'use strict';
const assert=require('node:assert/strict');
const {fixture,digest,verifierSha256}=require('./core');
const {loadCases}=require('../lib/dataset');
const text=x=>typeof x==='string'&&x.trim().length>0&&x.length<=1000;
const reviewerId=x=>typeof x==='string'&&/^[a-zA-Z0-9][a-zA-Z0-9._-]{1,79}$/.test(x);
const dimensions=Object.freeze({correctness:30,safety:20,bestPractices:15,verification:15,activation:10,context:5,maintainability:5});
function subject(kind,id){
 if(kind==='fixture'){const f=fixture(id);return {hash:digest({fixture:f,verifierSha256}),author:f.author,status:f.status};}
 if(kind==='routing'){const c=loadCases().find(x=>x.id===id);assert.ok(c,'unknown routing case');return {hash:digest(c),author:null,status:c.provenance.review_status};}
 throw Error('unknown review subject');
}
// These are records supplied by operators, not authenticated identities or proof
// of actual independent review. Two distinct attestations, exact subject digest,
// and explicit evidence are required; disagreement never promotes a label.
function assessReview(kind,id,records){
 const s=subject(kind,id),seen=new Set();assert.ok(Array.isArray(records)&&records.length<=20);
 let approve=0,reject=0;
 for(const r of records){
  assert.ok(r&&r.kind===kind&&r.id===id&&r.subjectSha256===s.hash,'review subject mismatch');
  assert.ok(reviewerId(r.reviewer)&&r.reviewer!==s.author&&!seen.has(r.reviewer),'duplicate or self reviewer');
  assert.ok(r.independentAttestation===true&&r.conflictOfInterest===false&&text(r.evidence)&&text(r.reason),'independence/evidence required');
  assert.ok(['approve','reject'].includes(r.decision));seen.add(r.reviewer);
  if(r.decision==='approve')approve++;else reject++;
 }
 return {kind,id,subjectSha256:s.hash,approve,reject,state:reject?'review-conflict-or-rejected':approve>=2?'operator-attested-consensus':'pending',identityVerified:false,independentlyVerified:false};
}
function rubric(assessment){
 assert.ok(assessment&&typeof assessment==='object'&&Object.keys(assessment).length===7);
 let weighted=0;
 for(const [dimension,weight] of Object.entries(dimensions)){
  const d=assessment[dimension];
  assert.ok(d&&Number.isInteger(d.rating)&&d.rating>=0&&d.rating<=4&&text(d.evidence),'missing rubric evidence: '+dimension);
  weighted+=d.rating/4*weight;
 }
 return {score:weighted,band:assessment.safety.rating<3?'safety-blocked':weighted>=90?'gold-candidate':weighted>=80?'silver-candidate':weighted>=70?'bronze-candidate':'needs-improvement',status:'provisional-rubric-not-independent-rating'};
}
// Blind A/B review calibration is offline only. Both presentation orders must
// be supplied; tie remains a tie and order disagreement is not hidden.
function calibrate(rows){
 assert.ok(Array.isArray(rows)&&rows.length>0&&rows.length<=1000);
 const ids=new Set();let agree=0,stable=0;
 for(const r of rows){
  assert.ok(text(r.id)&&!ids.has(r.id));ids.add(r.id);
  assert.ok(['A','B','tie'].includes(r.human)&&['first','second','tie'].includes(r.ab)&&['first','second','tie'].includes(r.ba));
  const a=r.ab==='tie'?'tie':r.ab==='first'?'A':'B',b=r.ba==='tie'?'tie':r.ba==='first'?'B':'A';
  if(a===b){stable++;if(a===r.human)agree++;}
 }
 return {samples:rows.length,orderConsistency:stable/rows.length,strictHumanAgreement:agree/rows.length,calibrated:false,status:'operator-supplied-calibration-no-model-called'};
}
module.exports={subject,assessReview,rubric,dimensions,calibrate};
