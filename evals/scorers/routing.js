'use strict';
const {byName}=require('../lib/catalog');
function observation(o){
  if(!o||typeof o.case_id!=='string'||!Number.isInteger(o.trial)||o.trial<1||!['complete','partial','unobservable','invalid'].includes(o.telemetry)||!Array.isArray(o.activated)||new Set(o.activated).size!==o.activated.length||o.activated.some(n=>!byName.has(n)))throw Error('invalid observation');
  if(o.primary!=null&&!o.activated.includes(o.primary))throw Error('primary without activation evidence');
  if(o.decision!=null&&!['clarify','execute','none'].includes(o.decision))throw Error('invalid decision');
  return o;
}
function score(c,o){
  observation(o);if(c.id!==o.case_id)throw Error('case mismatch');
  if(o.telemetry==='invalid'||o.telemetry==='unobservable')return {status:o.telemetry};
  const e=c.expected,loaded=new Set(o.activated),complete=o.telemetry==='complete';
  const forbidden=e.forbidden.filter(n=>loaded.has(n)),missing=e.required.filter(n=>!loaded.has(n));
  const extra=e.mode==='exclusion'?null:o.activated.filter(n=>!e.required.includes(n)&&!e.allowed.includes(n)).length;
  let ok=null;
  if(forbidden.length||extra>0)ok=false;
  else if(e.mode==='required')ok=missing.length?complete?false:null:complete?true:null;
  else if(e.mode==='exclusion')ok=complete?true:null;
  else if(e.mode==='none')ok=complete?loaded.size===0:null;
  else if(e.mode==='clarify')ok=o.decision==='clarify'?(complete?true:null):o.decision==='execute'?false:null;
  const recall=e.required.length&&complete?{hits:e.required.length-missing.length,total:e.required.length}:null;
  return {status:ok===null?'unobservable':ok?'pass':'fail',recall,negative:e.forbidden.length&&complete?{hits:e.forbidden.length-forbidden.length,total:e.forbidden.length}:null,
    primary:e.required.length===1&&o.primary!=null?Number(o.primary===e.required[0]):null,
    noSkill:e.mode==='none'&&complete?Number(!loaded.size):null,extra:complete?extra:null,missing:complete?missing:[],forbidden};
}
function report(cases,observations){
  const byId=new Map(cases.map(c=>[c.id,c])),seen=new Set(),rows=[],domain={};
  for(const o of observations){const key=o.case_id+':'+o.trial;if(seen.has(key))throw Error('duplicate observation '+key);seen.add(key);const c=byId.get(o.case_id);if(!c)throw Error('unknown case '+o.case_id);const result=score(c,o); rows.push({case_id:c.id,trial:o.trial,focus:c.focus,...result});}
  const counts={pass:0,fail:0,unobservable:0,invalid:0};
  const metrics={recall:{hits:0,total:0},negative:{hits:0,total:0},primary:{hits:0,total:0},noSkill:{hits:0,total:0},extra:{hits:0,total:0}};
  function bucket(obj,key,status){const b=obj[key]??={pass:0,fail:0,unobservable:0,invalid:0};b[status]++;}
  const perSkill={};
  for(const r of rows){
    counts[r.status]++;bucket(domain,r.focus?byName.get(r.focus).domain:'ecosystem',r.status);if(r.focus)bucket(perSkill,r.focus,r.status);
    for(const k of ['recall','negative'])if(r[k]){metrics[k].hits+=r[k].hits;metrics[k].total+=r[k].total;}
    for(const k of ['primary','noSkill','extra'])if(r[k]!=null){metrics[k].hits+=r[k];metrics[k].total++;}
  }
  return {observations:rows.length,caseCoverage:new Set(rows.map(r=>r.case_id)).size,totalCases:cases.length,counts,metrics:Object.fromEntries(Object.entries(metrics).map(([k,v])=>[k,{...v,value:v.total?v.hits/v.total:null}])),perDomain:domain,perSkill,rows};
}
module.exports={observation,score,report};
