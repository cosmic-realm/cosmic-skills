'use strict';
const {agents}=require('../adapters');
// Planning only: no subprocess, networking, credentials or model calls.
// Approve a bounded pilot separately before any real provider execution.
function plan(cases,{agent,limit,trials,profiles,maxSessions,timeoutMs,maxTokensPerSession,split='held-out'}){
 if(!agents.includes(agent)||!['development','held-out'].includes(split))throw Error('unsupported agent or split');
 for(const [n,v,max] of [['limit',limit,2064],['trials',trials,5],['maxSessions',maxSessions,10000],['timeoutMs',timeoutMs,600000],['maxTokensPerSession',maxTokensPerSession,1000000]])if(!Number.isSafeInteger(v)||v<1||v>max)throw Error('invalid '+n);
 if(!Array.isArray(profiles)||!profiles.length||new Set(profiles).size!==profiles.length||profiles.some(p=>!['complete','domain','without-skills'].includes(p)))throw Error('invalid profiles');
 // Round-robin across focus domains and case types instead of taking the first shard.
 const {byName}=require('../lib/catalog'),buckets=new Map();
 for(const c of cases.filter(c=>c.split===split)){const k=(c.focus?byName.get(c.focus).domain:'ecosystem')+':'+c.kind;const b=buckets.get(k)||[];b.push(c);buckets.set(k,b);}
 const selected=[];
 while(selected.length<limit&&[...buckets.values()].some(b=>b.length))for(const b of buckets.values()){if(b.length&&selected.length<limit)selected.push(b.shift());}
 const sessions=selected.length*trials*profiles.length;
 if(!sessions||sessions>maxSessions)throw Error('session budget exceeded or empty plan');
 return {state:'approval-required-no-execution',agent,split,profiles,trials,sessions,timeoutMs,maxTokensPerSession,maximumPlannedTokens:sessions*maxTokensPerSession,caseIds:selected.map(c=>c.id)};
}
module.exports={plan};
