'use strict';
const {assert,exact,hash,sha,integer}=require('../pilot/common');
const {verifyPlan}=require('../pilot/planning');
const {journal}=require('./journal');
const {reconcile,charge}=require('./usage');
function ledger(dir,p,m){
 verifyPlan(p,m);const b=p.configuration.budget,known=new Set(p.schedule.map(s=>s.sessionId));
 const rates={input:b.inputMicroUsdPerMillion,output:b.outputMicroUsdPerMillion,other:b.maxOtherMicroUsdPerSession};
 const upper=charge({input:Math.max(rates.input,rates.output),output:0,other:rates.other},b.maxTokensPerSession,0);
 const j=journal(dir,hash(['offline-ledger-v1',p]));
 function initial(){return {done:[],requests:[],active:null,charged:0,tokens:0,elapsed:0,calls:0,stopped:false};}
 function apply(s,e){
  assert.ok(!s.stopped,'ledger stopped');
  switch(e.kind){
   case 'begin':{
    exact(e,['kind','sessionId']);assert.ok(!s.active&&known.has(e.sessionId)&&!s.done.includes(e.sessionId),'invalid or duplicate session');
    assert.ok(s.done.length<b.maxSessions&&s.charged+upper<=b.maxCostMicroUsd&&s.tokens+b.maxTokensPerSession<=b.maxTotalTokens&&s.elapsed+b.maxTimeoutMs<=b.maxElapsedMs,'session budget exceeded');
    s.active={sessionId:e.sessionId,tokens:0,calls:0,charged:0,pending:null};break;
   }
   case 'reserve':{
    exact(e,['kind','requestId','tokens']);const a=s.active;
    assert.ok(a&&!a.pending&&sha(e.requestId)&&!s.requests.includes(e.requestId)&&integer(e.tokens,1,b.maxTokensPerSession-a.tokens)&&a.calls<b.maxCallsPerSession,'invalid request reservation');
    const cost=charge({input:Math.max(rates.input,rates.output),output:0,other:rates.other},e.tokens,0);
    assert.ok(a.charged+cost<=upper,'request cost exceeds session reservation');
    a.pending={requestId:e.requestId,tokens:e.tokens,cost};break;
   }
   case 'settle':{
    exact(e,['kind','usage']);const a=s.active;assert.ok(a?.pending&&a.pending.requestId===e.usage.requestId,'unmatched usage');
    const u=reconcile(e.usage,a.pending.tokens),cost=Math.max(u.billed,charge(rates,u.input,u.output));
    assert.ok(cost<=a.pending.cost&&a.charged+cost<=upper,'charge exceeds reservation');
    a.tokens+=u.tokens;a.charged+=cost;a.calls++;s.requests.push(e.usage.requestId);a.pending=null;break;
   }
   case 'finish':{
    exact(e,['kind','elapsedMs']);const a=s.active;assert.ok(a&&!a.pending&&integer(e.elapsedMs,0,b.maxTimeoutMs),'unfinished session or elapsed limit');
    s.done.push(a.sessionId);s.charged+=a.charged;s.tokens+=a.tokens;s.calls+=a.calls;s.elapsed+=e.elapsedMs;s.active=null;break;
   }
   case 'stop':exact(e,['kind']);s.stopped=true;break;
   default:throw Error('invalid journal event');
  }
  return s;
 }
 function read(events){return events.reduce(apply,initial());}
 function act(event){
  const outcome=j.transaction(events=>{
   const s=read(events);
   try{return {result:{ok:true,state:apply(s,event)},event};}
   catch(e){return {result:{ok:false,error:e.message},event:s.stopped?null:{kind:'stop'}};}
  });
  assert.ok(outcome.ok,outcome.error);return outcome.state;
 }
 return {begin:sessionId=>act({kind:'begin',sessionId}),reserve:(requestId,tokens)=>act({kind:'reserve',requestId,tokens}),settle:usage=>act({kind:'settle',usage}),finish:elapsedMs=>act({kind:'finish',elapsedMs}),stop:()=>act({kind:'stop'}),state:()=>j.transaction(events=>({result:{...read(events),reservedMicroUsd:read(events).active?upper:0,executionAllowed:false}}))};
}
module.exports={ledger};
