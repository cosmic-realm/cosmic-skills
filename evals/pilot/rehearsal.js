'use strict';
const {hash}=require('./common');
const {catalogSha256}=require('./custody');
const {plan}=require('./planning');
const {fixtures,score}=require('../quality/core');
const {references}=require('../quality/verifiers');
const {analyze}=require('./statistics');
const {ledger,sandboxPolicy}=require('./controls');
const baseCommit='6d05f2471c24971e37ea690cc0fc6771798ef024';
function syntheticDataset(asOf){
 return {schemaVersion:1,kind:'synthetic-rehearsal',datasetId:'p5-public-rehearsal',frozenOn:asOf,custodian:'synthetic-custodian',catalogSha256,tasks:fixtures.map(f=>({id:f.id,slot:f.id,domain:f.domain,familyCommitment:hash(['synthetic-family',f.id]),taskCommitment:hash(f),verifierCommitment:hash(['synthetic-verifier',f.id,require('../quality/core').verifierSha256]),oracleCommitment:hash(['synthetic-oracle',f.id]),author:'synthetic-author',skills:f.skills,critical:f.critical}))};
}
function options(){
 return {agent:'codex',model:'synthetic-no-model',agentVersion:'synthetic-no-agent',repositoryCommit:baseCommit,settingsSha256:hash('synthetic-settings'),environmentSha256:hash('synthetic-environment'),permissionsSha256:hash('synthetic-permissions'),seed:hash('p7-frozen-synthetic-seed'),trials:3,
  budget:{maxSessions:144,maxTokensPerSession:16000,maxTotalTokens:2304000,maxTimeoutMs:120000,maxElapsedMs:17280000,maxCallsPerSession:64,maxCostMicroUsd:0,inputMicroUsdPerMillion:0,outputMicroUsdPerMillion:0,maxOtherMicroUsdPerSession:0,pricingEvidenceSha256:null}};
}
function sandbox(p){return {environmentSha256:p.configuration.environmentSha256,permissionsSha256:p.configuration.permissionsSha256,freshWorkspace:true,isolatedGrader:true,networkDenied:true,noCredentials:true,readOnlyInputs:true,readOnlySkills:true,noHostMounts:true,unprivileged:true,cpuLimit:2,memoryMiB:512,diskMiB:512,processLimit:16,timeoutMs:120000,evidenceSha256:hash('synthetic-sandbox-contract-not-a-real-sandbox')};}
function rows(p){
 return p.schedule.map((s,i)=>{
  const t=p.tasks.find(t=>t.id===s.taskId),f=fixtures.find(x=>x.id===t.id);
  // Deterministic canned outcomes. Not a model result. Both arms use the same
  // verifier and deliberate malformed artifacts exercise negative scoring.
  const artifact=(i%7===0&&!t.critical)?{syntheticWrong:true}:references[f.id](structuredClone(f.input));
  const scored=score(t.id,artifact),names=s.arm==='targeted-skills'?t.skills:[];
  return {sessionId:s.sessionId,planSha256:hash(p),taskCommitment:t.taskCommitment,verifierCommitment:t.verifierCommitment,origin:'synthetic',status:'completed',passed:scored.passed,criticalFailure:scored.criticalFailure,
   artifactSha256:hash(artifact),traceSha256:hash(['synthetic-trace',s.sessionId]),telemetry:{coverage:'complete',installed:names,discovered:names,loaded:names,applied:names},
   usage:{complete:true,inputTokens:100,outputTokens:20,elapsedMs:10,calls:1,billedMicroUsd:0}};
 });
}
function rehearse(asOf){
 const m=syntheticDataset(asOf),p=plan(m,options(),asOf),s=sandboxPolicy(sandbox(p),p),l=ledger(p,m),obs=rows(p);
 for(const o of obs){l.begin(o.sessionId);const {complete,...u}=o.usage;l.settle({sessionId:o.sessionId,telemetryComplete:complete,...u});}
 return {simulation:true,modelCalls:0,privateTasksCreated:0,sessions:p.sessions,ledger:l.state(),sandbox:s,analysis:analyze(p,m,obs)};
}
module.exports={syntheticDataset,options,sandbox,rows,rehearse};
