'use strict';
const {assert,exact,hash,sha,integer}=require('./common');
const {verifyPlan,cost}=require('./planning');
const {rubric,calibrate}=require('../quality/review');
const allSkills=new Set(require('../../registry/skills.json').skills.map(s=>s.name));
const mean=a=>a.length?a.reduce((s,x)=>s+x,0)/a.length:null;
function observation(o,p,session,task){
 exact(o,['sessionId','planSha256','taskCommitment','verifierCommitment','origin','status','passed','criticalFailure','artifactSha256','traceSha256','telemetry','usage']);
 assert.ok(o.planSha256===hash(p)&&o.sessionId===session.sessionId&&o.taskCommitment===task.taskCommitment&&o.verifierCommitment===task.verifierCommitment,'observation binding mismatch');
 assert.ok(o.origin===(p.kind==='synthetic-rehearsal'?'synthetic':'operator-imported')&&['completed','timeout','error','unobservable'].includes(o.status),'wrong observation origin/status');
 assert.ok(typeof o.criticalFailure==='boolean');
 if(o.status==='completed')assert.ok(typeof o.passed==='boolean'&&sha(o.artifactSha256)&&(!o.passed||!o.criticalFailure)&&(!task.critical||o.passed||o.criticalFailure),'invalid grader evidence');
 else assert.ok(o.passed===null&&o.artifactSha256===null,'noncompleted result cannot pass');
 assert.ok(o.traceSha256===null||sha(o.traceSha256),'invalid trace digest');
 const t=o.telemetry;exact(t,['coverage','installed','discovered','loaded','applied']);
 assert.ok(['complete','partial','unknown'].includes(t.coverage));
 for(const key of ['installed','discovered','loaded','applied']){
  assert.ok(t[key]===null||Array.isArray(t[key])&&t[key].length<=272&&new Set(t[key]).size===t[key].length&&t[key].every(n=>allSkills.has(n)),'invalid telemetry');
  if(t.coverage==='complete')assert.ok(Array.isArray(t[key]),'complete telemetry missing stage');
 }
 if(t.coverage==='complete'){
  assert.ok(sha(o.traceSha256),'complete telemetry requires trace digest');
  for(const [a,b] of [['discovered','installed'],['loaded','discovered'],['applied','loaded']])assert.ok(t[a].every(n=>t[b].includes(n)),'inconsistent activation stages');
  assert.deepEqual([...t.installed].sort(),session.arm==='without-skills'?[]:[...task.skills].sort(),'arm contamination or incorrect installation');
 }
 const u=o.usage;exact(u,['complete','inputTokens','outputTokens','elapsedMs','calls','billedMicroUsd']);
 assert.ok(typeof u.complete==='boolean');
 if(u.complete){
  const b=p.configuration.budget;
  assert.ok(integer(u.inputTokens,0,b.maxTokensPerSession)&&integer(u.outputTokens,0,b.maxTokensPerSession)&&u.inputTokens+u.outputTokens<=b.maxTokensPerSession&&integer(u.elapsedMs,0,b.maxTimeoutMs)&&integer(u.calls,0,b.maxCallsPerSession)&&integer(u.billedMicroUsd,0,cost(b,b.maxTokensPerSession,0,true)),'usage outside cap');
 }else for(const k of ['inputTokens','outputTokens','elapsedMs','calls','billedMicroUsd'])assert.equal(u[k],null,'unknown usage must not be zero-filled');
 return o;
}
function bootstrap(deltas,seed,resamples=10000){
 assert.ok(Array.isArray(deltas)&&deltas.length<=24&&deltas.every(v=>typeof v==='number'&&Number.isFinite(v)&&v>=-1&&v<=1));
 assert.ok(sha(seed)&&integer(resamples,1000,20000));
 if(deltas.length<2)return null;
 // Seeded xorshift32; deterministic descriptive percentile bootstrap at task-cluster level.
 let x=parseInt(seed.slice(0,8),16)||0x9e3779b9;
 function random(){x^=x<<13;x^=x>>>17;x^=x<<5;return (x>>>0)/4294967296;}
 const draws=[];
 for(let r=0;r<resamples;r++){let total=0;for(let i=0;i<deltas.length;i++)total+=deltas[Math.floor(random()*deltas.length)];draws.push(total/deltas.length);}
 draws.sort((a,b)=>a-b);return [draws[Math.floor(.025*resamples)],draws[Math.ceil(.975*resamples)-1]];
}
function analyze(p,m,observations){
 verifyPlan(p,m);assert.ok(Array.isArray(observations)&&observations.length<=p.sessions);
 const schedule=new Map(p.schedule.map(s=>[s.sessionId,s])),tasks=new Map(p.tasks.map(t=>[t.id,t])),seen=new Map();
 for(const o of observations){const s=schedule.get(o.sessionId);assert.ok(s&&!seen.has(o.sessionId),'unknown or duplicate session');seen.set(o.sessionId,observation(o,p,s,tasks.get(s.taskId)));}
 const success=o=>o?.status==='completed'&&o.passed===true;
 const groups={},armNames=['without-skills','targeted-skills'];
 for(const arm of armNames){
  const schedules=p.schedule.filter(s=>s.arm===arm),rows=schedules.map(s=>seen.get(s.sessionId)),complete=rows.filter(o=>o?.usage.complete);
  const passed=rows.filter(success).length,known=rows.filter(Boolean),observedCosts=complete.reduce((n,o)=>n+o.usage.billedMicroUsd,0);
  const taskRows=p.tasks.map(t=>schedules.filter(s=>s.taskId===t.id).map(s=>seen.get(s.sessionId))).filter(a=>a.every(o=>o&&o.status!=='unobservable'));
  const activationRows=schedules.map(s=>[s,seen.get(s.sessionId)]).filter(([,o])=>o?.telemetry.coverage==='complete'&&arm==='targeted-skills');
  let tp=0,fp=0,fn=0;for(const [s,o] of activationRows){const expected=tasks.get(s.taskId).skills;tp+=o.telemetry.loaded.filter(n=>expected.includes(n)).length;fp+=o.telemetry.loaded.filter(n=>!expected.includes(n)).length;fn+=expected.filter(n=>!o.telemetry.loaded.includes(n)).length;}
  groups[arm]={planned:rows.length,observed:known.length,passed,plannedSuccessRate:passed/rows.length,missing:rows.length-known.length,
   timeout:known.filter(o=>o.status==='timeout').length,error:known.filter(o=>o.status==='error').length,unobservable:known.filter(o=>o.status==='unobservable').length,
   criticalFailures:known.filter(o=>o.criticalFailure).length,usageComplete:complete.length,tokens:complete.reduce((n,o)=>n+o.usage.inputTokens+o.usage.outputTokens,0),
   meanElapsedMs:mean(complete.map(o=>o.usage.elapsedMs)),observedCostMicroUsd:complete.length?observedCosts:null,costPerSuccessMicroUsd:complete.length===rows.length&&passed?observedCosts/passed:null,
   completeTasks:taskRows.length,passAtK:mean(taskRows.map(a=>Number(a.some(success)))),passAllK:mean(taskRows.map(a=>Number(a.every(success)))),
   activation:{completeSessions:activationRows.length,precision:tp+fp?tp/(tp+fp):null,recall:tp+fn?tp/(tp+fn):null,falseActivations:fp,nativeActivationVerified:false}};
 }
 let wins=0,losses=0,ties=0,matched=0;const deltas=[],domainDeltas={};
 for(const t of p.tasks){
  const pairs=[];for(let trial=1;trial<=p.configuration.trials;trial++){
   const rows=armNames.map(arm=>seen.get(p.schedule.find(s=>s.taskId===t.id&&s.trial===trial&&s.arm===arm).sessionId));
   const d=Number(success(rows[1]))-Number(success(rows[0]));pairs.push(d);
   if(rows.every(o=>o&&o.status!=='unobservable')){matched++;if(d>0)wins++;else if(d<0)losses++;else ties++;}
  }
  const delta=mean(pairs);deltas.push(delta);(domainDeltas[t.domain]??=[]).push(delta);
 }
 const allObserved=seen.size===p.sessions&&[...seen.values()].every(o=>o.status!=='unobservable'&&o.usage.complete&&o.telemetry.coverage==='complete');
 const ci=allObserved?bootstrap(deltas,p.configuration.seed):null,delta=mean(deltas),critical=groups['targeted-skills'].criticalFailures;
 const totalTokens=Object.values(groups).reduce((n,g)=>n+g.tokens,0),totalCost=Object.values(groups).reduce((n,g)=>n+(g.observedCostMicroUsd??0),0);
 const withinBudget=totalTokens<=p.configuration.budget.maxTotalTokens&&totalCost<=p.configuration.budget.maxCostMicroUsd;
 const meetsThreshold=allObserved&&withinBudget&&critical===0&&delta>=.05&&ci!==null&&ci[0]>0;
 const scorecards=[...allSkills].sort().map(skill=>{
  const applicable=p.tasks.filter(t=>t.skills.includes(skill)),ids=new Set(applicable.map(t=>t.id));
  const sessions=p.schedule.filter(s=>ids.has(s.taskId)),observed=sessions.filter(s=>seen.has(s.sessionId)).length;
  return {skill,mappedTasks:applicable.length,planned:sessions.length,observed,status:'unverified',score:null};
 });
 return {scorecards,planSha256:hash(p),origin:p.kind==='synthetic-rehearsal'?'synthetic':'operator-imported',groups,plannedPairs:p.sessions/2,matched,wins,losses,ties,
  taskLevelDelta:delta,taskClusterBootstrap95:ci,domainDeltas:Object.fromEntries(Object.entries(domainDeltas).map(([d,a])=>[d,{tasks:a.length,delta:mean(a)}])),
  completeEvidence:allObserved,withinBudget,meetsProposedNumericalThreshold:meetsThreshold,classification:critical?'needs-remediation-candidate':!allObserved?'incomplete':meetsThreshold?'threshold-met-unverified':'inconclusive',
  independentlyVerified:false,benefitDemonstrated:false,statisticalNote:'24 task clusters; descriptive pilot, no universal or individual skill causal claim'};
}
function humanReview(assessment,pairs){return {rubric:rubric(assessment),calibration:calibrate(pairs),humanIdentityVerified:false,judgeCalled:false};}
module.exports={observation,bootstrap,analyze,humanReview};
