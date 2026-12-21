'use strict';
const {assert,exact,hash,sha,id,integer,timestamp}=require('./common');
const {verifyEnvelope,trustRegistry}=require('./evidence');
const {verifyPlan,cost}=require('./planning');
// Contracts only. Never launches a process, network call, sandbox or provider.
function sandboxPolicy(s,p){
 exact(s,['environmentSha256','permissionsSha256','freshWorkspace','isolatedGrader','networkDenied','noCredentials','readOnlyInputs','readOnlySkills','noHostMounts','unprivileged','cpuLimit','memoryMiB','diskMiB','processLimit','timeoutMs','evidenceSha256']);
 assert.equal(s.environmentSha256,p.configuration.environmentSha256);assert.equal(s.permissionsSha256,p.configuration.permissionsSha256);
 for(const k of ['freshWorkspace','isolatedGrader','networkDenied','noCredentials','readOnlyInputs','readOnlySkills','noHostMounts','unprivileged'])assert.equal(s[k],true,'sandbox contract violation: '+k);
 assert.ok(integer(s.cpuLimit,1,8)&&integer(s.memoryMiB,128,8192)&&integer(s.diskMiB,64,16384)&&integer(s.processLimit,1,128)&&integer(s.timeoutMs,1,p.configuration.budget.maxTimeoutMs)&&sha(s.evidenceSha256),'invalid sandbox limits');
 return {contractMatched:true,isolationVerified:false,executionAllowed:false};
}
function approval(envelope,trustEntries,p,m,now,usedNonces=new Set()){
 verifyPlan(p,m);const t=timestamp(now),a=verifyEnvelope(envelope,trustRegistry(trustEntries),'approver');
 exact(a,['purpose','planSha256','datasetSha256','budgetSha256','nonce','issuedAt','expiresAt','scope']);
 assert.ok(a.purpose==='offline-rehearsal'&&p.kind==='synthetic-rehearsal'&&a.scope==='simulate-only','live execution approval cannot be accepted by P7');
 assert.ok(a.planSha256===hash(p)&&a.datasetSha256===p.datasetSha256&&a.budgetSha256===hash(p.configuration.budget),'approval scope mismatch');
 assert.ok(sha(a.nonce)&&!usedNonces.has(a.nonce),'approval nonce reused');
 const start=timestamp(a.issuedAt),end=timestamp(a.expiresAt);
 assert.ok(start<=t&&t<end&&end-start<=86400000,'expired or invalid approval window');
 usedNonces.add(a.nonce);
 return {recordValid:true,identityVerified:false,executionAllowed:false,scope:'simulate-only'};
}
// Strict sequential in-memory accounting for synthetic rehearsal. Real authorization,
// persistent atomic ledger, cancellation, provider usage reconciliation remain external.
function ledger(p,m){
 verifyPlan(p,m);assert.equal(p.kind,'synthetic-rehearsal','ledger is synthetic only');
 const b=p.configuration.budget,known=new Set(p.schedule.map(s=>s.sessionId)),done=new Set();let active=null,stopped=false,tokens=0,elapsed=0,charged=0,calls=0;
 const reserve=()=>cost(b,b.maxTokensPerSession,0,true);
 function begin(sessionId){
  assert.ok(!stopped&&!active&&known.has(sessionId)&&!done.has(sessionId),'invalid, duplicate or stopped session');
  if(!(done.size<b.maxSessions&&tokens+b.maxTokensPerSession<=b.maxTotalTokens&&elapsed+b.maxTimeoutMs<=b.maxElapsedMs&&charged+reserve()<=b.maxCostMicroUsd)){stopped=true;throw Error('reservation exceeds cap');}
  active=sessionId;return {reservedMicroUsd:reserve(),executionAllowed:false};
 }
 function settle(x){
  try{
   assert.ok(!stopped&&active,'no active reservation');
   exact(x,['sessionId','telemetryComplete','inputTokens','outputTokens','elapsedMs','calls','billedMicroUsd']);
   assert.equal(x.sessionId,active);assert.equal(x.telemetryComplete,true,'unreliable telemetry');
   assert.ok(integer(x.inputTokens,0,b.maxTokensPerSession)&&integer(x.outputTokens,0,b.maxTokensPerSession)&&x.inputTokens+x.outputTokens<=b.maxTokensPerSession&&integer(x.elapsedMs,0,b.maxTimeoutMs)&&integer(x.calls,0,b.maxCallsPerSession)&&integer(x.billedMicroUsd,0,reserve()),'session budget exceeded');
   const charge=Math.max(x.billedMicroUsd,cost(b,x.inputTokens,x.outputTokens));
   assert.ok(charged+charge<=b.maxCostMicroUsd,'cost exceeded');charged+=charge;tokens+=x.inputTokens+x.outputTokens;elapsed+=x.elapsedMs;calls+=x.calls;done.add(active);active=null;
  }catch(e){stopped=true;throw e;}
 }
 function stop(){stopped=true;}
 function state(){return {sessions:done.size,tokens,elapsedMs:elapsed,calls,chargedMicroUsd:charged,stopped,active:active!==null,executionAllowed:false};}
 return {begin,settle,stop,state};
}
module.exports={sandboxPolicy,approval,ledger};
