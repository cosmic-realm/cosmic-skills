'use strict';
const {assert,crypto,exact,handle,sha,hash,canonical,past,date,bounded}=require('./common');
const {validateManifest,reviewSubject}=require('./custody');
const roles=['reviewer','custodian','approver','security-reviewer','release-reviewer'];
function trustRegistry(entries){
 assert.ok(Array.isArray(entries)&&entries.length<=100,'invalid trust registry');
 const ids=new Map(),fingerprints=new Set();
 for(const e of entries){
  exact(e,['id','role','publicKey','identityEvidenceSha256']);assert.ok(handle(e.id)&&roles.includes(e.role)&&!ids.has(e.id)&&sha(e.identityEvidenceSha256)&&typeof e.publicKey==='string'&&e.publicKey.length<=1024&&/^-----BEGIN PUBLIC KEY-----\r?\n[A-Za-z0-9+/=\r\n]+-----END PUBLIC KEY-----\r?\n?$/.test(e.publicKey),'invalid trust entry');
  const key=crypto.createPublicKey(e.publicKey);assert.equal(key.asymmetricKeyType,'ed25519');
  const fp=crypto.createHash('sha256').update(key.export({type:'spki',format:'der'})).digest('hex');
  assert.ok(!fingerprints.has(fp),'same key for multiple identities');fingerprints.add(fp);ids.set(e.id,{role:e.role,key,fp});
 }
 return ids;
}
// Signature validity proves possession of the supplied key, not real-world identity,
// independence, authority, or the truth of a claim. Trust roots require external review.
function verifyEnvelope(envelope,trust,role){
 exact(envelope,['signer','payload','signature']);assert.ok(handle(envelope.signer)&&typeof envelope.signature==='string'&&/^[A-Za-z0-9+/]{86}==$/.test(envelope.signature),'invalid signature encoding');
 const signer=trust.get(envelope.signer);assert.ok(signer&&signer.role===role,'unknown signer or wrong role');
 assert.ok(crypto.verify(null,Buffer.from(canonical(envelope.payload)),signer.key,Buffer.from(envelope.signature,'base64')),'invalid evidence signature');
 return envelope.payload;
}
function assessReviews(m,records,trustEntries,asOf){
 validateManifest(m,asOf);const trust=trustRegistry(trustEntries),tasks=new Map(m.tasks.map(t=>[t.id,t]));
 assert.ok(Array.isArray(records)&&records.length<=m.tasks.length*10);const groups=new Map();
 for(const r of records){
  const p=verifyEnvelope(r,trust,'reviewer');exact(p,['kind','taskId','subjectSha256','date','decision','independent','conflict','evidenceSha256']);
  const t=tasks.get(p.taskId);assert.ok(t&&p.kind==='task-review'&&p.subjectSha256===reviewSubject(m,t)&&sha(p.evidenceSha256),'stale or unknown review subject');
  assert.ok(r.signer!==t.author&&r.signer!==m.custodian&&p.independent===true&&p.conflict===false&&['approve','reject'].includes(p.decision),'review conflict or self-review');
  past(p.date,asOf);assert.ok(date(p.date)>=date(m.frozenOn),'review predates freeze');
  const rows=groups.get(t.id)||[];assert.ok(!rows.some(x=>x.signer===r.signer),'duplicate reviewer');
  rows.push({signer:r.signer,decision:p.decision});groups.set(t.id,rows);
 }
 const results=m.tasks.map(t=>{const a=groups.get(t.id)||[];const approves=a.filter(r=>r.decision==='approve').length,rejects=a.length-approves;return {id:t.id,approves,rejects,state:rejects?'rejected':approves>=2?'signed-attestation-consensus':'pending'};});
 return {datasetSha256:hash(m),results,consensus:results.filter(r=>r.state==='signed-attestation-consensus').length,identityVerified:false,independentReviewVerified:false};
}
function custodyReceipt(m,envelope,trustEntries,asOf){
 validateManifest(m,asOf);const p=verifyEnvelope(envelope,trustRegistry(trustEntries),'custodian');
 exact(p,['kind','datasetSha256','date','accessLogSha256','leakageAssessmentSha256','taskDesignAssessmentSha256','controls']);
 assert.ok(envelope.signer===m.custodian&&p.kind==='custody-receipt'&&p.datasetSha256===hash(m)&&[p.accessLogSha256,p.leakageAssessmentSha256,p.taskDesignAssessmentSha256].every(sha),'invalid custody receipt');
 past(p.date,asOf);assert.ok(date(p.date)>=date(m.frozenOn),'receipt predates freeze');
 exact(p.controls,['externalStorage','withheldSolutions','isolatedVerifier','independentAuthoring','solvabilityReviewed','negativeCasesReviewed','noKnownLeakage']);
 for(const value of Object.values(p.controls))assert.equal(value,true,'custody/design contract incomplete');
 return {receiptSignatureMatched:true,datasetSha256:hash(m),privacyVerified:false,independenceVerified:false,contaminationCleared:false};
}
module.exports={trustRegistry,verifyEnvelope,assessReviews,custodyReceipt};
