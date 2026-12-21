'use strict';
const {assert,exact,integer,sha,hash,id,bounded,date,past}=require('./common');
const {validateManifest,catalogSha256}=require('./custody');
const agents=Object.keys(require('../../registry/agents.json').agents);
const arms=['without-skills','targeted-skills'];
const MAX=Object.freeze({sessions:144,tokensPerSession:16000,timeoutMs:120000,callsPerSession:64});
const INTMAX=1000000000000;
function validateBudget(b,sessions,kind){
 exact(b,['maxSessions','maxTokensPerSession','maxTotalTokens','maxTimeoutMs','maxElapsedMs','maxCallsPerSession','maxCostMicroUsd','inputMicroUsdPerMillion','outputMicroUsdPerMillion','maxOtherMicroUsdPerSession','pricingEvidenceSha256']);
 for(const k of ['maxSessions','maxTokensPerSession','maxTotalTokens','maxTimeoutMs','maxElapsedMs','maxCallsPerSession'])assert.ok(integer(b[k],1,100000000),'invalid budget '+k);
 for(const k of ['maxCostMicroUsd','inputMicroUsdPerMillion','outputMicroUsdPerMillion','maxOtherMicroUsdPerSession'])assert.ok(integer(b[k],0,INTMAX),'invalid cost '+k);
 assert.ok(b.maxSessions<= (kind==='public-canary'?8:MAX.sessions)&&sessions<=b.maxSessions&&b.maxTokensPerSession<=MAX.tokensPerSession&&b.maxTimeoutMs<=MAX.timeoutMs&&b.maxCallsPerSession<=MAX.callsPerSession,'session limits exceeded');
 assert.ok(sessions*b.maxTokensPerSession<=b.maxTotalTokens&&sessions*b.maxTimeoutMs<=b.maxElapsedMs,'total ceiling insufficient');
 assert.ok(b.maxTotalTokens<=b.maxSessions*b.maxTokensPerSession&&b.maxElapsedMs<=b.maxSessions*b.maxTimeoutMs,'total ceiling exceeds per-session limits');
 if(kind==='synthetic-rehearsal'){assert.equal(b.maxCostMicroUsd,0);assert.equal(b.inputMicroUsdPerMillion,0);assert.equal(b.outputMicroUsdPerMillion,0);assert.equal(b.maxOtherMicroUsdPerSession,0);assert.equal(b.pricingEvidenceSha256,null);}
 else assert.ok(sha(b.pricingEvidenceSha256)&&b.inputMicroUsdPerMillion>0&&b.outputMicroUsdPerMillion>0&&b.maxCostMicroUsd>0,'verified pricing evidence and positive budget required for proposed live plan');
 const upper=cost(b,b.maxTokensPerSession,0,true);
 assert.ok(upper*sessions<=b.maxCostMicroUsd,'estimated maximum cost exceeds proposed cap');return upper;
}
// Integer microUSD arithmetic. Round up, reserve worst-case price; unknown fees
// cannot be treated as zero. Caller must include all non-token/tool fees.
function cost(b,input,output,worst=false){
 const numerator=worst?BigInt(input)*BigInt(Math.max(b.inputMicroUsdPerMillion,b.outputMicroUsdPerMillion)):
 BigInt(input)*BigInt(b.inputMicroUsdPerMillion)+BigInt(output)*BigInt(b.outputMicroUsdPerMillion);
 const v=Number((numerator+999999n)/1000000n)+b.maxOtherMicroUsdPerSession;
 assert.ok(Number.isSafeInteger(v),'cost overflow');return v;
}
function plan(m,o,asOf){
 validateManifest(m,asOf);
 exact(o,['agent','model','agentVersion','repositoryCommit','settingsSha256','environmentSha256','permissionsSha256','seed','trials','budget']);
 assert.ok(agents.includes(o.agent)&&bounded(o.model,100)&&bounded(o.agentVersion,100)&&/^[a-f0-9]{40}$/.test(o.repositoryCommit)&&[o.settingsSha256,o.environmentSha256,o.permissionsSha256,o.seed].every(sha),'unfrozen configuration');
 assert.ok(integer(o.trials,1,3)&& (m.kind==='public-canary'?o.trials===1:o.trials===3),'invalid trial count');
 const sessions=m.tasks.length*arms.length*o.trials,upper=validateBudget(o.budget,sessions,m.kind);
 const sorted=[...m.tasks].sort((a,b)=>{const x=hash([o.seed,a.id]),y=hash([o.seed,b.id]);return x<y?-1:x>y?1:0;});
 const schedule=sorted.flatMap((t,i)=>Array.from({length:o.trials},(_,trial)=>((i+trial)%2?[...arms].reverse():arms).map(arm=>({sessionId:hash([m.datasetId,t.id,trial+1,arm,o.seed]),taskId:t.id,trial:trial+1,arm}))).flat());
 return {schemaVersion:1,state:'execution-disabled',kind:m.kind,datasetSha256:hash(m),catalogSha256,asOf,configuration:structuredClone(o),sessions,estimatedUpperMicroUsd:upper*sessions,
  tasks:sorted.map(t=>({id:t.id,domain:t.domain,critical:t.critical,skills:t.skills,taskCommitment:t.taskCommitment,verifierCommitment:t.verifierCommitment})),schedule};
}
function verifyPlan(p,m){assert.deepEqual(p,plan(m,p.configuration,p.asOf),'plan mismatch');return p;}
module.exports={MAX,arms,validateBudget,cost,plan,verifyPlan};
