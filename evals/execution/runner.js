'use strict';
const fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {assert,hash}=require('../pilot/common');
const {syntheticDataset,options,rows}=require('../pilot/rehearsal');
const {plan}=require('../pilot/planning');
const {analyze}=require('../pilot/statistics');
const {ledger}=require('./budget');
const {proposal}=require('./sandbox');
function run(asOf){
 const m=syntheticDataset(asOf),p=plan(m,options(),asOf),obs=rows(p);
 const a={image:'cosmic-offline-probe@sha256:'+hash('synthetic-image-not-built'),agentBinarySha256:hash('no-agent'),graderSha256:require('../quality/core').verifierSha256,runtimeVersion:'synthetic',settingsSha256:p.configuration.settingsSha256,environmentSha256:p.configuration.environmentSha256,permissionsSha256:p.configuration.permissionsSha256};
 const sandbox=proposal(p,m,a,{cpu:2,memoryMiB:512,diskMiB:512,pids:16,timeoutMs:120000});
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'cosmic-execution-'));
 try{
  // Use an actual durable local ledger for the rehearsal; the only artifacts
  // scored are trusted, built-in P7 canned outcomes. No provider or process.
  const l=ledger(dir,p,m);
  for(const o of obs){
   const u=o.usage,id=hash(['mock-request',o.sessionId]);l.begin(o.sessionId);l.reserve(id,u.inputTokens+u.outputTokens);
   l.settle({requestId:id,complete:true,inputTokens:u.inputTokens,outputTokens:u.outputTokens,reasoningTokens:0,totalTokens:u.inputTokens+u.outputTokens,billedMicroUsd:0});l.finish(u.elapsedMs);
  }
  const s=ledger(dir,p,m).state();assert.equal(s.done.length,p.sessions);
  const analysis=analyze(p,m,obs);
  return {classification:'offline-synthetic-only',sessions:s.done.length,requests:s.requests.length,chargedMicroUsd:s.charged,tokens:s.tokens,modelCalls:0,privateTasksCreated:0,independentReviews:0,liveExecution:'disabled',sandbox:{hostIsolationVerified:sandbox.hostIsolationVerified,executionAllowed:false},analysis:analysis.classification};
 }finally{fs.rmSync(dir,{recursive:true,force:true});}
}
module.exports={run};
