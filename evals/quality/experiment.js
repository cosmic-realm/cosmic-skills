'use strict';
const assert=require('node:assert/strict');
const {fixtures,fixture,score,digest,sha,verifierSha256}=require('./core');
const {agents}=require('../adapters');
const catalog=require('../../registry/skills.json').skills;
const conditions=['without-skills','targeted-skills','full-catalog'];
const catalogSha256=digest(catalog.map(s=>[s.name,s.sha256]));
const integer=(x,min,max)=>Number.isSafeInteger(x)&&x>=min&&x<=max;
const money=x=>typeof x==='number'&&Number.isFinite(x)&&x>=0;
function plan(options={}){
 const {agent='codex',model='UNSET',agentVersion='UNSET',settingsSha256='0'.repeat(64),repositoryCommit='UNSET',fixtureIds=fixtures.map(f=>f.id),arms=['without-skills','targeted-skills'],trials=3,maxSessions=144,maxTokensPerSession=16000,maxTimeoutMs=120000,maxBudgetUsd=0,inputUsdPerMillion=0,outputUsdPerMillion=0}=options;
 assert.ok(agents.includes(agent),'unsupported agent');for(const v of [model,agentVersion,repositoryCommit])assert.ok(typeof v==='string'&&v.trim()&&v.length<=200);
 assert.match(settingsSha256,sha);
 assert.ok(Array.isArray(fixtureIds)&&fixtureIds.length&&fixtureIds.length<=24&&new Set(fixtureIds).size===fixtureIds.length);
 assert.ok(Array.isArray(arms)&&arms.includes('without-skills')&&arms.includes('targeted-skills')&&new Set(arms).size===arms.length&&arms.every(x=>conditions.includes(x)));
 assert.ok(integer(trials,1,5)&&integer(maxSessions,1,360)&&integer(maxTokensPerSession,1,1000000)&&integer(maxTimeoutMs,1,600000),'invalid trial or budget cap');
 for(const v of [maxBudgetUsd,inputUsdPerMillion,outputUsdPerMillion])assert.ok(money(v),'invalid cost assumption');
 const sessions=fixtureIds.length*arms.length*trials;assert.ok(sessions<=maxSessions,'session cap exceeded');
 const maximumPlannedTokens=sessions*maxTokensPerSession;
 const estimatedUpperUsd=maximumPlannedTokens*Math.max(inputUsdPerMillion,outputUsdPerMillion)/1000000;
 assert.ok(estimatedUpperUsd<=maxBudgetUsd,'estimated budget exceeds cap');
 const tasks=fixtureIds.map(id=>{const f=fixture(id);return {id,fixtureSha256:digest(f),targetSkills:f.skills};});
 // Alternate arm order by task/trial to reduce systematic order effects.
 const schedule=tasks.flatMap((t,i)=>Array.from({length:trials},(_,n)=>{const offset=(i+n)%arms.length;return [...arms.slice(offset),...arms.slice(0,offset)].map(arm=>({id:t.id,trial:n+1,arm}));}).flat());
 return {schema:1,state:'approval-required-no-execution',agent,agentVersion,model,settingsSha256,repositoryCommit,catalogSha256,verifierSha256,tasks,arms,trials,maxSessions,maxTokensPerSession,maxTimeoutMs,maxBudgetUsd,inputUsdPerMillion,outputUsdPerMillion,estimatedUpperUsd,maximumPlannedTokens,sessions,schedule,costStatus:Math.max(inputUsdPerMillion,outputUsdPerMillion)===0?'unpriced-not-free':'estimate-only'};
}
function verifyPlan(p){
 assert.ok(p&&p.state==='approval-required-no-execution');
 const rebuilt=plan({...p,fixtureIds:p.tasks.map(t=>t.id)});assert.deepEqual(p,rebuilt,'plan mismatch or stale fixture');return p;
}
function wilson(success,n){
 if(!n)return null;const z=1.96,p=success/n,d=1+z*z/n,center=(p+z*z/(2*n))/d,half=z*Math.sqrt(p*(1-p)/n+z*z/(4*n*n))/d;
 return [Math.max(0,center-half),Math.min(1,center+half)];
}
const key=(id,trial,arm)=>JSON.stringify([id,trial,arm]);
function compare(p,observations){
 verifyPlan(p);assert.ok(Array.isArray(observations)&&observations.length<=p.sessions);
 const origins=[...new Set(observations.map(o=>o.origin))];assert.ok(origins.length<=1,'mixed synthetic and operator-imported observations');
 if(origins[0]==='operator-imported')assert.ok(![p.model,p.agentVersion,p.repositoryCommit].includes('UNSET')&&p.settingsSha256!=='0'.repeat(64),'operator import needs explicit cohort metadata');
 const expected=new Set(p.schedule.map(s=>key(s.id,s.trial,s.arm))),seen=new Map(),planSha256=digest(p);
 for(const o of observations){
  const k=key(o.id,o.trial,o.arm);assert.ok(expected.has(k)&&!seen.has(k),'unexpected or duplicate observation');
  assert.equal(o.planSha256,planSha256);assert.equal(o.fixtureSha256,digest(fixture(o.id)));
  assert.ok(['synthetic','operator-imported'].includes(o.origin)&&['completed','timeout','error','unobservable'].includes(o.status));
  assert.ok(integer(o.tokens,0,p.maxTokensPerSession)&&integer(o.elapsedMs,0,p.maxTimeoutMs),'observation outside budget');
  if(o.status==='completed'){assert.ok(Object.hasOwn(o,'artifact')&&JSON.stringify(o.artifact).length<=1024*1024);seen.set(k,{...o,result:score(o.id,o.artifact)});}
  else seen.set(k,{...o,result:null});
 }
 const groups={};
 for(const arm of p.arms){
  const rows=p.schedule.filter(s=>s.arm===arm).map(s=>seen.get(key(s.id,s.trial,arm)));
  const evaluated=rows.filter(r=>r?.result),passed=evaluated.filter(r=>r.result.passed).length;
  const completeTasks=p.tasks.map(t=>Array.from({length:p.trials},(_,n)=>seen.get(key(t.id,n+1,arm)))).filter(a=>a.every(x=>x?.result));
  groups[arm]={planned:rows.length,observed:rows.filter(Boolean).length,completed:evaluated.length,timeout:rows.filter(r=>r?.status==='timeout').length,error:rows.filter(r=>r?.status==='error').length,unobservable:rows.filter(r=>r?.status==='unobservable').length,missing:rows.filter(r=>!r).length,passed,criticalFailures:evaluated.filter(r=>r.result.criticalFailure).length,passRate:evaluated.length?passed/evaluated.length:null,wilson95: wilson(passed,evaluated.length),completeTasks:completeTasks.length,passAtK:completeTasks.length?completeTasks.filter(a=>a.some(x=>x.result.passed)).length/completeTasks.length:null,passAllK:completeTasks.length?completeTasks.filter(a=>a.every(x=>x.result.passed)).length/completeTasks.length:null,observedTokens:rows.filter(Boolean).reduce((n,r)=>n+r.tokens,0)};
 }
 const comparisons={};
 for(const arm of p.arms.filter(x=>x!=='without-skills')){
  let n=0,wins=0,losses=0,ties=0;
  for(const t of p.tasks)for(let trial=1;trial<=p.trials;trial++){
   const a=seen.get(key(t.id,trial,'without-skills')),b=seen.get(key(t.id,trial,arm));if(!a?.result||!b?.result||a.origin!==b.origin)continue;
   n++;if(a.result.passed===b.result.passed)ties++;else if(b.result.passed)wins++;else losses++;
  }
  comparisons[arm]={matchedPairs:n,plannedPairs:p.tasks.length*p.trials,wins,losses,ties,deltaPercentagePoints:n?100*(wins-losses)/n:null};
 }
 const scorecards=catalog.map(s=>{
  const tasks=p.tasks.filter(t=>t.targetSkills.includes(s.name));
  const arms=Object.fromEntries(p.arms.map(arm=>{
   const results=tasks.flatMap(t=>Array.from({length:p.trials},(_,n)=>seen.get(key(t.id,n+1,arm)))).filter(x=>x?.result);
   return [arm,{planned:tasks.length*p.trials,completed:results.length,passed:results.filter(x=>x.result.passed).length,criticalFailures:results.filter(x=>x.result.criticalFailure).length}];
  }));
  return {skill:s.name,domain:s.domain,fixtureIds:tasks.map(t=>t.id),arms,rating:'unverified',score:null};
 });
 return {planSha256,groups,comparisons,scorecards,missing:p.sessions-observations.length,origins,evidenceStatus:'unverified-observations-not-independent-performance-proof',statisticalNote:'Wilson intervals are descriptive trial-level intervals; repeated trials are correlated. Paired deltas descriptive; no significance claim.',costEnforcement:'planning-only'};
}
module.exports={plan,verifyPlan,compare,wilson};
